// Locale-specific ordinal suffix selection.
//
// The CLDR plural rules for ordinals are small and well-defined. Rather than
// shipping a full plural-rule engine, we hard-code the handful of rules that
// determine ordinal suffixes in the locales we support. This keeps the library
// dependency-free and deterministic. The trade-off is that only the listed
// locales are supported; callers must choose an explicit locale rather than
// relying on a system default, because there is no portable way to query the
// host's ordinal rules without a runtime dependency.

/**
 * @typedef {Object} LocaleRule
 * @property {string} code - BCP 47 language tag.
 * @property {(n: number) => string} suffix - Returns the ordinal suffix for n.
 * @property {string} defaultSuffix - Suffix used when n is not a positive integer.
 */

/**
 * English ordinal rules: 1st, 2nd, 3rd, 4th, 11th, 12th, 13th, 21st, ...
 * @param {number} n
 * @returns {string}
 */
function englishSuffix(n) {
  const mod100 = n % 100;
  if (mod100 >= 11 && mod100 <= 13) return 'th';
  switch (n % 10) {
    case 1: return 'st';
    case 2: return 'nd';
    case 3: return 'rd';
    default: return 'th';
  }
}

/**
 * French ordinal rules: 1er, 2e, 3e, ... (1re for feminine, but we use masculine).
 * @param {number} n
 * @returns {string}
 */
function frenchSuffix(n) {
  return n === 1 ? 'er' : 'e';
}

/**
 * Italian ordinal rules: 1º, 2º, 3º, ... (masculine).
 * @param {number} n
 * @returns {string}
 */
function italianSuffix(_n) {
  return 'º';
}

/**
 * Spanish ordinal rules: 1º, 2º, 3º, ... (masculine).
 * @param {number} n
 * @returns {string}
 */
function spanishSuffix(_n) {
  return 'º';
}

/**
 * Portuguese ordinal rules: 1º, 2º, 3º, ... (masculine).
 * @param {number} n
 * @returns {string}
 */
function portugueseSuffix(_n) {
  return 'º';
}

/**
 * German ordinal rules: 1., 2., 3., ... The suffix is a period.
 * @param {number} n
 * @returns {string}
 */
function germanSuffix(_n) {
  return '.';
}

/**
 * Dutch ordinal rules: 1e, 2e, 3e, ... (also 1ste, 2de, 3de, but we use the
 * simpler -e form which is always correct).
 * @param {number} n
 * @returns {string}
 */
function dutchSuffix(_n) {
  return 'e';
}

/**
 * Swedish ordinal rules: 1:a, 2:a, 3:e, ...
 * @param {number} n
 * @returns {string}
 */
function swedishSuffix(n) {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 || mod10 === 2) {
    if (mod100 !== 11 && mod100 !== 12) return ':a';
  }
  return ':e';
}

/**
 * Danish ordinal rules: 1., 2., 3., ... The suffix is a period.
 * @param {number} n
 * @returns {string}
 */
function danishSuffix(_n) {
  return '.';
}

/**
 * Norwegian Bokmål ordinal rules: 1., 2., 3., ... The suffix is a period.
 * @param {number} n
 * @returns {string}
 */
function norwegianSuffix(_n) {
  return '.';
}

/**
 * Finnish ordinal rules: 1., 2., 3., ... The suffix is a period.
 * @param {number} n
 * @returns {string}
 */
function finnishSuffix(_n) {
  return '.';
}

/**
 * A map of supported locales. The keys are lower-case BCP 47 language tags.
 * @type {Record<string, LocaleRule>}
 */
export const locales = {
  en: { code: 'en', suffix: englishSuffix, defaultSuffix: 'th' },
  fr: { code: 'fr', suffix: frenchSuffix, defaultSuffix: 'e' },
  it: { code: 'it', suffix: italianSuffix, defaultSuffix: 'º' },
  es: { code: 'es', suffix: spanishSuffix, defaultSuffix: 'º' },
  pt: { code: 'pt', suffix: portugueseSuffix, defaultSuffix: 'º' },
  de: { code: 'de', suffix: germanSuffix, defaultSuffix: '.' },
  nl: { code: 'nl', suffix: dutchSuffix, defaultSuffix: 'e' },
  sv: { code: 'sv', suffix: swedishSuffix, defaultSuffix: ':e' },
  da: { code: 'da', suffix: danishSuffix, defaultSuffix: '.' },
  nb: { code: 'nb', suffix: norwegianSuffix, defaultSuffix: '.' },
  fi: { code: 'fi', suffix: finnishSuffix, defaultSuffix: '.' },
};

/**
 * Returns the ordinal suffix for a cardinal number in the given locale.
 *
 * The number must be a positive integer. We deliberately reject zero and
 * negative numbers because ordinal suffixes are not defined for them in any
 * of the locales we support; silently returning a suffix would be misleading.
 * Non-integers and non-finite values also throw.
 *
 * @param {number} n - A positive integer.
 * @param {string} locale - A lower-case BCP 47 language tag, e.g. 'en'.
 * @returns {string} The ordinal suffix, e.g. 'st' for 1 in 'en'.
 * @throws {TypeError} If n is not a positive integer or locale is unsupported.
 */
export function getOrdinalSuffix(n, locale) {
  if (typeof n !== 'number' || !Number.isInteger(n) || n < 1) {
    throw new TypeError('n must be a positive integer');
  }
  if (typeof locale !== 'string' || !(locale in locales)) {
    throw new TypeError(`unsupported locale: ${locale}`);
  }
  return locales[locale].suffix(n);
}

/**
 * Alias for getOrdinalSuffix, kept for callers who prefer the shorter name.
 * @param {number} n
 * @param {string} locale
 * @returns {string}
 */
export function ordinalSuffix(n, locale) {
  return getOrdinalSuffix(n, locale);
}
