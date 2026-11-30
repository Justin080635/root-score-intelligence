import { useEffect, useSyncExternalStore } from 'react';
import {
  DEMO_ENERGY_RECORDS,
  DEMO_INVENTORY_ITEMS,
  DEMO_INVENTORY_MOVEMENTS,
  DEMO_PRODUCTION_RECORDS,
  DEMO_PRODUCT_SKUS,
  DEMO_SPOILAGE_RECORDS,
} from '../data/operationalDemo';
import type {
  CsvDatasetType,
  CsvImportCommitSummary,
  CsvImportPreviewResult,
  EnergyCarrier,
  EnergyRecord,
  EnergyUnit,
  InventoryItem,
  InventoryMovement,
  MassUnit,
  MaterialCategory,
  OperationalEvidenceStatus,
  OperationalStage,
  ProductionBatchRecord,
  SpoilageRecord,
  StorageLocationId,
} from '../types/operational';
import { parseCsvText, suggestColumnMappings, validateCsvRows } from '../utils/csvImport';
import {
  applyInventoryAction,
  type InventoryActionPayload,
} from '../utils/operationalValidation';
import type {
  OperationalDataService,
  OperationalWorkspaceMode,
  OperationalWorkspaceSnapshot,
} from './operationalContracts';

function cloneDemoSnapshot(): Omit<OperationalWorkspaceSnapshot, 'mode' | 'lastDemoActionNotice'> {
  return {
    skus: DEMO_PRODUCT_SKUS.map((s) => ({ ...s, commonMaterials: [...s.commonMaterials] })),
    productionRecords: DEMO_PRODUCTION_RECORDS.map((r) => ({
      ...r,
      materialsUsed: r.materialsUsed.map((m) => ({ ...m })),
      saleableOutput: { ...r.saleableOutput },
      byProducts: r.byProducts.map((b) => ({ ...b })),
      losses: r.losses.map((l) => ({ ...l })),
    })),
    inventoryItems: DEMO_INVENTORY_ITEMS.map((i) => ({ ...i })),
    inventoryMovements: DEMO_INVENTORY_MOVEMENTS.map((m) => ({ ...m })),
    spoilageRecords: DEMO_SPOILAGE_RECORDS.map((s) => ({ ...s })),
    energyRecords: DEMO_ENERGY_RECORDS.map((e) => ({ ...e })),
  };
}

function createCleanSnapshot(): Omit<OperationalWorkspaceSnapshot, 'mode' | 'lastDemoActionNotice'> {
  return {
    skus: DEMO_PRODUCT_SKUS.map((s) => ({ ...s, commonMaterials: [...s.commonMaterials] })),
    productionRecords: [],
    inventoryItems: [],
    inventoryMovements: [],
    spoilageRecords: [],
    energyRecords: [],
  };
}

export class MockOperationalDataService implements OperationalDataService {
  private snapshot: OperationalWorkspaceSnapshot;
  private listeners = new Set<() => void>();
  private counter = 100;

  constructor(initialMode: OperationalWorkspaceMode = 'clean') {
    const base = initialMode === 'demo' ? cloneDemoSnapshot() : createCleanSnapshot();
    this.snapshot = {
      mode: initialMode,
      ...base,
      lastDemoActionNotice: null,
    };
  }

  private nextId(prefix: string): string {
    this.counter += 1;
    return `${prefix}-${this.counter}`;
  }

  private emit(): void {
    this.listeners.forEach((listener) => listener());
  }

  getSnapshot(): OperationalWorkspaceSnapshot {
    return this.snapshot;
  }

  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  setMode(
    mode: OperationalWorkspaceMode,
    options?: { silent?: boolean },
  ): void {
    if (this.snapshot.mode === mode) return;
    const base = mode === 'demo' ? cloneDemoSnapshot() : createCleanSnapshot();
    this.snapshot = {
      mode,
      ...base,
      lastDemoActionNotice:
        mode === 'demo' && !options?.silent
          ? 'Sample SME demo records loaded in temporary workspace memory (not saved to a backend database).'
          : null,
    };
    this.emit();
  }

