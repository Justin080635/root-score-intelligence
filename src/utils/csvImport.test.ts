import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildSampleCsvTemplate,
  parseCsvText,
  suggestColumnMappings,
  validateCsvRows,
} from './csvImport';

test('parseCsvText handles quoted commas and headers cleanly', () => {
  const csv = [
    'batchReference,productionDate,productName,materialName,materialInputKg,saleableOutputKg',
    'B-101,2026-11-20,"Cassava Flour, 50kg",Fresh Cassava,2000,1450',
  ].join('\n');

  const parsed = parseCsvText(csv);
  assert.deepEqual(parsed.headers, [
    'batchReference',
    'productionDate',
    'productName',
    'materialName',
    'materialInputKg',
    'saleableOutputKg',
  ]);
  assert.equal(parsed.rows.length, 1);
  assert.equal(parsed.rows[0].productName, 'Cassava Flour, 50kg');
});

test('validateCsvRows distinguishes errors, warnings, and duplicate detection', () => {
  const csv = [
    'batchReference,productionDate,productName,materialName,materialInputKg,saleableOutputKg,evidenceStatus',
    'B-2026-118,2026-11-24,HQCF,Cassava,2200,1600,recorded',
    'B-2026-200,24/11/2026,HQCF,Cassava,-10,500,recorded',
    'B-2026-201,2026-11-25,Garri,Cassava,1500,,',
  ].join('\n');

  const parsed = parseCsvText(csv);
  const mapping = suggestColumnMappings(parsed.headers, 'production');
  const preview = validateCsvRows({
    datasetType: 'production',
    fileName: 'test.csv',
    headers: parsed.headers,
    rawRows: parsed.rows,
    columnMappings: mapping,
    existingKeys: new Set(['b-2026-118']),
  });

  assert.equal(preview.rows[0].isDuplicate, true);
  assert.equal(preview.rows[0].errors.length, 0);
  assert.ok(preview.rows[0].warnings.length > 0);

  assert.ok(preview.rows[1].errors.length >= 2);
  assert.equal(preview.rows[1].included, false);

  assert.equal(preview.rows[2].errors.length, 0);
  assert.ok(preview.rows[2].warnings.length >= 1);
});

test('buildSampleCsvTemplate produces parseable CSV for all datasets', () => {
  for (const type of ['production', 'inventory', 'energy'] as const) {
    const csv = buildSampleCsvTemplate(type);
    const parsed = parseCsvText(csv);
    assert.ok(parsed.headers.length >= 6);
    assert.ok(parsed.rows.length >= 2);
  }
});
