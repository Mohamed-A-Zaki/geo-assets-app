# Typography

Arabic-first, RTL-first typography. All values are tokens in [tokens.md](tokens.md#3-typography).

## Families

| Role | Token | Notes |
|---|---|---|
| UI (Arabic + Latin) | `font.family.ui` | **Tajawal** (approved). Covers headings, buttons, tables, forms, body. |
| Mono (codes, IDs, coordinates) | `font.family.mono` | System monospace stack (approved default). Always rendered with `dir="ltr"`. |

Font loading (Default): self-host Tajawal through the app's font pipeline (e.g. a `@fontsource` package) rather than a runtime third-party CDN; preload the UI weights in use and `font-display: swap`. Fallbacks are in `font.family.ui`.

## Type scale

| Role | Size token | Weight token | Line-height token |
|---|---|---|---|
| Caption / helper | `font.size.12` | `font.weight.regular` | `line-height.caption` |
| Label / table header / button | `font.size.14` | `font.weight.medium` | `line-height.body` |
| Body (base) | `font.size.16` | `font.weight.regular` | `line-height.body` |
| Subheading / lead | `font.size.20` | `font.weight.medium` | `line-height.heading` |
| H3 | `font.size.24` | `font.weight.bold` | `line-height.heading` |
| H2 | `font.size.30` | `font.weight.bold` | `line-height.heading` |
| H1 | `font.size.36` | `font.weight.bold` | `line-height.heading` |
| Display (rare) | `font.size.48` | `font.weight.bold` | `line-height.tight` |

Rules:

- Body text is `font.size.16`; helper text never below `font.size.12`.
- Weights: `font.weight.regular` (body), `font.weight.medium` (labels/emphasis), `font.weight.bold` (headings/strong). Tajawal has no 600; do not fake it.
- Line heights are generous for Arabic diacritics; keep `line-height.body` for paragraphs and form help.

## Arabic and mixed text

- No letter-spacing for Arabic; keep `letter-spacing.normal`.
- Arabic-Indic vs Latin digits: use the `ar-EG` locale for user-facing numbers/dates; technical values (IDs, coordinates, codes) stay Latin digits and `dir="ltr"`.
- Test punctuation and mixed Arabic/Latin lines; keep a space before/after inline Latin tokens.
- Do not uppercase Arabic; casing applies to Latin acronyms only.

## Mono usage

- Use `font.family.mono` for UUIDs, asset codes, coordinates, API values, and code.
- Wrap these values in `dir="ltr"` (or an isolating element); never let bidi reorder them.
- Coordinates are shown in a readable format, but data exchange keeps GeoJSON `[longitude, latitude]`.

## Do / Don't

- Do use one weight step for emphasis, not three.
- Do keep headings short; Arabic headings expand — allow wrapping.
- Don't use monospace for normal Arabic prose.
- Don't use font size below `font.size.12` for readable text.
- Don't stretch or condense Tajawal.
