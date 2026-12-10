# Colors

All values live in `tokens.md`. This file explains roles, usage, and contrast; it does not define values.

## Palette roles

| Role | Tokens | Use |
|---|---|---|
| Primary | `color.primary.*` | Brand, primary actions, links, focus, selected navigation. |
| Secondary | `color.secondary.*` | Secondary actions, accents, map selection highlight. |
| Neutral | `color.neutral.*` | Backgrounds, surfaces, text, borders, disabled states. |
| Success | `color.success.*` | Good status, positive confirmations. |
| Warning | `color.warning.*` | Needs Maintenance status, caution messages, proximity warning. |
| Danger | `color.danger.*` | Out of Service status, destructive actions, errors. |
| Info | `color.info.*` | Neutral informational messages. |

## Semantic usage

| UI part | Light token | Dark token |
|---|---|---|
| Page background | `color.bg.page` | `color.bg.page` |
| Card and panel surface | `color.bg.surface` | `color.bg.surface` |
| Muted surface, table header | `color.bg.surfaceMuted` | `color.bg.surfaceMuted` |
| Primary text | `color.text.primary` | `color.text.primary` |
| Secondary text | `color.text.secondary` | `color.text.secondary` |
| Muted text | `color.text.muted` | `color.text.muted` |
| Subtle or placeholder text | `color.text.subtle` | `color.text.subtle` |
| Text on filled actions | `color.text.inverse` | `color.text.inverse` |
| Links | `color.text.link` | `color.text.link` |
| Borders | `color.border.default` | `color.border.default` |
| Strong borders | `color.border.strong` | `color.border.strong` |
| Focus ring | `color.border.focus` | `color.border.focus` |
| Primary button | `color.action.primary.bg` | `color.action.primary.bg` |
| Primary button hover | `color.action.primary.bgHover` | `color.action.primary.bgHover` |
| Primary button pressed | `color.action.primary.bgActive` | `color.action.primary.bgActive` |
| Secondary button | `color.action.secondary.bg` | `color.action.secondary.bg` |
| Ghost button hover | `color.action.ghost.bgHover` | `color.action.ghost.bgHover` |
| Danger button | `color.action.danger.bg` | `color.action.danger.bg` |
| Disabled control | `color.disabled.bg` | `color.disabled.bg` |
| Disabled text | `color.disabled.text` | `color.disabled.text` |
| Text selection | `color.selection.bg` | `color.selection.bg` |

## Status colors

Status is never color alone. Every status also shows a text label and a distinct icon or shape.

| Status | Foreground | Background | Border | Icon |
|---|---|---|---|---|
| Good | `color.status.success.fg` | `color.status.success.bg` | `color.status.success.border` | Check circle |
| Needs Maintenance | `color.status.warning.fg` | `color.status.warning.bg` | `color.status.warning.border` | Tool or alert triangle |
| Out of Service | `color.status.danger.fg` | `color.status.danger.bg` | `color.status.danger.border` | Block or x circle |
| Informational | `color.status.info.fg` | `color.status.info.bg` | `color.status.info.border` | Info circle |

Account status uses the same idea: Active uses the success treatment and Deactivated uses the neutral treatment, each with a text label.

## Contrast results

Ratios are computed with the WCAG 2.x relative-luminance formula. Normal text needs at least 4.5:1; large text and UI components need at least 3:1.

| Pair | Ratio | Result |
|---|---|---|
| `color.text.primary` on `color.bg.surface` (light) | 17.85 | Pass |
| `color.text.secondary` on `color.bg.surface` (light) | 10.35 | Pass |
| `color.text.muted` on `color.bg.surface` (light) | 7.58 | Pass |
| `color.text.subtle` on `color.bg.surface` (light) | 4.76 | Pass |
| `color.action.primary.text` on `color.action.primary.bg` (light) | 8.72 | Pass |
| `color.action.secondary.text` on `color.action.secondary.bg` (light) | 5.47 | Pass |
| `color.text.link` on `color.bg.surface` (light) | 7.02 | Pass |
| `color.status.success.fg` on `color.bg.surface` (light) | 5.02 | Pass |
| `color.status.warning.fg` on `color.bg.surface` (light) | 5.02 | Pass |
| `color.status.danger.fg` on `color.bg.surface` (light) | 6.47 | Pass |
| `color.status.info.fg` on `color.bg.surface` (light) | 5.93 | Pass |
| `color.text.primary` on `color.bg.surface` (dark) | 17.06 | Pass |
| `color.text.secondary` on `color.bg.surface` (dark) | 12.02 | Pass |
| `color.text.muted` on `color.bg.surface` (dark) | 6.96 | Pass |
| `color.action.primary.text` on `color.action.primary.bg` (dark) | 5.17 | Pass |
| `color.text.link` on `color.bg.surface` (dark) | 7.02 | Pass |
| `color.border.focus` on `color.bg.surface` (light) | 5.17 | Pass |
| `color.border.focus` on `color.bg.surface` (dark) | 7.02 | Pass |

Notes:

- `color.primary.500` on white is 3.68:1. It is allowed only for large text or non-text UI, never for normal body text.
- `color.neutral.400` on white is below 4.5:1; use it only for disabled or decorative elements, never for body text.
- Disabled text is exempt from WCAG contrast minimums but stays readable.

## Do and don't

- **Do** use the primary color for the single most important action on a screen.
- **Do** keep neutral surfaces dominant; color is an accent, not a background.
- **Do** pair every status color with a label and an icon.
- **Don't** use status colors for decoration or branding.
- **Don't** use the primary color for large text areas or backgrounds behind long body text.
- **Don't** invent a new color; add a semantic token through a new decision.
