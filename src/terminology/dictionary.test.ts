import test from 'node:test';
import assert from 'node:assert/strict';
import {
  TERMINOLOGY_DICTIONARY,
  getTerminologyEntry,
  listTerminologyByDomain,
} from './dictionary';

test('central terminology dictionary covers all required domains and fields', () => {
  const entries = Object.values(TERMINOLOGY_DICTIONARY);
  assert.ok(entries.length >= 20);

  for (const entry of entries) {
    assert.ok(entry.canonicalId.length > 0);
    assert.ok(entry.canonicalLabel.length > 0);
    assert.equal(entry.backendIdentifier, 'Awaiting technical confirmation');
    assert.ok(entry.userLabel.length > 0);
    assert.ok(entry.shortExplanation.length > 0);
    assert.ok(entry.inputGuidance.fieldQuestion.length > 0);
    assert.ok(entry.inputGuidance.whatIsRequired.length > 0);
    assert.ok(entry.inputGuidance.example.length > 0);
    assert.ok(entry.inputGuidance.whyNeeded.length > 0);
    assert.ok(entry.unit.length > 0);
    assert.ok(entry.resultExplanation.howToReadResult.length > 0);
    assert.ok(entry.resultExplanation.whenMissing.length > 0);
    assert.ok(entry.resultExplanation.estimateVsRecordedNote.length > 0);
    assert.ok(entry.technicalDetail.formalDefinition.length > 0);
    assert.ok(entry.technicalDetail.calculationBasis.length > 0);
    assert.ok(entry.technicalDetail.assumptionsNote.length > 0);
    assert.ok(entry.validationMessage.length > 0);
  }
});

test('dictionary preserves canonical metric, flow, and investment identifiers', () => {
  assert.equal(
    getTerminologyEntry('avoidable_loss_rate').canonicalLabel,
    'Avoidable Material Loss Rate',
  );
  assert.equal(
    getTerminologyEntry('avoidable_loss_rate').userLabel,
    'Materials lost during production',
  );
  assert.equal(
    getTerminologyEntry('production_yield').userLabel,
    'How much of your input became sellable product',
  );
  assert.equal(
    getTerminologyEntry('unexplained_difference').userLabel,
    'Materials we cannot yet account for',
  );
  assert.equal(
    getTerminologyEntry('savings_coverage_ratio').userLabel,
    'Can the expected savings cover the loan payments?',
  );
  assert.equal(listTerminologyByDomain('metric').length, 4);
  assert.equal(listTerminologyByDomain('evidence').length, 3);
  assert.equal(listTerminologyByDomain('operational_input').length, 4);
});
