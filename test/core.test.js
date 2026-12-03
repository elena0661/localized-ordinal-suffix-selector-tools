import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getOrdinalSuffix, ordinalSuffix, locales } from '../src/index.js';

test('english ordinal suffixes', () => {
  assert.equal(getOrdinalSuffix(1, 'en'), 'st');
  assert.equal(getOrdinalSuffix(2, 'en'), 'nd');
  assert.equal(getOrdinalSuffix(3, 'en'), 'rd');
  assert.equal(getOrdinalSuffix(4, 'en'), 'th');
  assert.equal(getOrdinalSuffix(11, 'en'), 'th');
  assert.equal(getOrdinalSuffix(12, 'en'), 'th');
  assert.equal(getOrdinalSuffix(13, 'en'), 'th');
  assert.equal(getOrdinalSuffix(21, 'en'), 'st');
  assert.equal(getOrdinalSuffix(22, 'en'), 'nd');
  assert.equal(getOrdinalSuffix(23, 'en'), 'rd');
  assert.equal(getOrdinalSuffix(101, 'en'), 'st');
  assert.equal(getOrdinalSuffix(111, 'en'), 'th');
});

test('french ordinal suffixes', () => {
  assert.equal(getOrdinalSuffix(1, 'fr'), 'er');
  assert.equal(getOrdinalSuffix(2, 'fr'), 'e');
  assert.equal(getOrdinalSuffix(21, 'fr'), 'e');
});

test('italian ordinal suffixes', () => {
  assert.equal(getOrdinalSuffix(1, 'it'), 'º');
  assert.equal(getOrdinalSuffix(2, 'it'), 'º');
  assert.equal(getOrdinalSuffix(100, 'it'), 'º');
});

test('spanish ordinal suffixes', () => {
  assert.equal(getOrdinalSuffix(1, 'es'), 'º');
  assert.equal(getOrdinalSuffix(2, 'es'), 'º');
});

test('portuguese ordinal suffixes', () => {
  assert.equal(getOrdinalSuffix(1, 'pt'), 'º');
  assert.equal(getOrdinalSuffix(2, 'pt'), 'º');
});

test('german ordinal suffixes', () => {
  assert.equal(getOrdinalSuffix(1, 'de'), '.');
  assert.equal(getOrdinalSuffix(2, 'de'), '.');
});

test('dutch ordinal suffixes', () => {
  assert.equal(getOrdinalSuffix(1, 'nl'), 'e');
  assert.equal(getOrdinalSuffix(2, 'nl'), 'e');
});

test('swedish ordinal suffixes', () => {
  assert.equal(getOrdinalSuffix(1, 'sv'), ':a');
  assert.equal(getOrdinalSuffix(2, 'sv'), ':a');
  assert.equal(getOrdinalSuffix(3, 'sv'), ':e');
  assert.equal(getOrdinalSuffix(11, 'sv'), ':e');
  assert.equal(getOrdinalSuffix(12, 'sv'), ':e');
  assert.equal(getOrdinalSuffix(21, 'sv'), ':a');
  assert.equal(getOrdinalSuffix(22, 'sv'), ':a');
});

test('danish ordinal suffixes', () => {
  assert.equal(getOrdinalSuffix(1, 'da'), '.');
  assert.equal(getOrdinalSuffix(2, 'da'), '.');
});

test('norwegian ordinal suffixes', () => {
  assert.equal(getOrdinalSuffix(1, 'nb'), '.');
  assert.equal(getOrdinalSuffix(2, 'nb'), '.');
});

test('finnish ordinal suffixes', () => {
  assert.equal(getOrdinalSuffix(1, 'fi'), '.');
  assert.equal(getOrdinalSuffix(2, 'fi'), '.');
});

test('ordinalSuffix is an alias for getOrdinalSuffix', () => {
  assert.equal(ordinalSuffix(1, 'en'), getOrdinalSuffix(1, 'en'));
  assert.equal(ordinalSuffix(3, 'en'), 'rd');
});

test('rejects non-positive integers', () => {
  assert.throws(() => getOrdinalSuffix(0, 'en'), TypeError);
  assert.throws(() => getOrdinalSuffix(-1, 'en'), TypeError);
  assert.throws(() => getOrdinalSuffix(1.5, 'en'), TypeError);
  assert.throws(() => getOrdinalSuffix(NaN, 'en'), TypeError);
  assert.throws(() => getOrdinalSuffix(Infinity, 'en'), TypeError);
});

test('rejects unsupported locales', () => {
  assert.throws(() => getOrdinalSuffix(1, 'xx'), TypeError);
  assert.throws(() => getOrdinalSuffix(1, ''), TypeError);
  assert.throws(() => getOrdinalSuffix(1, 123), TypeError);
});

test('locales object contains expected keys', () => {
  const expected = ['en', 'fr', 'it', 'es', 'pt', 'de', 'nl', 'sv', 'da', 'nb', 'fi'];
  for (const code of expected) {
    assert.ok(code in locales, `missing locale ${code}`);
    assert.equal(locales[code].code, code);
  }
});
