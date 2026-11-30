import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEMO_ENERGY_RECORDS,
  DEMO_INVENTORY_ITEMS,
  DEMO_INVENTORY_MOVEMENTS,
  DEMO_PRODUCTION_RECORDS,
  DEMO_PRODUCT_SKUS,
  DEMO_SPOILAGE_RECORDS,
} from '../data/operationalDemo';
import type { OperationalWorkspaceSnapshot } from '../services/operationalContracts';
import {
  WORKFLOW_READINESS_LABELS,
  deriveLiveActivityEntries,
  deriveReadinessFromOperationalSnapshot,
  mapOperationalEvidenceToDashboardClass,
  summarizeOperationalEvidenceCounts,
} from './workspaceReadiness';

function makeEmptySnapshot(
  mode: 'clean' | 'demo' = 'clean',
): OperationalWorkspaceSnapshot {
  return {
    mode,
    skus: DEMO_PRODUCT_SKUS,
    productionRecords: [],
    inventoryItems: [],
    inventoryMovements: [],
    spoilageRecords: [],
    energyRecords: [],
    lastDemoActionNotice: null,
  };
}

test('empty operational snapshot resolves to no_data with zero evidence counts and analysis unavailable', () => {
  const summary = deriveReadinessFromOperationalSnapshot(
    makeEmptySnapshot('clean'),
    'Q4 2026',
  );

  assert.equal(summary.workflowState, 'no_data');
  assert.equal(summary.workflowStateLabel, WORKFLOW_READINESS_LABELS.no_data);
  assert.deepEqual(summary.operationalEvidenceCounts, {
    supportedByEvidence: 0,
    recorded: 0,
    selfReported: 0,
    estimated: 0,
    awaitingConfirmation: 0,
  });
  assert.equal(summary.documentedCount, 0);
  assert.equal(summary.selfReportedCount, 0);
  assert.equal(summary.estimatedCount, 0);
  assert.ok(summary.analysisReadiness && summary.analysisReadiness.length === 4);
  assert.ok(
    summary.analysisReadiness.every(
      (item) =>
        item.state === 'analysis_not_available' &&
        item.statusLabel === 'Analysis not yet available',
    ),
  );
});

test('draft batch with missing inventory and energy resolves to incomplete_data with concrete next action', () => {
  const snapshot = makeEmptySnapshot('clean');
  snapshot.productionRecords.push({
    id: 'prod-draft-1',
    batchReference: 'B-2026-201',
    skuCode: 'SKU-HQCF-50',
    productName: 'High-Quality Cassava Flour (HQCF)',
    productionDate: '2026-11-28',
    status: 'draft',
    materialsUsed: [
      {
        id: 'm1',
        materialName: 'Fresh Cassava Tubers',
        quantity: 1200,
        unit: 'kg',
      },
    ],
    saleableOutput: { quantity: null, unit: 'kg' },
    byProducts: [],
    losses: [],
    evidenceStatus: 'recorded',
    updatedAt: '2026-11-28T10:00:00Z',
    isDemoData: false,
  });

  const summary = deriveReadinessFromOperationalSnapshot(snapshot, 'Q4 2026');
  assert.equal(summary.workflowState, 'incomplete_data');
  assert.equal(summary.streams[0].workflowState, 'incomplete_data');
  assert.equal(summary.streams[1].workflowState, 'no_data');
  assert.equal(summary.streams[2].workflowState, 'no_data');
  assert.ok(
    summary.validationIssues.some((issue) => issue.includes('draft production batch')),
  );
  assert.ok(summary.recommendedNextAction?.includes('Inventory & Spoilage'));
});

test('awaiting_confirmation or needs_review record elevates overall workflow state to awaiting_confirmation', () => {
  const snapshot = makeEmptySnapshot('clean');
  snapshot.productionRecords.push({
    id: 'prod-rev-1',
    batchReference: 'B-2026-202',
    skuCode: 'SKU-GAR-50',
    productName: 'Roasted White Garri',
    productionDate: '2026-11-28',
    status: 'needs_review',
    materialsUsed: [
      {
        id: 'm2',
        materialName: 'Fresh Cassava Tubers',
        quantity: 900,
        unit: 'kg',
      },
    ],
    saleableOutput: { quantity: 620, unit: 'kg' },
    byProducts: [],
    losses: [],
    evidenceStatus: 'awaiting_confirmation',
    updatedAt: '2026-11-28T11:30:00Z',
    isDemoData: false,
  });

  const counts = summarizeOperationalEvidenceCounts(snapshot);
  assert.equal(counts.awaitingConfirmation, 1);

  const summary = deriveReadinessFromOperationalSnapshot(snapshot, 'Q4 2026');
  assert.equal(summary.workflowState, 'awaiting_confirmation');
  assert.equal(
    summary.workflowStateLabel,
    'Data awaiting confirmation',
  );
  assert.ok(
    summary.validationIssues.some((issue) =>
      issue.includes('Awaiting confirmation'),
    ),
  );
});