  resetDemoDataset(): void {
    const base = cloneDemoSnapshot();
    this.snapshot = {
      mode: 'demo',
      ...base,
      lastDemoActionNotice:
        'Demo dataset restored to initial Ogun Valley Agro-Processing Ltd. sample state.',
    };
    this.emit();
  }

  createProductionRecord(
    input: Omit<ProductionBatchRecord, 'id' | 'updatedAt' | 'isDemoData'>,
  ): ProductionBatchRecord {
    const created: ProductionBatchRecord = {
      ...input,
      id: this.nextId('prod-demo'),
      updatedAt: new Date().toISOString(),
      isDemoData: true,
    };
    this.snapshot = {
      ...this.snapshot,
      productionRecords: [created, ...this.snapshot.productionRecords],
      lastDemoActionNotice: `Demo action: Batch ${created.batchReference} added to local workspace memory only (not saved to a backend database).`,
    };
    this.emit();
    return created;
  }

  updateProductionRecord(
    id: string,
    input: Omit<ProductionBatchRecord, 'id' | 'updatedAt' | 'isDemoData'>,
  ): ProductionBatchRecord | null {
    const existing = this.snapshot.productionRecords.find((r) => r.id === id);
    if (!existing) return null;

    const updated: ProductionBatchRecord = {
      ...input,
      id,
      updatedAt: new Date().toISOString(),
      isDemoData: true,
    };
    this.snapshot = {
      ...this.snapshot,
      productionRecords: this.snapshot.productionRecords.map((r) =>
        r.id === id ? updated : r,
      ),
      lastDemoActionNotice: `Demo action: Batch ${updated.batchReference} updated in local workspace memory only (not persisted).`,
    };
    this.emit();
    return updated;
  }

  deleteProductionRecord(id: string): boolean {
    const existing = this.snapshot.productionRecords.find((r) => r.id === id);
    if (!existing) return false;
    this.snapshot = {
      ...this.snapshot,
      productionRecords: this.snapshot.productionRecords.filter((r) => r.id !== id),
      lastDemoActionNotice: `Demo action: Batch ${existing.batchReference} removed from temporary workspace memory.`,
    };
    this.emit();
    return true;
  }

  executeInventoryAction(
    payload: Omit<InventoryActionPayload, 'isDemoData'>,
  ): { ok: boolean; error?: string } {
    const result = applyInventoryAction(
      this.snapshot.inventoryItems,
      this.snapshot.inventoryMovements,
      this.snapshot.spoilageRecords,
      { ...payload, isDemoData: true },
      {
        movementId: this.nextId('mov-demo'),
        newItemId: this.nextId('inv-demo'),
        spoilageId: this.nextId('spl-demo'),
        nowIso: new Date().toISOString(),
      },
    );

    if (result.error) {
      return { ok: false, error: result.error };
    }

    const actionLabels: Record<InventoryActionPayload['actionType'], string> = {
      receipt: 'Stock receipt recorded',
      transfer: 'Internal stock transfer recorded (no double-counting)',
      consumption: 'Material consumption recorded',
      adjustment: 'Stock adjustment recorded',
      spoilage: 'Spoilage write-off recorded',
    };

    this.snapshot = {
      ...this.snapshot,
      inventoryItems: result.items,
      inventoryMovements: result.movements,
      spoilageRecords: result.spoilageRecords,
      lastDemoActionNotice: `Demo action: ${actionLabels[payload.actionType]} for ${payload.materialName} in local workspace memory only.`,
    };
    this.emit();
    return { ok: true };
  }

  createEnergyRecord(
    input: Omit<EnergyRecord, 'id' | 'createdAt' | 'isDemoData'>,
  ): EnergyRecord {
    const created: EnergyRecord = {
      ...input,
      id: this.nextId('eng-demo'),
      createdAt: new Date().toISOString(),
      isDemoData: true,
    };
    this.snapshot = {
      ...this.snapshot,
      energyRecords: [created, ...this.snapshot.energyRecords],
      lastDemoActionNotice: `Demo action: Energy record (${created.reportingPeriodOrDate}) added to local workspace memory only.`,
    };
    this.emit();
    return created;
  }

