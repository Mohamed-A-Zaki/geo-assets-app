# Framework Mapping

This file maps the design system to the approved stack: React, Mantine, Tailwind, i18next, and Tabler Icons. Values live in `tokens.md`; this file defines where each token group lands in code.

## Stack

| Concern | Choice |
|---|---|
| UI components | Mantine v9 ([TDR-005](../tdrs/TDR-005-mantine-tailwind-ui.md)) |
| Utility styling | Tailwind CSS 4 with `tailwind-preset-mantine` ([TDR-005](../tdrs/TDR-005-mantine-tailwind-ui.md)) |
| Icons | Tabler Icons ([DS-009](README.md#ds-009)) |
| Fonts | `@fontsource` packages ([DS-023](README.md#ds-023)) |
| Language | i18next and react-i18next ([TDR-008](../tdrs/TDR-008-i18next-rtl.md)) |
| Direction | Mantine `DirectionProvider` and root `dir` |
| Theme scheme | Mantine color-scheme manager, local storage only |

## Token pipeline

1. `tokens.md` is the human source of truth for design decisions.
2. Tokens are mirrored into `packages/design-system/src/tokens.ts` as typed constants.
3. The package exports:
   - a Mantine theme object (primitive scales and component defaults);
   - CSS custom properties for semantic tokens, resolved per color scheme;
   - the Tailwind preset input consumed by `tailwind-preset-mantine`.
4. Components use **semantic** tokens (`color.bg.*`, `color.text.*`, `color.action.*`, `color.border.*`, `color.status.*`), not primitive scales.
5. Application code never hardcodes a color, size, duration, or shadow; it uses tokens or Mantine theme values.

## Color mapping

- Primitive scales (`primary`, `secondary`, `neutral`, `success`, `warning`, `danger`, `info`) become Mantine color tuples.
- `primary` is the Mantine `primaryColor` for default focus and accent behavior.
- Semantic tokens are exposed as CSS custom properties for both light and dark schemes.
- Status colors map to `color.status.*` and drive badges, markers, and alerts.
- Contrast rules in `colors.md` are enforced in component defaults, not left to call sites.

## Typography mapping

- `font.family.arabic` and `font.family.latin` map to theme font families and a language-based CSS rule on `html[lang]`.
- `font.size.*`, `font.lineHeight.*`, and `font.weight.*` map to Mantine `fontSizes`, `lineHeights`, `fontWeights`, and `headings`.
- `font.family.mono` is used for asset numbers, coordinates, and technical values.

## Spacing, radius, shadows, and layers

- `space.*` maps to Mantine `spacing` and to Tailwind spacing utilities through the preset.
- `radius.*` maps to Mantine `radius` and Tailwind rounded utilities.
- `shadow.*` maps to Mantine `shadows` and Tailwind shadow utilities.
- `breakpoint.*` maps to Mantine `breakpoints` and Tailwind screens.
- `zIndex.*` maps to Mantine `zIndex` and Tailwind z-index utilities.
- Component tokens (`button.*`, `input.*`, `table.*`, `card.*`, `modal.*`, `toast.*`, `appShell.*`, `statCard.*`, `emptyState.*`, `dropzone.*`, `map.*`) become component-level `defaultProps` and `styles` in the theme.

## Component mapping

| Design component | Mantine / library | Token group |
|---|---|---|
| App shell | `AppShell`, `Burger`, `NavLink` | `appShell.*`, `nav.*` |
| Button | `Button`, `ActionIcon` | `button.*` |
| Text input | `TextInput` | `input.*` |
| Password input | `PasswordInput` | `input.*` |
| Select | `Select` | `input.*` |
| Textarea | `Textarea` | `input.*` |
| Form field | layout wrapper | `field.*` |
| Search input | `TextInput` + icon | `input.*`, `icon.*` |
| Filter bar | `Group`, `Select`, `Button` | `space.*`, `input.*` |
| Data table | `Table`, `ScrollArea` | `table.*` |
| Pagination | `Pagination` | `pagination.*` |
| Status badge | `Badge` | `color.status.*`, `badge.*` |
| Role/account badge | `Badge` | `color.primary.*`, `color.neutral.*` |
| Card | `Paper`, `Card` | `card.*` |
| Stat card | `Paper`, `ThemeIcon` | `statCard.*` |
| Modal and confirm | `Modal` | `modal.*` |
| Notification and toast | `@mantine/notifications` | `toast.*`, `color.status.*` |
| Empty state | custom layout | `emptyState.*` |
| Loading and skeleton | `Skeleton`, `Loader`, `Progress` | `motion.*` |
| Image upload | `FileInput` (or `Dropzone` if added) | `dropzone.*` |
| Map marker and popup | `react-leaflet` | `color.status.*`, `map.*` |
| Language switch | `SegmentedControl` / `Menu` | `color.action.*` |
| Theme toggle | `ActionIcon` / `Menu` | `color.action.*` |
| User menu | `Menu`, `Avatar` | `color.bg.*`, `shadow.2` |
| Dashboard breakdown | `SimpleGrid`, `Paper`, `Progress`, `Table` | `statCard.*`, `color.status.*` |
| Tooltip | `Tooltip` | `color.bg.*`, `shadow.2` |

## Dark mode

- Mantine `defaultColorScheme` follows the operating system; the user can override to light or dark.
- The override is stored in local storage, not in the database ([DS-021](README.md#ds-021)).
- Semantic CSS custom properties switch under `[data-mantine-color-scheme="dark"]`.
- Shadow and status tokens are scheme-aware; do not reuse light values in dark surfaces.

## RTL

- Set `dir` on the root element and wrap the app in Mantine `DirectionProvider`.
- Use logical properties and Tailwind logical utilities as defined in `rtl-and-i18n.md`.
- Mirror only directional icons; keep the map, logos, and numbers fixed.

## Fonts

- `@fontsource/tajawal` weights 400, 500, and 700 are installed today.
- Add `@fontsource/roboto` weights 400, 500, and 700 for English and for the mono stack add `@fontsource/roboto-mono` if a separate mono weight is desired.
- Import font CSS in the web app entry point and switch families with a `html[lang]` rule.

## Migration from the current implementation

The current `packages/design-system` package still carries the legacy "Meridian" theme (teal, signal-blue, and amber palette, `--geo-*` variables). This design system supersedes that palette and those variables.

- The legacy package README references a deleted `TDR-022-design-tokens-integration.md`; [TDR-022](../tdrs/TDR-022-object-storage-images.md) now covers object storage. The stale link must be removed when the package is migrated.
- Migration happens in a later Build task. No code is changed during the design-system step.
- The migration must preserve the package public entry point while replacing the token values and component defaults with the ones in this design system.
- The old `--geo-*` variables are retired in favor of the semantic token names defined in `tokens.md`.

## Testing hooks

- Component and token tests use Vitest and React Testing Library ([TDR-024](../tdrs/TDR-024-frontend-testing.md)).
- End-to-end flows use Playwright, including Arabic RTL and dark mode.
- Accessibility checks use axe in both test layers (see `accessibility.md`).

## Governance

- Add or change a value in `tokens.md` first, then mirror it in `tokens.ts`.
- Never introduce a value that is not in `tokens.md`.
- Public API, token names, and component defaults change only through a new design decision or a Refactor task.

## Do and don't

- **Do** use semantic tokens at call sites.
- **Do** keep Mantine defaults aligned with `components.md`.
- **Do** add a token to the package only after it exists in `tokens.md`.
- **Don't** use raw hex, pixel, or duration values in application code.
- **Don't** use physical left/right utilities.
- **Don't** store the theme choice in the database.
