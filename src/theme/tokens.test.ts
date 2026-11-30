import test from 'node:test';
import assert from 'node:assert/strict';
import { ROOT_SCORE_TOKENS } from './tokens';

test('ROOT_SCORE_TOKENS matches exact specified brand palette hex codes', () => {
  assert.equal(ROOT_SCORE_TOKENS.colors.primary.rootForest, '#174B3A');
  assert.equal(ROOT_SCORE_TOKENS.colors.primary.livingGreen, '#347C65');
  assert.equal(ROOT_SCORE_TOKENS.colors.foundation.sageMist, '#E9EFE8');
  assert.equal(ROOT_SCORE_TOKENS.colors.foundation.warmParchment, '#F7F6F0');
  assert.equal(ROOT_SCORE_TOKENS.colors.accents.citrus, '#C6D65A');
  assert.equal(ROOT_SCORE_TOKENS.colors.accents.harvest, '#D9A441');
  assert.equal(ROOT_SCORE_TOKENS.colors.accents.terracotta, '#C96C55');
  assert.equal(ROOT_SCORE_TOKENS.colors.neutrals.ink, '#202B27');
  assert.equal(ROOT_SCORE_TOKENS.colors.neutrals.slate, '#65736C');
  assert.equal(ROOT_SCORE_TOKENS.colors.neutrals.border, '#DDE3DD');
  assert.equal(ROOT_SCORE_TOKENS.colors.neutrals.white, '#FFFFFF');
});

test('ROOT_SCORE_TOKENS defines Plus Jakarta Sans and IBM Plex Mono font families', () => {
  assert.equal(ROOT_SCORE_TOKENS.typography.primaryFont, 'Plus Jakarta Sans');
  assert.equal(ROOT_SCORE_TOKENS.typography.dataFont, 'IBM Plex Mono');
});
