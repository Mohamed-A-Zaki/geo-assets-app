# Iconography

Icon set: **Tabler Icons** (`@tabler/icons-react`), approved. Mantine natively pairs with it; it provides directional icons needed for RTL mirroring. Sizes, stroke, and colors are tokens in [tokens.md](tokens.md#4-spacing-radius-sizing).

## Sizes and style

| Token | Use |
|---|---|
| `icon.size.sm` | Inline with caption/label text, table sort indicators |
| `icon.size.md` | Buttons, inputs, menu items |
| `icon.size.lg` | Section headers, empty states |
| `icon.size.xl` | Map controls, feature highlights |
| `icon.stroke` | Default stroke width for all UI icons |

- Use outline (stroke) icons consistently; do not mix filled and outline in the same surface.
- Size by token only; no arbitrary icon sizes.
- Icons inherit text color unless a state token applies (`icon.color` rules below).

## Color

| Context | Token |
|---|---|
| Default with text | inherits `text.primary` / `text.secondary` |
| Muted / decorative | `text.muted` |
| On primary action | `text.on-primary` |
| Danger action | `status.danger.foreground` |
| Status | `status.<name>.icon` |
| Selected marker | `color.map.selected` (with shape/outline, not color alone) |

## RTL and mirroring

Mirror direction-bearing icons when the UI direction flips:

- Arrows/chevrons (back/forward, previous/next), undo/redo, indent/outdent, reply/forward, text-align, list-order, send.
- Do **not** mirror: clock, media play/pause, plus/minus, checkmarks, brand/logo icons, map/compass, numbers, QR codes.
- Never mirror the map itself or geographic data.

## Accessibility

- An icon beside text is decorative (`aria-hidden`), because the text names the action.
- An icon-only button requires an Arabic `aria-label` that names the action; a tooltip may supplement but not replace it.
- Do not use color-only icons to convey status; pair with text/shape.

## Do / Don't

- Do use one icon per action and keep it consistent across screens.
- Do use `icon.size.md` in standard buttons.
- Don't use an unfamiliar icon without a label.
- Don't scale stroke thickness arbitrarily below `icon.stroke`.
- Don't mirror non-directional icons.
