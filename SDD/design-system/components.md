# Components

The design system ships **no custom components**. Mantine already provides the components, states, and accessibility; screens import them directly from `@mantine/core` (and related Mantine packages) and style them through the theme ([DS-043](README.md#ds-043), [TDR-021](../tdrs/TDR-021-design-system-integration.md)).

## Rule

- Import from Mantine: `import { Button, TextInput, Card } from '@mantine/core';`
- Do **not** create `packages/design-system/src/components/*` wrappers, and do not re-export Mantine as a second component library.
- Apply theme-level customization in `theme.ts` (`components: { Button: Button.extend({...}) }`) only when it applies app-wide.
- Compose screens with Mantine + Tailwind utilities; a product-specific layout may be a page/section component in the feature folder, not a design-system primitive.

## Common components and their usage

| Need | Mantine component | Notes |
|---|---|---|
| Primary action | `Button` | `variant="filled"`, `color="blue"`; one primary per view |
| Secondary action | `Button` | `variant="default"`/`"subtle"` |
| Icon-only action | `ActionIcon` | Arabic `aria-label`; mirrored directional icons per [iconography](iconography.md) |
| Text input | `TextInput` | Always with a visible `label`; errors via `error` |
| Password | `PasswordInput` | Use Mantine's visibility toggle |
| Select | `Select` | Searchable where lists are long |
| Checkbox / Switch | `Checkbox` / `Switch` | Use `Switch` for instant on/off settings |
| Form | `@mantine/form` (`useForm`) | Validation messages in Arabic; see [PRD-004](../prds/PRD-004-atomic-organization-registration.md) |
| Card / panel | `Card` | `withBorder`, `radius="lg"`, `shadow="sm"` |
| Table | `Table` | Sticky header by default; row count via `Pagination` |
| Status | `Badge` | `color` per status + text label |
| Feedback | `Alert` / `@mantine/notifications` | Errors and confirmations |
| Loading | `Loader` / `Skeleton` | Quiet, no decorative loop |
| Overlay | `Modal` / `Drawer` | Focus trap and restore are built in |
| Navigation | `Tabs`, `AppShell` | `AppShell` for the app frame |
| Paging | `Pagination` | Keep visible totals |
| Map | Leaflet + Mantine buttons | Map palette decided in [TDR-006](../tdrs/TDR-006-maps.md) |

## States

Every component must show **default, hover, focus, active, disabled, loading, error, empty** where applicable. Mantine provides these; do not suppress or restyle them inconsistently. Always pair color changes with a non-color cue.

## Composition rules

- One primary action per view; everything else is secondary/subtle.
- Labels are visible; placeholders are not labels.
- Keep Mantine component sizes consistent per context (`md` by default).
- Do not nest `Card` in `Card`; use a section or a divider.
- Use `Stack`/`Group`/`SimpleGrid`/`Grid` for layout, plus Tailwind utilities.

## What was removed

The previous [DS-029](README.md#ds-029)..[DS-035](README.md#ds-035) wrapper specifications (Button, Input, Card, Badge, Toast, Modal, etc.) are superseded by [DS-043](README.md#ds-043). Do not build `packages/design-system` wrappers.
