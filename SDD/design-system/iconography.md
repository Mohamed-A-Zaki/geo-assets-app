# Iconography

Icon set: **Tabler Icons** (`@tabler/icons-react`), which pairs natively with Mantine ([DS-020](README.md#ds-020), [DS-021](README.md#ds-021)).

## Sizes and style

Use the icon component's `size` prop (or Mantine's theme icon sizing):

| Use | Size |
|---|---|
| Inline with caption/label, sort indicators | 16px |
| Buttons, inputs, menu items | 18px |
| Section headers, empty states | 20px |
| Feature highlights, map controls | 24px |

- Use outline (stroke) icons consistently; do not mix filled and outline on the same surface.
- Default stroke ~1.5–2; do not scale stroke arbitrarily.
- Icons inherit the surrounding text color unless a state color applies.

## Color

| Context | Color |
|---|---|
| Default with text | inherits text color |
| Muted/decorative | Mantine `dimmed` |
| On primary action | the filled control's label color |
| Danger action | `red` |
| Status | the status color (always with text) |

## RTL and mirroring

Mirror direction-bearing icons when the UI direction flips:

- Arrows/chevrons (back/forward, previous/next), undo/redo, indent/outdent, reply/forward, text-align, list-order, send.
- Do **not** mirror: clock, media play/pause, plus/minus, checkmarks, brand/logo icons, map/compass, numbers, QR codes.
- Never mirror the map itself or geographic data.

## Accessibility

- An icon beside text is decorative (`aria-hidden`), because the text names the action.
- An icon-only button requires an Arabic `aria-label`; a tooltip supplements but never replaces it.
- Do not use color-only icons to convey status; pair with text or shape.

## Do / Don't

- Do use one icon per action and keep it consistent across screens.
- Do use ~18px icons in standard buttons.
- Don't use an unfamiliar icon without a label.
- Don't mirror non-directional icons.
