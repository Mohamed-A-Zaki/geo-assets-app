# Colors

The Meridian palette is fixed by the project specification; generated tints/shades are documented in [tokens.md](tokens.md#2-generated-color-scales-g). Use token names only — never raw hex in components.

## Roles

| Role | Light token | Dark token | Use |
|---|---|---|---|
| Canvas | `background.canvas` | `background.canvas` | App background behind surfaces |
| Surface | `background.surface` | `background.surface` | Cards, panels, tables, inputs, menus |
| Elevated | `background.elevated` | `background.elevated` | Popovers, dialogs, raised panels |
| Overlay | `background.overlay` | `background.overlay` | Modal/loading scrim |
| Selected | `background.selected` | `background.selected` | Selected rows/items (with an icon or check) |
| Text primary | `text.primary` | `text.primary` | Body, headings, values |
| Text secondary | `text.secondary` | `text.secondary` | Labels, table headers |
| Text muted | `text.muted` | `text.muted` | Help text, placeholders, captions |
| Text disabled | `text.disabled` | `text.disabled` | Disabled labels (exempt from contrast) |
| Text inverse | `text.inverse` | `text.inverse` | Text on inverse surfaces |
| Link | `text.link` | `text.link` | Links and focus-adjacent actions |
| Border default | `border.default` | `border.default` | Quiet dividers only |
| Border strong | `border.strong` | `border.strong` | Inputs, interactive outlines |
| Border focus | `border.focus` | `border.focus` | Focus indicator |
| Border selected | `border.selected` | `border.selected` | Active selection outline |
| Primary action | `action.primary.background` / `.foreground` | same | Primary buttons and active indicators |
| Danger action | `action.danger.background` / `.foreground` | same | Destructive actions only |

## When to use each signature color

- **Deep Teal** (`action.primary.*`): primary actions, active navigation indicator, default asset markers. Not for body text or small labels.
- **Signal Blue** (`text.link`, `border.focus`, `status.info.*`, clusters): links, focus rings, info, map clusters.
- **Amber** (`color.map.selected`, `background.selected` companions): selected/attention states, selected markers. It is never small text on a light background and never white text on it; pair it with a shape/outline and Ink text.
- **Ink / Slate / Border / Cloud / Surface**: text, quiet surfaces, and separators. Border is decorative only; interactive borders use `border.strong`.

## State colors

| State | Token |
|---|---|
| Primary hover | `action.primary.hover` |
| Primary active | `action.primary.active` |
| Primary disabled | `action.primary.disabled.background` / `.foreground` |
| Primary subtle | `action.primary.subtle.background` / `.foreground` |
| Danger | `action.danger.background` / `.foreground` / `.hover` |
| Row hover | `table.row.hover` |
| Row selected | `table.row.selected.background` / `.foreground` |
| Focus | `focus.ring` + `focus.offset` |
| Link | `text.link`; hover uses `link.hover.foreground` |

## Status / badge colors

| Status | Foreground | Background | Filled (if needed) |
|---|---|---|---|
| Success | `status.success.foreground` | `status.success.background` | Use `status.success.foreground` as fill with `text.on-primary` text (contrast-checked) |
| Warning | `status.warning.foreground` | `status.warning.background` | Fill `color.status.warning` with `text.primary` (Ink), never white |
| Danger | `status.danger.foreground` | `status.danger.background` | Fill `action.danger.background` with `action.danger.foreground` |
| Info | `status.info.foreground` | `status.info.background` | Fill `status.info.foreground` with white text |
| Neutral | `status.neutral.foreground` | `status.neutral.background` | Use the background token |

Every status also shows a text label and/or icon; color alone never conveys state. Contrast pairs and ratios are in [accessibility.md](accessibility.md#contrast-results).

## Data visualization

Use `color.viz.1` … `color.viz.8` in order for series. Do not recolor a series when filtering. Labels and legends are required; color alone is not a series identifier.

## Map colors

- Land `map.land`, water `map.water`, boundary `map.boundary`; keep them quiet so markers read clearly.
- Asset markers `map.asset`; selected `map.selected` plus a thicker outline and a shape/shadow change; clusters `map.cluster` with a count label.
- Boundary must not compete with markers. Never place strong map fills behind markers.
- Do not swap longitude/latitude or mirror the map for RTL; only UI chrome mirrors (see [rtl-and-i18n.md](rtl-and-i18n.md)).

## Do / Don't

- Do use `background.canvas` behind `background.surface` to create calm depth.
- Do use `border.strong` for inputs and focusable outlines.
- Don't use `color.neutral.border` as the only border of an interactive control (contrast too low).
- Don't use Amber or the raw Warning/Success colors as small text on light surfaces.
- Don't use white text on Amber or raw Warning backgrounds.
- Don't introduce new brand hues; generated tints/shades must stay traceable to a fixed primitive.