test('populated records across all 3 areas reach some_data while keeping analysisReadiness unavailable', () => {
  const snapshot = makeEmptySnapshot('clean');
  snapshot.productionRecords.push({
    id: 'prod-ok-1',
    batchReference: 'B-2026-203',
    skuCode: 'SKU-HQCF-50',
    productName: 'High-Quality Cassava Flour (HQCF)',
    productionDate: '2026-11-28',
    status: 'completed',
    materialsUsed: [
      {
        id: 'm3',
        materialName: 'Fresh Cassava Tubers',
        quantity: 1000,
        unit: 'kg',
      },
    ],
    saleableOutput: { quantity: 720, unit: 'kg' },
    byProducts: [],
    losses: [],
    evidenceStatus: 'supported_by_evidence',
    updatedAt: '2026-11-28T12:00:00Z',
    isDemoData: false,
  });
  snapshot.inventoryItems.push({
    id: 'inv-ok-1',
    materialName: 'Fresh Cassava Tubers',
    category: 'raw_produce',
    quantityOnHand: 3500,
    unit: 'kg',
    location: 'cold_room',
    receiptDate: '2026-11-27',
    stockStatus: 'healthy',
    evidenceStatus: 'recorded',
    isDemoData: false,
  });
  snapshot.energyRecords.push({
    id: 'eng-ok-1',
    carrier: 'grid_electricity',
    quantity: 480,
    unit: 'kWh',
    reportingPeriodOrDate: '2026-11-28',
    operationalStage: 'production',
    costNgn: 96000,
    evidenceStatus: 'supported_by_evidence',
    createdAt: '2026-11-28T14:00:00Z',
    isDemoData: false,
  });

  const summary = deriveReadinessFromOperationalSnapshot(snapshot, 'Q4 2026');
  assert.equal(summary.workflowState, 'some_data');
  assert.equal(summary.documentedCount, 3);
  assert.ok(
    summary.analysisReadiness?.every(
      (item) => item.state === 'analysis_not_available',
    ),
  );

  const activity = deriveLiveActivityEntries(snapshot);
  assert.equal(activity.length, 2);
  assert.equal(activity[0].eventType, 'Energy record');
  assert.equal(activity[0].isIllustrative, false);
});

test('demo snapshot counts match actual operational demo fixtures and map 5-tier evidence accurately', () => {
  const demoSnapshot: OperationalWorkspaceSnapshot = {
    mode: 'demo',
    skus: DEMO_PRODUCT_SKUS,
    productionRecords: DEMO_PRODUCTION_RECORDS,
    inventoryItems: DEMO_INVENTORY_ITEMS,
    inventoryMovements: DEMO_INVENTORY_MOVEMENTS,
    spoilageRecords: DEMO_SPOILAGE_RECORDS,
    energyRecords: DEMO_ENERGY_RECORDS,
    lastDemoActionNotice: null,
  };

  assert.equal(demoSnapshot.productionRecords.length, 8);
  assert.equal(demoSnapshot.inventoryItems.length, 6);
  assert.equal(demoSnapshot.spoilageRecords.length, 3);
  assert.equal(demoSnapshot.energyRecords.length, 7);

  const summary = deriveReadinessFromOperationalSnapshot(demoSnapshot, 'Q4 2026');
  assert.ok(summary.streams[0].completenessLabel.includes('8 batch(es)'));
  assert.ok(summary.streams[1].completenessLabel.includes('6 stock lot(s)'));
  assert.ok(summary.streams[1].completenessLabel.includes('3 spoilage log(s)'));
  assert.ok(summary.streams[2].completenessLabel.includes('7 record(s)'));

  const counts = summary.operationalEvidenceCounts!;
  const totalCounted =
    counts.supportedByEvidence +
    counts.recorded +
    counts.selfReported +
    counts.estimated +
    counts.awaitingConfirmation;
  assert.equal(totalCounted, 8 + 6 + 3 + 7);

  assert.equal(
    mapOperationalEvidenceToDashboardClass('supported_by_evidence'),
    'documented',
  );
  assert.equal(
    mapOperationalEvidenceToDashboardClass('awaiting_confirmation'),
    'estimated',
  );
});
