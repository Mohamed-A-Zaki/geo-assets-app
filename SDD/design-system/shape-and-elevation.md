# Shape and elevation

Values come from [tokens.md](tokens.md#4-spacing-radius-sizing) and [tokens.md](tokens.md#5-elevation-ink-derived-no-new-hue).

## Radius

| Token | Use |
|---|---|
| `radius.sm` | Badges, small chips, pagination items |
| `radius.md` | Inputs, buttons, selects, map controls |
| `radius.lg` | Cards and panels |
| `radius.xl` | Large panels and dialogs |
| `radius.full` | Pills and circular icon buttons only |

Do not mix radii inside one component. A control is `radius.md`; its menu is `radius.md`; its container card is `radius.lg`.

## Borders

| Token | Use |
|---|---|
| `border.width.thin` | Quiet dividers (`border.default`) |
| `border.width.strong` | Inputs, focusable outlines, selected marker outline (`border.strong`) |
| `border.width.selected` | Selected asset marker / strong selection outline |
| `focus.width` + `focus.offset.width` | Focus ring and its offset gap |

- `border.default` is decorative only; it does not meet UI contrast. Interactive controls use `border.strong`.
- Use `border.default` for table row separators and card edges; use `border.strong` for inputs, outline buttons, and map controls.
- Borders and shadows are not interchangeable: do not use a shadow to fake a divider.

## Elevation

| Token | Use |
|---|---|
| `shadow.0` | Flat surfaces, tables, page sections |
| `shadow.1` | Cards, small dropdowns |
| `shadow.2` | Popovers, floating map controls, select menus |
| `shadow.3` | Modals, drawers, toasts |

- Shadows are Ink-derived; never add a colored shadow.
- In dark mode use `shadow.dark.*` and lean more on surface steps (`background.surface` vs `background.elevated`) and `border.default`.
- Do not stack shadows; one elevation per element.

## Layers

| Token | Use |
|---|---|
| `z.base` | Page content |
| `z.sticky` | Sticky headers, table headers |
| `z.dropdown` | Menus, selects |
| `z.overlay` | Scrims |
| `z.modal` | Dialogs/drawers |
| `z.popover` | Popovers above modals |
| `z.toast` | Notifications (topmost) |

## Do / Don't

- Do use `radius.lg` cards on `background.canvas` for calm separation.
- Do raise dialogs with `shadow.3` + `background.overlay`.
- Don't use `radius.full` on rectangular cards.
- Don't deepen shadows for hover; change border/background instead.
- Don't add a second z-index scale.
