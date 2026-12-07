# localized-ordinal-suffix-selector-tools

Returns the correct ordinal suffix for a cardinal number based on locale-specific plural rules.

```js
import { getOrdinalSuffix } from './src/index.js';

getOrdinalSuffix(1, 'en'); // 'st'
getOrdinalSuffix(2, 'en'); // 'nd'
getOrdinalSuffix(11, 'en'); // 'th'
getOrdinalSuffix(1, 'fr'); // 'er'
getOrdinalSuffix(3, 'sv'); // ':e'
```

## Why this exists

Ordinal suffixes look trivial until you hit the teens. English needs `11th`, `12th`, and `13th` rather than `11st`, `12nd`, `13rd`, and Swedish switches between `:a` and `:e` depending on the last digit and whether the number ends in 11 or 12. A naive `n % 10` lookup gets these wrong. This library encodes the actual rules for the locales it supports.

The trade-off is scope: only the locales listed below are supported, and the caller must pass an explicit locale. There is no attempt to fall back to a host default, because doing so would require a runtime dependency or a platform-specific API that is not available in every JavaScript environment.

## Supported locales

`en`, `fr`, `it`, `es`, `pt`, `de`, `nl`, `sv`, `da`, `nb`, `fi`.

The locale argument is a lower-case BCP 47 language tag. Region subtags are not accepted; pass the base language.

## API

### `getOrdinalSuffix(n, locale)`

Returns the ordinal suffix for the positive integer `n` in `locale`. Throws a `TypeError` if `n` is not a positive integer or if `locale` is not one of the supported tags.

### `ordinalSuffix(n, locale)`

Alias for `getOrdinalSuffix`.

### `locales`

An object mapping each supported tag to its rule. Each entry has `code`, `suffix`, and `defaultSuffix`. The `suffix` function is what `getOrdinalSuffix` calls.

## Edge cases

Zero, negative numbers, and non-integers are rejected rather than given a suffix. Ordinal suffixes are not defined for those inputs in any of the supported locales, and returning a plausible-looking suffix would hide a caller bug. If you need to format zero, handle it before calling this library.

## Performance

The window keeps a bounded buffer, so `push` is constant time and memory does not
grow with the length of the stream. `peak` and `trough` are linear in the window
size, which is the trade that keeps `push` cheap.

