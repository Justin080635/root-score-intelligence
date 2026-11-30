import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatEvidenceCountSummary,
  getEvidenceClassificationMeta,
} from './dashboardHelpers';

test('getEvidenceClassificationMeta preserves canonical labels and clarifies unverified documented scope', () => {
  const docMeta = getEvidenceClassificationMeta('documented');
  assert.equal(docMeta.label, 'Documented');
  assert.match(docMeta.description, /not automatically checked by an outside auditor/i);
  assert.match(docMeta.technicalDefinition, /third-party audit/i);

  assert.equal(getEvidenceClassificationMeta('self_reported').label, 'Self-reported');
  assert.equal(getEvidenceClassificationMeta('estimated').label, 'Estimated');
});

test('formatEvidenceCountSummary formats exact breakdown cleanly', () => {
  assert.equal(
    formatEvidenceCountSummary({ documented: 2, selfReported: 1, estimated: 1 }),
    'Documented: 2 · Self-reported: 1 · Estimated: 1',
  );
});