  deleteEnergyRecord(id: string): boolean {
    const existing = this.snapshot.energyRecords.find((r) => r.id === id);
    if (!existing) return false;
    this.snapshot = {
      ...this.snapshot,
      energyRecords: this.snapshot.energyRecords.filter((r) => r.id !== id),
      lastDemoActionNotice: `Demo action: Energy record removed from temporary workspace memory.`,
    };
    this.emit();
    return true;
  }

  previewCsvImport(options: {
    datasetType: CsvDatasetType;
    fileName: string;
    csvText: string;
    columnMappings?: Record<string, string>;
  }): CsvImportPreviewResult {
    const { headers, rows } = parseCsvText(options.csvText);
    const columnMappings =
      options.columnMappings ?? suggestColumnMappings(headers, options.datasetType);

    const existingKeys = new Set<string>();
    if (options.datasetType === 'production') {
      this.snapshot.productionRecords.forEach((r) =>
        existingKeys.add(r.batchReference.toLowerCase()),
      );
    } else if (options.datasetType === 'inventory') {
      this.snapshot.inventoryItems.forEach((i) =>
        existingKeys.add(`${i.materialName.toLowerCase()}::${i.location}`),
      );
    } else if (options.datasetType === 'energy') {
      this.snapshot.energyRecords.forEach((e) =>
        existingKeys.add(
          `${e.carrier}::${e.reportingPeriodOrDate}::${e.operationalStage}`,
        ),
      );
    }

    return validateCsvRows({
      datasetType: options.datasetType,
      fileName: options.fileName,
      headers,
      rawRows: rows,
      columnMappings,
      existingKeys,
    });
  }

