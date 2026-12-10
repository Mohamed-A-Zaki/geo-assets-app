# Shape and Elevation

All values live in `tokens.md`. This file explains how to use radius, borders, shadows, and layers; it does not define values.

## Radius

The system uses a small radius for a calm, official feel.

| Token | Use |
|---|---|
| `radius.xs` | Badges and tiny chips when a square shape is needed. |
| `radius.sm` | Buttons, inputs, selects, pagination, navigation items. |
| `radius.md` | Toasts, popups, small panels. |
| `radius.lg` | Cards, modals, image dropzone. |
| `radius.xl` | Large feature panels only. |
| `radius.full` | Status badges, pills, avatars. |

Never mix radii inside one component. A card uses `radius.lg` throughout; its inner controls still use `radius.sm`.

## Borders

- `border.width.thin` is the default border for inputs, cards, table dividers, and separators.
- `border.width.thick` is reserved for focus rings and strong emphasis.
- Borders use `color.border.default`; strong borders use `color.border.strong`.
- Elevation never replaces a border on data surfaces; use both for clear separation.

## Shadows

Shadows are subtle and always paired with a border.

| Token | Use |
|---|---|
| `shadow.0` | Flat surfaces inside a card. |
| `shadow.1` | Default cards and stat cards. |
| `shadow.2` | Dropdowns, menus, popovers, sticky headers. |
| `shadow.3` | Modals, dialogs, toasts. |
| `shadow.4` | Only for the topmost overlay in a stack; avoid stacking. |

Dark mode uses stronger shadows because surfaces are darker; the shadow tokens already encode the scheme.

## Z-index layers

| Token | Use |
|---|---|
| `zIndex.base` | Page content. |
| `zIndex.sticky` | Sticky table headers and page action bars. |
| `zIndex.dropdown` | Menus, selects, popovers. |
| `zIndex.overlay` | Modal backdrop and drawer overlay. |
| `zIndex.modal` | Modal and drawer content. |
| `zIndex.toast` | Notifications. |
| `zIndex.tooltip` | Tooltips above everything. |

Never invent a z-index; use the layer tokens.

## Do and don't

- **Do** use `radius.sm` for controls and `radius.lg` for containers.
- **Do** use a border plus `shadow.1` for cards.
- **Do** keep modal shadows at `shadow.3` and avoid nested modals.
- **Don't** use large radius on data tables or form inputs.
- **Don't** use heavy shadows for decoration.
- **Don't** stack more than two elevation levels in one region.
