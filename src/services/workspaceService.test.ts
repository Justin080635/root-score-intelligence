import test from 'node:test';
import assert from 'node:assert/strict';
import { workspaceService } from './workspaceService';

test('getOverviewFoundation returns valid awaiting-data foundation without fabricated metrics', () => {
  const payload = workspaceService.getOverviewFoundation('q3-2026');

  assert.equal(payload.selectedPeriodId, 'q3-2026');
  assert.ok(payload.workspace.businessName.length > 0);
  assert.equal(payload.indicators.length, 4);
  assert.equal(payload.coverageStreams.length, 4);

  for (const indicator of payload.indicators) {
    assert.ok(
      indicator.status === 'awaiting_data' || indicator.status === 'not_connected',
      `Unexpected populated status for foundation indicator ${indicator.id}`,
    );
  }
});

test('getOverviewFoundation falls back safely on unknown period id', () => {
  const payload = workspaceService.getOverviewFoundation('invalid-period');
  assert.equal(payload.selectedPeriodId, payload.periods[0].id);
});

test('getModulePlaceholder resolves all defined routes and returns undefined for missing', () => {
  const expectedIds = [
    'operations',
    'inventory',
    'energy',
    'performance',
    'investments',
    'reports',
    'profile',
    'team',
    'settings',
  ];

  for (const id of expectedIds) {
    const spec = workspaceService.getModulePlaceholder(id);
    assert.ok(spec, `Missing module placeholder spec for ${id}`);
    assert.equal(spec.id, id);
  }

  assert.equal(workspaceService.getModulePlaceholder('non-existent'), undefined);
});
