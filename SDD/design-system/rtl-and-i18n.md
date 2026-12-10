# RTL and i18n

The MVP is **Arabic-only** and RTL-first (project specification §6.7). There is no English UI or language switcher. Values are tokens in [tokens.md](tokens.md).

## Document setup

- `<html lang="ar" dir="rtl">` at the root, not on a sub-section.
- Mantine: wrap the app in `DirectionProvider` with `initialDirection="rtl"`.
- Locale for user-facing numbers/dates: `ar-EG`.
- Tailwind: use logical utilities when available; otherwise CSS logical properties.

## Logical properties

- Use `margin-inline-start/end`, `padding-inline-start/end`, `inset-inline-start/end`, `border-inline-*`, `text-align: start`.
- Never use `left`/`right` for layout, positioning, or icons in shared components.
- Directional icons mirror; non-directional icons do not (see [iconography.md](iconography.md#rtl-and-mirroring)).

## What mirrors

- Sidebar on the start side, active indicator on the start edge, collapse control.
- Menus, drawers, modals, tabs, breadcrumbs, pagination, form icons, empty/loading layouts.
- Arrows/chevrons and other directional glyphs.

## What does not mirror

- The map, its tiles, marker positions, and geographic data.
- Longitude/latitude order; GeoJSON stays `[longitude, latitude]`.
- Logos, clocks, media controls, checkmarks, plus/minus, numeric values.
- The physical meaning of left/right on a compass.

## LTR isolation

Render these as `dir="ltr"` (or an isolating element) inside RTL text:

- Email addresses, URLs, domains.
- Asset codes, UUIDs, API keys.
- Coordinates and numeric ranges.
- Code snippets and file paths.
- Phone numbers.

Do not insert raw Latin tokens into Arabic sentences without isolation; bidi reordering can break them.

## Numbers, dates, coordinates

- User-facing numbers/dates use the `ar-EG` locale.
- Coordinates are displayed readably but exchanged as GeoJSON `[longitude, latitude]`.
- Do not swap latitude/longitude or reverse coordinate order for RTL.

## Text expansion

- Arabic labels can be longer than English equivalents; allow wrapping and avoid fixed-width text containers.
- Do not uppercase Arabic; casing applies to Latin acronyms only.
- Keep a space around inline Latin technical values.

## Do / Don't

- Do design every component RTL-first and test it in RTL.
- Do isolate emails, IDs, and coordinates.
- Don't mirror the map or swap coordinates.
- Don't use `left`/`right` in shared components.
- Don't mix English UI strings into the MVP.