  commitCsvImport(preview: CsvImportPreviewResult): CsvImportCommitSummary {
    const rowsToImport = preview.rows.filter(
      (r) => r.included && r.errors.length === 0,
    );
    const skippedCount = preview.rows.length - rowsToImport.length;
    const warningRowsImported = rowsToImport.filter(
      (r) => r.warnings.length > 0,
    ).length;

    if (preview.datasetType === 'production') {
      const added: ProductionBatchRecord[] = rowsToImport.map((row) => {
        const m = row.mapped;
        const saleableVal = m.saleableOutputKg ? Number(m.saleableOutputKg.replace(/,/g, '')) : null;
        const byProdVal = m.byProductsKg ? Number(m.byProductsKg.replace(/,/g, '')) : 0;
        const lossVal = m.processLossKg ? Number(m.processLossKg.replace(/,/g, '')) : 0;
        const evStatus = (m.evidenceStatus || 'self_reported') as OperationalEvidenceStatus;

        return {
          id: this.nextId('prod-csv'),
          batchReference: m.batchReference,
          skuCode: 'CSV-IMPORT',
          productName: m.productName,
          productionDate: m.productionDate,
          status: saleableVal === null ? 'draft' : 'completed',
          materialsUsed: [
            {
              id: this.nextId('mat-csv'),
              materialName: m.materialName,
              quantity: Number(m.materialInputKg.replace(/,/g, '')),
              unit: 'kg',
            },
          ],
          saleableOutput: {
            quantity: saleableVal,
            unit: 'kg',
          },
          byProducts:
            byProdVal > 0
              ? [
                  {
                    id: this.nextId('bp-csv'),
                    description: 'Imported by-products',
                    quantity: byProdVal,
                    unit: 'kg',
                  },
                ]
              : [],
          losses:
            lossVal > 0
              ? [
                  {
                    id: this.nextId('loss-csv'),
                    category: 'production_process_loss',
                    description: 'Imported process loss',
                    quantity: lossVal,
                    unit: 'kg',
                  },
                ]
              : [],
          evidenceStatus: evStatus,
          evidenceReference: m.evidenceReference || undefined,
          notes: `Imported in demo mode from ${preview.fileName}`,
          updatedAt: new Date().toISOString(),
          isDemoData: true,
        };
      });

      this.snapshot = {
        ...this.snapshot,
        productionRecords: [...added, ...this.snapshot.productionRecords],
        lastDemoActionNotice: `Demo CSV import: ${added.length} production row(s) loaded into temporary memory from ${preview.fileName} (not saved to a backend database).`,
      };
    } else if (preview.datasetType === 'inventory') {
      let currentItems = this.snapshot.inventoryItems;
      let currentMovements = this.snapshot.inventoryMovements;
      let currentSpoilage = this.snapshot.spoilageRecords;

      for (const row of rowsToImport) {
        const m = row.mapped;
        const res = applyInventoryAction(
          currentItems,
          currentMovements,
          currentSpoilage,
          {
            actionType: 'receipt',
            materialName: m.materialName,
            category: m.category as MaterialCategory,
            quantity: Number(m.quantityOnHand.replace(/,/g, '')),
            unit: m.unit as MassUnit,
            destinationLocation: m.location as StorageLocationId,
            date: m.receiptDate,
            reference: m.supplierOrReference || `CSV-${preview.fileName}`,
            evidenceStatus: (m.evidenceStatus || 'self_reported') as OperationalEvidenceStatus,
            notes: `Imported in demo mode from ${preview.fileName}`,
            isDemoData: true,
          },
          {
            movementId: this.nextId('mov-csv'),
            newItemId: this.nextId('inv-csv'),
            spoilageId: this.nextId('spl-csv'),
            nowIso: new Date().toISOString(),
          },
        );
        if (!res.error) {
          currentItems = res.items;
          currentMovements = res.movements;
          currentSpoilage = res.spoilageRecords;
        }
      }

      this.snapshot = {
        ...this.snapshot,
        inventoryItems: currentItems,
        inventoryMovements: currentMovements,
        spoilageRecords: currentSpoilage,
        lastDemoActionNotice: `Demo CSV import: ${rowsToImport.length} inventory row(s) loaded into temporary memory from ${preview.fileName} (not saved to a backend database).`,
      };
    } else {
      const addedEnergy: EnergyRecord[] = rowsToImport.map((row) => {
        const m = row.mapped;
        return {
          id: this.nextId('eng-csv'),
          carrier: m.carrier as EnergyCarrier,
          quantity: Number(m.quantity.replace(/,/g, '')),
          unit: m.unit as EnergyUnit,
          reportingPeriodOrDate: m.reportingPeriodOrDate,
          operationalStage: m.operationalStage as OperationalStage,
          costNgn: m.costNgn ? Number(m.costNgn.replace(/,/g, '')) : null,
          meterOrReference: m.meterOrReference || undefined,
          evidenceStatus: (m.evidenceStatus || 'self_reported') as OperationalEvidenceStatus,
          notes: `Imported in demo mode from ${preview.fileName}`,
          createdAt: new Date().toISOString(),
          isDemoData: true,
        };
      });

      this.snapshot = {
        ...this.snapshot,
        energyRecords: [...addedEnergy, ...this.snapshot.energyRecords],
        lastDemoActionNotice: `Demo CSV import: ${addedEnergy.length} energy row(s) loaded into temporary memory from ${preview.fileName} (not saved to a backend database).`,
      };
    }

    this.emit();
    return {
      datasetType: preview.datasetType,
      fileName: preview.fileName,
      importedCount: rowsToImport.length,
      skippedCount,
      warningRowsImported,
      committedAt: new Date().toISOString(),
      isDemoOnly: true,
    };
  }
}

function getInitialModeFromLocation(): OperationalWorkspaceMode {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    if (params.get('mode') === 'demo') {
      return 'demo';
    }
  }
  return 'clean';
}

export const operationalMockService = new MockOperationalDataService(
  getInitialModeFromLocation(),
);

function subscribeToWorkspace(listener: () => void): () => void {
  return operationalMockService.subscribe(listener);
}

function getWorkspaceSnapshot(): OperationalWorkspaceSnapshot {
  return operationalMockService.getSnapshot();
}

export function useOperationalWorkspace(urlDemoRequested?: boolean) {
  const snapshot = useSyncExternalStore(
    subscribeToWorkspace,
    getWorkspaceSnapshot,
    getWorkspaceSnapshot,
  );

  useEffect(() => {
    if (urlDemoRequested && operationalMockService.getSnapshot().mode !== 'demo') {
      operationalMockService.setMode('demo', { silent: true });
    }
  }, [urlDemoRequested]);

  return {
    snapshot,
    service: operationalMockService,
  };
}
