import test from 'node:test';
import assert from 'node:assert/strict';
import {
  EMPTY_BUSINESS_PROFILE,
  OGUN_VALLEY_BUSINESS_PROFILE,
} from '../data/businessProfileDemo';
import {
  evaluateProfileCompleteness,
  formatOperatingLocation,
  getBusinessInitials,
  hasUnsavedProfileChanges,
  normalizeWebsiteDisplayUrl,
  validateBusinessProfile,
} from './businessProfileUtils';

test('getBusinessInitials handles empty, single-word, and multi-word business names safely', () => {
  assert.equal(getBusinessInitials('Ogun Valley Agro-Processing Ltd.'), 'OV');
  assert.equal(getBusinessInitials('Rootscore'), 'RO');
  assert.equal(getBusinessInitials('   '), 'BP');
});

test('formatOperatingLocation joins only non-empty parts without dangling commas', () => {
  assert.equal(
    formatOperatingLocation('Abeokuta', 'Ogun State', 'Nigeria'),
    'Abeokuta, Ogun State, Nigeria',
  );
  assert.equal(formatOperatingLocation('', 'Ogun State', 'Nigeria'), 'Ogun State, Nigeria');
  assert.equal(formatOperatingLocation('', '', ''), '');
});

test('validateBusinessProfile requires business name and validates optional format fields without forcing optional entries', () => {
  const cleanMinimalErrors = validateBusinessProfile(EMPTY_BUSINESS_PROFILE, 2026);
  assert.deepEqual(cleanMinimalErrors, {});

  const missingNameErrors = validateBusinessProfile(
    { ...EMPTY_BUSINESS_PROFILE, businessName: '   ' },
    2026,
  );
  assert.ok(missingNameErrors.businessName);

  const formatErrors = validateBusinessProfile(
    {
      ...OGUN_VALLEY_BUSINESS_PROFILE,
      yearEstablished: '2099',
      website: 'not a url',
      businessEmail: 'bad-email',
      businessPhone: 'abc',
      primaryContactEmail: 'bad-contact-email',
    },
    2026,
  );
  assert.ok(formatErrors.yearEstablished);
  assert.ok(formatErrors.website);
  assert.ok(formatErrors.businessEmail);
  assert.ok(formatErrors.businessPhone);
  assert.ok(formatErrors.primaryContactEmail);
});

test('normalizeWebsiteDisplayUrl prepends https only when valid domain is supplied', () => {
  assert.equal(
    normalizeWebsiteDisplayUrl('ogunvalleyfoods.example'),
    'https://ogunvalleyfoods.example',
  );
  assert.equal(
    normalizeWebsiteDisplayUrl('https://ogunvalleyfoods.example/about'),
    'https://ogunvalleyfoods.example/about',
  );
  assert.equal(normalizeWebsiteDisplayUrl('invalid'), null);
});

test('evaluateProfileCompleteness accurately separates populated and minimal profiles without percentages', () => {
  const fullSummary = evaluateProfileCompleteness(OGUN_VALLEY_BUSINESS_PROFILE);
  assert.equal(fullSummary.suppliedCount, fullSummary.totalCount);
  assert.equal(fullSummary.missingItems.length, 0);

  const minimalSummary = evaluateProfileCompleteness(EMPTY_BUSINESS_PROFILE);
  assert.equal(minimalSummary.suppliedCount, 0);
  assert.equal(minimalSummary.missingItems.length, minimalSummary.totalCount);
});

test('hasUnsavedProfileChanges detects edits and ignores surrounding whitespace', () => {
  assert.equal(
    hasUnsavedProfileChanges(OGUN_VALLEY_BUSINESS_PROFILE, {
      ...OGUN_VALLEY_BUSINESS_PROFILE,
      businessName: `  ${OGUN_VALLEY_BUSINESS_PROFILE.businessName}  `,
    }),
    false,
  );

  assert.equal(
    hasUnsavedProfileChanges(OGUN_VALLEY_BUSINESS_PROFILE, {
      ...OGUN_VALLEY_BUSINESS_PROFILE,
      tradingName: 'Ogun Valley Agro Foods',
    }),
    true,
  );
});
