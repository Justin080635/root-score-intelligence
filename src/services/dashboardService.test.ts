import test from 'node:test';
import assert from 'node:assert/strict';
import { dashboardService } from './dashboardService';
import { MockOperationalDataService } from './operationalMockService';

test('awaiting_data mode returns zero fabricated values, no insights, and null timestamp', () => {
  const payload = dashboardService.getDashboardData('q4-2026', 'awaiting_data');

  assert.equal(payload.mode, 'awaiting_data');
  assert.equal(payload.lastUpdatedDisplay, null);
  assert.equal(payload.metrics.length, 4);
  assert.equal(payload.resourceFlow.categories.length, 8);
  assert.equal(payload.resourceFlow.isIllustrative, false);
  assert.equal(payload.insights.length, 0);
  assert.equal(payload.investment.hasAnalysis, false);
  assert.equal(payload.recentActivity.length, 0);

  for (const metric of payload.metrics) {
    assert.equal(metric.valueDisplay, '--');
  }
});

test('illustrative_demo mode flags every synthetic section as illustrative and preserves all 8 flow categories', () => {
  const payload = dashboardService.getDashboardData(
    'q3-2026',
    'illustrative_demo',
  );

  assert.equal(payload.mode, 'illustrative_demo');
  assert.equal(payload.periodId, 'q3-2026');
  assert.ok(payload.lastUpdatedDisplay?.includes('Illustrative'));
  assert.equal(payload.resourceFlow.isIllustrative, true);
  assert.equal(payload.resourceFlow.categories.length, 8);
  assert.equal(payload.investment.isIllustrative, true);
  assert.ok(payload.investment.scenarios.length >= 2);
  assert.ok(payload.insights.every((item) => item.isIllustrative));
  assert.ok(payload.recentActivity.every((item) => item.isIllustrative));
});

test('awaiting_data mode reflects live operational records in readiness and logbook without computing fake KPIs', () => {
  const mockOps = new MockOperationalDataService('clean');
  mockOps.createProductionRecord({
    batchReference: 'B-2026-999',
    skuCode: 'SKU-HQCF-50',
    productName: 'High-Quality Cassava Flour (HQCF)',
    productionDate: '2026-11-28',
    status: 'draft',
    materialsUsed: [
      { id: 'm-1', materialName: 'Cassava', quantity: 1000, unit: 'kg' },
    ],
    saleableOutput: { quantity: null, unit: 'kg' },
    byProducts: [],
    losses: [],
    evidenceStatus: 'awaiting_confirmation',
  });

  const payload = dashboardService.getDashboardData(
    'q4-2026',
    'awaiting_data',
    mockOps.getSnapshot(),
  );

  assert.equal(payload.hasLiveOperationalRecords, true);
  assert.equal(payload.readiness.workflowState, 'awaiting_confirmation');
  assert.equal(
    payload.readiness.operationalEvidenceCounts?.awaitingConfirmation,
    1,
  );
  assert.equal(payload.recentActivity.length, 1);
  assert.equal(payload.recentActivity[0].isIllustrative, false);
  assert.ok(payload.recentActivity[0].summary.includes('B-2026-999'));
  assert.ok(payload.metrics.every((m) => m.valueDisplay === '--'));
  assert.equal(payload.investment.hasAnalysis, false);
});
