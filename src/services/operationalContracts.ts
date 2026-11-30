import type {
  CsvDatasetType,
  CsvImportCommitSummary,
  CsvImportPreviewResult,
  EnergyRecord,
  InventoryItem,
  InventoryMovement,
  ProductionBatchRecord,
  ProductSkuOption,
  SpoilageRecord,
} from '../types/operational';
import type { InventoryActionPayload } from '../utils/operationalValidation';

export type OperationalWorkspaceMode = 'clean' | 'demo';

export interface OperationalWorkspaceSnapshot {
  mode: OperationalWorkspaceMode;
  skus: ProductSkuOption[];
  productionRecords: ProductionBatchRecord[];
  inventoryItems: InventoryItem[];
  inventoryMovements: InventoryMovement[];
  spoilageRecords: SpoilageRecord[];
  energyRecords: EnergyRecord[];
  lastDemoActionNotice: string | null;
}

/**
 * Replaceable frontend service contract for operational data management.
 * Backend/PostgreSQL adapters can implement this interface later without modifying UI components.
 */
export interface OperationalDataService {
  getSnapshot(): OperationalWorkspaceSnapshot;
  subscribe(listener: () => void): () => void;
  setMode(mode: OperationalWorkspaceMode, options?: { silent?: boolean }): void;
  resetDemoDataset(): void;

  createProductionRecord(
    input: Omit<ProductionBatchRecord, 'id' | 'updatedAt' | 'isDemoData'>,
  ): ProductionBatchRecord;
  updateProductionRecord(
    id: string,
    input: Omit<ProductionBatchRecord, 'id' | 'updatedAt' | 'isDemoData'>,
  ): ProductionBatchRecord | null;
  deleteProductionRecord(id: string): boolean;

  executeInventoryAction(
    payload: Omit<InventoryActionPayload, 'isDemoData'>,
  ): { ok: boolean; error?: string };

  createEnergyRecord(
    input: Omit<EnergyRecord, 'id' | 'createdAt' | 'isDemoData'>,
  ): EnergyRecord;
  deleteEnergyRecord(id: string): boolean;

  previewCsvImport(options: {
    datasetType: CsvDatasetType;
    fileName: string;
    csvText: string;
    columnMappings?: Record<string, string>;
  }): CsvImportPreviewResult;

  commitCsvImport(preview: CsvImportPreviewResult): CsvImportCommitSummary;
}
