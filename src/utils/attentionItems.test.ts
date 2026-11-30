import test from 'node:test';
import assert from 'node:assert/strict';
import { dashboardService } from '../services/dashboardService';
import { MockOperationalDataService } from '../services/operationalMockService';
import { deriveAttentionItems } from './attentionItems';

test('deriveAttentionItems returns actionable onboarding steps in awaiting_data mode', () => {
  const payload = dashboardService.getDashboardData('q4-2026', 'awaiting_data');
  const items = deriveAttentionItems(payload);

  assert.equal(items.length, 3);
  assert.equal(items[0].actionType, 'open_record_dialog');
  assert.ok(items.every((item) => item.isIllustrative === false));
  assert.ok(
    items
      .filter((i) => i.actionType === 'navigate')
      .every((i) => i.actionRoute?.startsWith('/app/')),
  );
});

test('deriveAttentionItems returns deduplicated illustrative items in illustrative_demo mode', () => {
  const payload = dashboardService.getDashboardData(
    'q3-2026',
    'illustrative_demo',
  );
  const items = deriveAttentionItems(payload);

  assert.equal(items.length, 3);
  assert.ok(items.every((item) => item.isIllustrative === true));
  assert.ok(items.every((item) => item.actionRoute?.startsWith('/app/')));
  const titles = new Set(items.map((item) => item.title));
  assert.equal(titles.size, items.length);
});

test('deriveAttentionItems surfaces live draft/confirmation issues when operational records exist', () => {
  const mockOps = new MockOperationalDataService('clean');
  mockOps.createProductionRecord({
    batchReference: 'B-2026-888',
    skuCode: 'SKU-HQCF-50',
    productName: 'High-Quality Cassava Flour (HQCF)',
    productionDate: '2026-11-28',
    status: 'draft',
    materialsUsed: [
      { id: 'm-1', materialName: 'Cassava', quantity: 500, unit: 'kg' },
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
  const items = deriveAttentionItems(payload);

  assert.ok(items.length >= 1);
  assert.ok(items.every((item) => item.isIllustrative === false));
  assert.ok(
    items.some(
      (item) =>
        item.severity === 'action_required' &&
        item.actionRoute === '/app/operations',
    ),
  );
});
