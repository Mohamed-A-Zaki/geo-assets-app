# RTL and Internationalization

The product is bilingual: **Arabic is the default**, English is a per-account switch ([DB-018](../DATABASE.md#db-018), [TDR-008](../tdrs/TDR-008-i18next-rtl.md)). Arabic is right-to-left; English is left-to-right. Values live in `tokens.md`; this file defines behavior.

## Language and direction

- Set `lang` and `dir` on the root element: `ar` with `rtl`, `en` with `ltr`.
- The chosen language is stored with the account and restored on sign-in.
- Use `i18next` and `react-i18next`; all user-facing strings come from translation resources.
- The document title, form labels, validation messages, toasts, and empty states are all translated.
- Do not concatenate translated fragments; use full messages and i18next pluralization.

## Logical properties

Use logical CSS properties everywhere; never physical left or right for layout.

| Instead of | Use |
|---|---|
| `margin-left`, `margin-right` | `margin-inline-start`, `margin-inline-end` |
| `padding-left`, `padding-right` | `padding-inline-start`, `padding-inline-end` |
| `border-left`, `border-right` | `border-inline-start`, `border-inline-end` |
| `left`, `right` (positioning) | `inset-inline-start`, `inset-inline-end` |
| `text-align: left/right` | `text-align: start/end` |

Tailwind utilities: prefer `ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`, `text-end`; avoid `ml-*`, `mr-*`, `pl-*`, `pr-*`, `left-*`, `right-*`.

## What mirrors

- Sidebar and navigation to the inline-start.
- Forms, labels, and error text.
- Tables: column order follows the DOM; numeric and asset-number cells align to the inline-end.
- Pagination chevrons.
- Menus, popovers, and dropdowns.
- Modal close button to the inline-end.
- Toast icon at the inline-start.
- Breadcrumb and progress direction.

## What does not mirror

- The map and its spatial controls; Leaflet renders geography, not text flow.
- Logos and official marks.
- Asset numbers, coordinates, emails, URLs, and file names; wrap them in `dir="ltr"` with isolation.
- Status symbols whose meaning is spatial (for example a check mark).

## Icons

Follow `iconography.md`: mirror directional icons (chevrons, arrows, indent) and keep non-directional icons (search, plus, pin, trash) fixed.

## Typography

- Arabic uses the Arabic family at weights 400, 500, and 700; no letter spacing.
- Use the Arabic comma and question mark in Arabic copy.
- Increase line height for Arabic paragraphs as defined in `typography.md`.
- Keep the same type scale in both languages so layout rhythm stays stable.

## Numbers and dates

- Use **Latin numerals in both languages** ([DS-013](README.md#ds-013)).
- Arabic UI dates use the **Hijri (Umm al-Qura)** calendar with Latin numerals.
- English UI dates use the Gregorian calendar with Latin numerals (assumed default; recorded in `README.md`).
- Asset numbers keep the `AST-YYYY-NNNNNN` format and stay left-to-right.
- Times and coordinates are left-to-right and use the mono stack where alignment matters.

## Testing checklist

- Sign in, navigate, and sign out in both languages.
- Verify the sidebar, header, tables, pagination, modals, menus, toasts, and empty states in RTL.
- Verify forms and inline errors in RTL.
- Verify the map, markers, popups, and list fallback in both directions.
- Verify numbers, dates, asset numbers, and coordinates render left-to-right.
- Verify layout with long Arabic strings and with mixed Arabic and Latin text.
- Verify dark mode in both languages.

## Do and don't

- **Do** put direction on the root and let components inherit it.
- **Do** test with the longest supported strings, not the shortest.
- **Don't** hardcode translated text or use `dir` on individual words except for left-to-right values.
- **Don't** mirror the map, logos, or numeric values.
- **Don't** rely on icon position alone to convey meaning.
