# Meridian Usage Guide

One-page reference. Values live in [tokens.md](tokens.md); details in the linked files.

## Principles

- Arabic-first, RTL-first.
- Calm, practical admin UI for dense data and maps.
- Tokens only: no raw colors, spacing, radii, shadows, or durations.
- WCAG 2.2 AA; color is never the only signal.
- Mantine components, Tailwind layout, one Meridian theme.

## Color — when to use what

- **Deep Teal** (`action.primary.*`): primary buttons, active nav indicator, default asset markers.
- **Signal Blue** (`text.link`, `border.focus`, `status.info.*`): links, focus rings, info, map clusters.
- **Amber** (`color.map.selected`): selected/attention states and selected markers only.
- **Ink/Slate/Border/Cloud/Surface**: text and quiet surfaces. Border is decorative; interactive borders use `border.strong`.

Allowed: status colors as `status.<name>.foreground` on `status.<name>.background`, with a label and icon.
Forbidden: white text on Amber or raw Warning; Amber or raw Success/Warning as small text on light; Ink on primary teal; Border as the only interactive outline.

See [colors.md](colors.md) and [accessibility.md](accessibility.md#contrast-results).

## Typography

- UI: Tajawal (`font.family.ui`); mono: system stack (`font.family.mono`) for IDs/coordinates/codes with `dir="ltr"`.
- Scale: `font.size.12` … `font.size.48`; body `font.size.16`; weights `font.weight.regular/medium/bold`; Arabic line-height from `line-height.body`.
- No letter-spacing on Arabic; use `ar-EG` for visible numbers/dates.

See [typography.md](typography.md).

## Spacing, radius, elevation

- Spacing from `space.*` (base `space.1`); no arbitrary gaps.
- Radius: `radius.sm` (badges), `radius.md` (controls), `radius.lg` (cards), `radius.xl` (dialogs).
- Elevation: `shadow.0` flat, `shadow.1` cards, `shadow.2` popovers/map controls, `shadow.3` modals/toasts; dark uses `shadow.dark.*`.
- Layout: `grid.*` columns, containers `container.*`, page padding `space.6`.

See [spacing-and-layout.md](spacing-and-layout.md) and [shape-and-elevation.md](shape-and-elevation.md).

## Map rules

- Keep land/water/boundary quiet (`map.land`, `map.water`, `map.boundary`).
- Asset `map.asset`; selected `map.selected` **plus** a thicker outline and shape change; clusters `map.cluster` with a count.
- Never mirror the map or swap longitude/latitude; only UI chrome mirrors.
- Always provide an asset list/panel as a non-map alternative.

See [colors.md](colors.md#map-colors) and [components.md](components.md#14-asset-marker).

## Mantine + Tailwind

- Mantine is the component source; Tailwind handles layout/spacing/responsive utilities.
- Both read the same tokens through the theme bridge; do not duplicate values.
- Theme/override order: theme keys → `components.*` defaults/styles → Tailwind classes (layout only).
- Import Mantine styles once (via the preset); never twice.

See [framework-mapping.md](framework-mapping.md).

## Do / Don't

- Do use `border.strong` on inputs and focusable controls.
- Do pair status color with text and an icon.
- Do isolate emails, URLs, IDs, and coordinates with `dir="ltr"`.
- Don't use white on Amber/Warning or raw Success/Warning as small text.
- Don't hard-code hexes, px gaps, radii, or shadow strings.
- Don't mirror the map, logos, clocks, or non-directional icons.
- Don't show a color-only selected row/marker.
