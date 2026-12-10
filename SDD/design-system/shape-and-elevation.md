# Shape and elevation

Shape and elevation use Mantine's defaults with a soft, minimal feel: `defaultRadius: 'md'` and light shadows ([DS-042](README.md#ds-042)).

## Radius

Mantine radius keys: `xs`, `sm`, `md`, `lg`, `xl`.

| Use | Radius |
|---|---|
| Inputs, buttons, selects (default) | `md` (`defaultRadius`) |
| Cards and panels | `lg` |
| Badges / pills | `xl` or `xl`/pill |
| Circular icon buttons | `xl` + circular (`radius="xl"`) |

Do not mix radii inside one component. A control uses `md`; a card uses `lg`.

## Borders

- Prefer a 1px neutral border over a shadow to separate surfaces (minimal look).
- Use Tailwind `border` / Mantine `withBorder` where appropriate.
- Interactive controls must keep a visible border or focus ring that meets UI contrast ([accessibility.md](accessibility.md)).

## Elevation

Use Mantine shadow keys (`xs`, `sm`, `md`, `lg`, `xl`).

| Use | Shadow |
|---|---|
| Flat surfaces, tables, page sections | none or `xs` |
| Cards, small dropdowns | `sm` |
| Popovers, select menus, floating controls | `md` |
| Modals, drawers, toasts | `lg`/`xl` |

- One elevation per element; do not stack shadows.
- Do not add colored shadows.
- In dark mode, lean on surface steps and borders rather than deep shadows.

## Layers

Use Mantine's z-index handling for its own overlays; do not add a parallel z-index scale. For custom fixed elements, use Tailwind's `z-*` utilities consistently and keep overlays above content but below Mantine modals/notifications.

## Do / Don't

- Do use border separation for a calm, minimal surface.
- Do raise dialogs above a Mantine overlay and restore focus on close.
- Don't use pill radius on rectangular cards.
- Don't deepen shadows for hover; change border/background instead.
