# Typography

All values live in `tokens.md`. This file explains font roles and usage; it does not define values.

## Font families

| Role | Token | Notes |
|---|---|---|
| Arabic UI | `font.family.arabic` | Tajawal, with Noto Sans Arabic and system fallbacks. |
| English UI | `font.family.latin` | Roboto, with system fallbacks. |
| Technical values | `font.family.mono` | Roboto Mono for asset numbers, coordinates, and tokens. |

The interface switches family by language: `html[lang="ar"]` uses the Arabic stack and `html[lang="en"]` uses the Latin stack. Both stacks share the same weights and sizes, so switching language does not change layout rhythm.

## Type scale

The scale uses a 1.2 ratio on a base of `font.size.md`.

| Token | Role |
|---|---|
| `font.size.xs` | Captions, helper text, badges, table meta. |
| `font.size.sm` | Labels, secondary text, table cells, default button text. |
| `font.size.md` | Body text, inputs, default reading size. |
| `font.size.lg` | Lead paragraphs, section subtitles. |
| `font.size.xl` | Card titles and level-5 headings. |
| `font.size.2xl` | Level-4 headings and prominent values. |
| `font.size.3xl` | Level-3 headings and dashboard stat values. |
| `font.size.4xl` | Level-2 headings. |
| `font.size.5xl` | Level-1 page titles on wide screens. |

## Weights

| Token | Use |
|---|---|
| `font.weight.regular` | Body text, table cells, inputs, long descriptions. |
| `font.weight.medium` | Labels, buttons, navigation items, table headers, emphasis. |
| `font.weight.bold` | Page titles, section headings, stat values. |

## Line heights

| Token | Use |
|---|---|
| `font.lineHeight.tight` | Large headings and stat values. |
| `font.lineHeight.snug` | Section headings and card titles. |
| `font.lineHeight.normal` | Default body text, labels, controls. |
| `font.lineHeight.relaxed` | Long descriptions and help text. |
| `font.lineHeight.loose` | Arabic body text where the script needs more vertical room. |

## Arabic typography

- Use Tajawal at weights 400, 500, and 700 only; do not synthesize other weights.
- Never add letter spacing to Arabic text; connected script breaks visually.
- Do not use all-caps for Arabic; it has no effect and looks wrong.
- Prefer `font.lineHeight.relaxed` or `font.lineHeight.loose` for paragraphs longer than two lines.
- Keep Latin-script values (emails, asset numbers, coordinates) in the Latin or mono stack and mark them left-to-right.
- Use the Arabic comma and question mark in Arabic copy, not the Latin forms.

## Latin typography

- Use Roboto at weights 400, 500, and 700.
- Headings use `font.lineHeight.tight`; body uses `font.lineHeight.normal`.
- Avoid letter spacing except for very small uppercase labels, which the product does not use.

## Do and don't

- **Do** use one page title per screen at `font.size.3xl` or `font.size.4xl`.
- **Do** keep body text at `font.size.md` and never below `font.size.sm` for reading.
- **Do** use the mono stack for asset numbers so digits align in tables.
- **Don't** use more than three weights on one screen.
- **Don't** use color alone to create hierarchy; pair size and weight with color.
- **Don't** hard-code a font family or size; use the tokens.
