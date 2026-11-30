import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeNiceScale,
  formatCompactAxisValue,
  mapValueToSvgY,
} from './chartHelpers';

test('computeNiceScale builds ascending bounds enclosing all values with zero floor when requested', () => {
  const scale = computeNiceScale([18, 42, 76], 4, true);
  assert.equal(scale.min, 0);
  assert.ok(scale.max >= 76);
  assert.ok(scale.ticks.length >= 4);
  assert.equal(scale.ticks[0], 0);
});

test('computeNiceScale handles flat values cleanly without NaN or zero span', () => {
  const scale = computeNiceScale([318, 318], 3, false);
  assert.ok(scale.max > scale.min);
  assert.ok(scale.ticks.length >= 2);
});

test('mapValueToSvgY maps min to bottom and max to top of plot box', () => {
  const bottomY = mapValueToSvgY(0, 0, 100, 16, 160);
  const topY = mapValueToSvgY(100, 0, 100, 16, 160);
  assert.equal(bottomY, 176);
  assert.equal(topY, 16);
});

test('formatCompactAxisValue formats millions, thousands, and percentages concisely', () => {
  assert.equal(formatCompactAxisValue(6_180_000), '6.2M');
  assert.equal(formatCompactAxisValue(25_000), '25k');
  assert.equal(formatCompactAxisValue(74.2, '%'), '74.2%');
});
