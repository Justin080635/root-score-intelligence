import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applyInventoryAction,
  formatOptionalQuantity,
  summarizeEnergyByUnit,
  summarizeEnteredBatchMasses,
  validateEnergyRecordInput,
  validateProductionBatchStep,
} from './operationalValidation';
import type { EnergyRecord, InventoryItem } from '../types/operational';

test('missing quantities stay distinguishable from zero', () => {
  assert.equal(formatOptionalQuantity(null, 'kg'), 'Not recorded');
  assert.equal(formatOptionalQuantity(undefined, 'kg'), 'Not recorded');
  assert.equal(formatOptionalQuantity(0, 'kg'), '0 kg');
});

test('production batch validation returns plain-language errors', () => {
  const errors = validateProductionBatchStep('info', {
    skuCode: '',
    productName: '',
    productionDate: '',
    batchReference: '',
    materialsUsed: [],
    saleableOutputRaw: '',
    status: 'completed',
    byProducts: [],
    losses: [],
    evidenceStatus: 'recorded',
    evidenceReference: '',
  });

  assert.equal(errors.productionDate, 'Add the production date to continue.');
  assert.equal(errors.skuCode, 'Select a product or SKU to continue.');
  assert.ok(errors.batchReference);
});

test('internal stock transfer never double-counts total inventory and appends movement', () => {
  const initialItems: InventoryItem[] = [
    {
      id: 'inv-1',
      materialName: 'Fresh Cassava Tubers',
      category: 'raw_produce',
      quantityOnHand: 1000,
      unit: 'kg',
      location: 'yard',
      receiptDate: '2026-11-20',
      stockStatus: 'healthy',
      evidenceStatus: 'recorded',
      isDemoData: true,
    },
  ];

  const result = applyInventoryAction(
    initialItems,
    [],
    [],
    {
      actionType: 'transfer',
      itemId: 'inv-1',
      materialName: 'Fresh Cassava Tubers',
      category: 'raw_produce',
      quantity: 350,
      unit: 'kg',
      destinationLocation: 'cold_room',
      date: '2026-11-25',
      reference: 'TRF-101',
      evidenceStatus: 'recorded',
      isDemoData: true,
    },
    {
      movementId: 'mov-1',
      newItemId: 'inv-2',
      spoilageId: 'spl-1',
      nowIso: '2026-11-25T10:00:00Z',
    },
  );

  assert.equal(result.error, undefined);
  assert.equal(result.items.length, 2);
  const totalKg = result.items.reduce((sum, i) => sum + (i.quantityOnHand ?? 0), 0);
  assert.equal(totalKg, 1000);
  assert.equal(result.movements.length, 1);
  assert.equal(result.movements[0].movementType, 'transfer');
  assert.equal(result.movements[0].originLocation, 'yard');
  assert.equal(result.movements[0].destinationLocation, 'cold_room');
});

test('spoilage action subtracts on-hand inventory and records distinct spoilage log', () => {
  const initialItems: InventoryItem[] = [
    {
      id: 'inv-1',
      materialName: 'Fresh Plantain',
      category: 'raw_produce',
      quantityOnHand: 500,
      unit: 'kg',
      location: 'cold_room',
      receiptDate: '2026-11-20',
      stockStatus: 'healthy',
      evidenceStatus: 'recorded',
      isDemoData: true,
    },
  ];

  const res = applyInventoryAction(
    initialItems,
    [],
    [],
    {
      actionType: 'spoilage',
      itemId: 'inv-1',
      materialName: 'Fresh Plantain',
      category: 'raw_produce',
      quantity: 80,
      unit: 'kg',
      date: '2026-11-26',
      reference: 'SPL-01',
      lossCategory: 'inventory_spoilage',
      spoilageCause: 'cold_room_outage',
      evidenceStatus: 'self_reported',
      isDemoData: true,
    },
    {
      movementId: 'mov-2',
      newItemId: 'inv-new',
      spoilageId: 'spl-1',
      nowIso: '2026-11-26T09:00:00Z',
    },
  );

  assert.equal(res.error, undefined);
  assert.equal(res.items[0].quantityOnHand, 420);
  assert.equal(res.spoilageRecords.length, 1);
  assert.equal(res.spoilageRecords[0].lossCategory, 'inventory_spoilage');
  assert.equal(res.movements[0].movementType, 'spoilage');
});

test('energy validation prevents mixing incompatible units per carrier', () => {
  const errors = validateEnergyRecordInput({
    carrier: 'diesel',
    carrierCustomLabel: '',
    quantityRaw: '150',
    unit: 'kWh',
    reportingPeriodOrDate: '2026-11-25',
    operationalStage: 'production',
    costNgnRaw: '210000',
    evidenceStatus: 'recorded',
    evidenceReference: '',
  });
  assert.ok(errors.unit);

  const summary = summarizeEnergyByUnit([
    {
      id: 'e1',
      carrier: 'grid_electricity',
      quantity: 400,
      unit: 'kWh',
      reportingPeriodOrDate: '2026-11-25',
      operationalStage: 'production',
      costNgn: 90000,
      evidenceStatus: 'recorded',
      createdAt: '2026-11-25',
      isDemoData: true,
    },
    {
      id: 'e2',
      carrier: 'diesel',
      quantity: 120,
      unit: 'litres',
      reportingPeriodOrDate: '2026-11-25',
      operationalStage: 'cold_storage',
      costNgn: 174000,
      evidenceStatus: 'recorded',
      createdAt: '2026-11-25',
      isDemoData: true,
    },
  ] satisfies EnergyRecord[]);

  assert.equal(summary.length, 2);
  assert.equal(summary.find((s) => s.unit === 'kWh')?.totalQuantity, 400);
  assert.equal(summary.find((s) => s.unit === 'litres')?.totalQuantity, 120);
});

test('batch mass summary keeps unexplained difference separate from recorded losses', () => {
  const summary = summarizeEnteredBatchMasses({
    materialsUsed: [{ quantity: 1000, unit: 'kg' }],
    saleableOutput: { quantity: 700, unit: 'kg' },
    byProducts: [{ quantity: 180, unit: 'kg' }],
    losses: [{ quantity: 40, unit: 'kg' }],
  });

  assert.equal(summary.totalMaterialsInputKg, 1000);
  assert.equal(summary.saleableOutputKg, 700);
  assert.equal(summary.totalByProductsKg, 180);
  assert.equal(summary.totalRecordedLossesKg, 40);
  assert.equal(summary.unaccountedDifferenceKg, 80);
});
