# Framework mapping

How Meridian tokens map onto **Mantine v9** and **Tailwind CSS v4** (via `tailwind-preset-mantine` v4), both approved in [TDR-003](../tdrs/TDR-003-ui-and-styling.md). This document defines the mapping; no CSS, JSON, or TypeScript is written by the design-system step (implementation is a later task).

## Sources of truth

- Values: [tokens.md](tokens.md).
- UI/styling stack: [TDR-003](../tdrs/TDR-003-ui-and-styling.md).
- Target code layout: the project specification's `packages/design-system/` tree (token JSON -> CSS + Mantine theme); code is produced in a later Build task, not here.

## Mantine v9 theme

Use `createTheme` and pass it to `MantineProvider`.

| Meridian family | Mantine theme key | Mapping |
|---|---|---|
| Color scales | `colors` | `teal`, `blue`, `amber`, `success`, `warning`, `danger`, `gray` tuples built from the 50…900 steps (10 values, index 0-9) |
| Primary action | `primaryColor: 'teal'`, `primaryShade: { light: 6, dark: 6 }` | Step 600 is Deep Teal; same filled color in both schemes |
| Fixed neutrals | `white`, `black` | `color.neutral.surface`, `color.neutral.ink` |
| Fonts | `fontFamily`, `fontFamilyMonospace`, `headings` | `font.family.ui`, `font.family.mono`, heading sizes/weights |
| Type sizes | `fontSizes` | `font.size.*` converted to rem |
| Spacing | `spacing` | `space.*` (xs/sm/md/lg/xl + custom keys) |
| Radius | `radius`, `defaultRadius` | `radius.sm/md/lg/xl`; default `radius.md` |
| Shadows | `shadows` | `shadow.0..3` (dark variants via scheme-aware values) |
| Breakpoints | `breakpoints` | `breakpoint.xs..xl` |
| Component defaults | `components` | `Button`, `ActionIcon`, `TextInput`, `PasswordInput`, `Select`, `Checkbox`, `Switch`, `Table`, `Card`, `Badge`, `Modal`, `Tabs`, `Anchor`, `Alert`, `AppShell`, `NavLink`, `Pagination` use `*.extend({ defaultProps, styles })` with component tokens |
| Extra values | `other` | z-index layers, density, target sizes, semantic maps |
| Scheme | `defaultColorScheme: 'light'` | Light default; dark tokens ready; no user toggle in the MVP |

**Semantic tokens as CSS variables:** use Mantine's `cssVariablesResolver` to emit `--geo-*` variables for the semantic and component tokens, once for light and once for dark (`[data-mantine-color-scheme="dark"]`). Mantine’s own `--mantine-*` variables stay the runtime source for its components; `--geo-*` exposes Meridian semantics to custom CSS and Tailwind.

**Shade mapping:** the 10-value tuple is `[50,100,200,300,400,500,600,700,800,900]`. `primaryShade` is index `6` (step 600) for both schemes. This keeps the fixed Deep Teal step (`color.signature.deep-teal`) as the filled primary color in light and dark.

## Tailwind CSS v4

- Use the `tailwind-preset-mantine` v4 **Vite integration** (`vite` plugin with `input` pointing at the Mantine theme source) to generate the merged stylesheet from `createTheme`; the preset v4 requires a runtime on Node `>=22.15.0` (verify at setup).
- Import the generated stylesheet once, then Meridian `@theme` aliases. Do not import `@mantine/core/styles.layer.css` again (the preset includes it).
- Add a `@theme` block that binds Tailwind tokens to Meridian CSS variables, e.g. `--color-canvas: var(--geo-background-canvas)`, `--color-text-primary: var(--geo-text-primary)`, `--spacing-4: var(--geo-space-4)`, `--radius-md: var(--geo-radius-md)`, `--shadow-1: var(--geo-shadow-1)`, `--font-ui: var(--geo-font-family-ui)`.
- Tailwind’s generated palette aliases (`--color-teal-600` etc.) come from the preset and the Mantine theme; do not redefine the same palette in Tailwind by hand.
- Configuration is CSS-first (`@theme`); a `tailwind.config.ts` is only an optional compatibility shim, never the source of values.
- Mantine owns component behavior; Tailwind owns layout/flex/grid/spacing/responsive utilities and custom styling.

## Import order

1. Tailwind base/theme layers as set up by the preset.
2. Mantine core styles (included by `tailwind-preset-mantine`; do not duplicate).
3. The generated `mantine-theme.css` from the preset v4 Vite integration.
4. Meridian `@theme` aliases (`tailwind.theme.css`).
5. Additional Mantine package styles (`@mantine/notifications/styles.layer.css`, etc.) after the layer declaration.

## What cannot be expressed

- Leaflet markers/tiles are not Mantine components: style `divIcon` and map controls with `--geo-*` variables + the component tokens (`asset-marker.*`, `map-control.*`).
- Mantine’s variant resolver expects a 10-shade color tuple; Meridian’s generated 50…900 scale maps 1:1, but extra steps (e.g. neutral `350`, `450`) are not usable through `color` prop variants — use CSS/`styles` for those.
- Some Mantine internals set their own variables; override through `components.*` (`styles`/`defaultProps`) or the documented Styles API, not global CSS overrides.
- Dark basemap tiles are not specified; map tokens are scheme-independent and dark mode is not exposed in the MVP.

## Override strategy

1. Theme key (color, spacing, radius, shadow) — preferred.
2. `theme.components.<Component>.extend({ defaultProps, styles })` — for component behavior.
3. `className` with Meridian Tailwind utilities — last resort for layout only.
4. Never hard-code a raw value; if a token is missing, add a DS decision.

## Version notes

- Mantine v9: `createTheme`, 10 shades per color, `primaryShade` 0-9 or `{light, dark}`, `components` with `Component.extend`, `cssVariablesResolver`.
- `tailwind-preset-mantine` v4: build-time theme generation, Vite/PostCSS plugin, `standalone` output for pages without `MantineProvider`; Node `>=22.15.0`.
- Verify exact package versions at implementation; report any API drift as a new DS/TDR decision rather than silently diverging.
