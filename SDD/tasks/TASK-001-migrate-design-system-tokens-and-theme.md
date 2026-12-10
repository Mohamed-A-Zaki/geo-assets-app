# TASK-001: Migrate the design system to the approved tokens and Mantine theme

- **Status:** Ready
- **Date:** 2026-12-10
- **Feature:** None (project-wide)
- **Kind:** Build
- **Depends on:** None
- **Blocked by:** None
- **Sources:** [TDR-005](../tdrs/TDR-005-mantine-tailwind-ui.md), [DS-001](../design-system/README.md#ds-001), [DS-002](../design-system/README.md#ds-002), [DS-003](../design-system/README.md#ds-003), [DS-004](../design-system/README.md#ds-004), [DS-005](../design-system/README.md#ds-005), [DS-006](../design-system/README.md#ds-006), [DS-007](../design-system/README.md#ds-007), [DS-008](../design-system/README.md#ds-008), [DS-009](../design-system/README.md#ds-009), [DS-010](../design-system/README.md#ds-010), [DS-011](../design-system/README.md#ds-011), [DS-012](../design-system/README.md#ds-012), [DS-013](../design-system/README.md#ds-013), [DS-014](../design-system/README.md#ds-014), [DS-015](../design-system/README.md#ds-015), [DS-016](../design-system/README.md#ds-016), [DS-017](../design-system/README.md#ds-017), [DS-018](../design-system/README.md#ds-018), [DS-019](../design-system/README.md#ds-019), [DS-020](../design-system/README.md#ds-020), [DS-021](../design-system/README.md#ds-021), [DS-022](../design-system/README.md#ds-022), [DS-023](../design-system/README.md#ds-023), [DS-024](../design-system/README.md#ds-024), [ARCH-023](../ARCHITECTURE.md#arch-023), [ARCH-024](../ARCHITECTURE.md#arch-024), [ARCH-025](../ARCHITECTURE.md#arch-025)
- **Touches:** packages/design-system/src/tokens.ts, packages/design-system/src/theme.ts, packages/design-system/src/css-variables-resolver.ts, packages/design-system/src/theme.css, packages/design-system/README.md, apps/web/src/test/smoke.test.tsx
- **Thread:** None
- **Issue:** [#40](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/40)

## What
Replace the legacy Meridian design values with the approved GeoAssets token set, Mantine theme, and component defaults.

**Out of scope:** Feature screens, custom wrapper components (Mantine is used directly per [TASK-010](TASK-010-rebuild-app-shell-with-foreground-controls.md)), and authentication or session code; those belong to [TASK-010](TASK-010-rebuild-app-shell-with-foreground-controls.md) and [FEAT-001](../features/FEAT-001-authentication-and-roles.md).

## Why
The design-system package still exposes the retired Meridian palette, so every screen would inherit the wrong colors, type, spacing, and component defaults. [TDR-005](../tdrs/TDR-005-mantine-tailwind-ui.md) chose Mantine v9 plus Tailwind CSS 4, and [DS-001](../design-system/README.md#ds-001) to [DS-024](../design-system/README.md#ds-024) define the replacement values. [ARCH-023](../ARCHITECTURE.md#arch-023) and [ARCH-024](../ARCHITECTURE.md#arch-024) place tokens and reusable UI in this package, and [ARCH-025](../ARCHITECTURE.md#arch-025) keeps raw values out of application code.

## How
1. Rewrite `packages/design-system/src/tokens.ts` to mirror `SDD/design-system/tokens.md`: primary, secondary, and neutral scales 50-950; success, warning, danger, and info scales 50-950; 10-step Mantine tuples from steps 50-900; font families, sizes, weights, and line heights; the 4px spacing scale; radius; border widths; shadows 0-4; motion; z-index; breakpoints; layout, control, icon, and component tokens. Keep the 950 values available as CSS variables but not inside the Mantine tuples.
2. Define the semantic light and dark tokens exactly as `tokens.md`: `color.bg.*`, `color.text.*`, `color.border.*`, `color.action.*`, `color.disabled.*`, `color.selection.*`, and `color.status.*`; expose them as `--geo-*` variables through `cssVariablesResolver`.
3. Rebuild `packages/design-system/src/theme.ts` with `primaryColor: 'primary'`, `primaryShade: { light: 8, dark: 6 }`, the seven color tuples, the approved font stacks, font sizes, line heights, weights, headings, spacing, radius, shadows, breakpoints, and z-index. Add `components` defaults for Button, ActionIcon, TextInput, PasswordInput, Select, Textarea, Table, Pagination, Badge, Paper/Card, Modal, Tooltip, NavLink, and AppShell using the component tokens from `tokens.md` (for example Button height 32px and radius 4px, input height 32px, table row height 32px, modal width 560px, and badge radius full).
4. Remove the Meridian anchors (`deepTeal`, `signalBlue`, `amber`, `map`, `chart`) and the old `--geo-color-brand-*` variables. Keep the package public exports (`tokens`, `theme`, `cssVariablesResolver`) stable until [TASK-010](TASK-010-rebuild-app-shell-with-foreground-controls.md) consumes them.
5. Regenerate `packages/design-system/src/theme.css` with `npx tailwind-preset-mantine packages/design-system/src/theme.ts`; do not hand-edit it.
6. Update `packages/design-system/README.md`: remove the stale `TDR-022-design-tokens-integration.md` link, describe the package as the token and theme layer used with Mantine components directly, and list the new token groups.
7. Update `apps/web/src/test/smoke.test.tsx` to assert the new semantic variables (for example `--geo-color-action-primary-bg` is `#1E40AF` in light and `#2563EB` in dark) and the new primary scale instead of the Meridian values.
8. Run `npm run typecheck`, `npm test -w @geo/web`, and `npm run lint` from the project root.

## Acceptance criteria
- **Given** the migrated package, **When** the Mantine theme is read, **Then** `primaryColor` is `primary`, the light primary shade is step 800, the dark primary shade is step 600, and `colors.primary` contains steps 50-900 with 950 available only as a CSS variable.
- **Given** a default Mantine Button, TextInput, Table, and Modal, **When** rendered with the theme, **Then** the button height is 32px with a 4px radius, inputs are 32px high, table rows are 32px high, and the default modal width is 560px.
- **Given** the light and dark schemes, **When** the CSS variables are resolved, **Then** the action primary background is `#1E40AF` in light and `#2563EB` in dark, and no `--geo-color-brand-deep-teal` variable remains.
- **Given** the package README, **When** it is read, **Then** the stale `TDR-022-design-tokens-integration.md` link is gone and the package is described as the token and theme layer for direct Mantine use.
- **Given** the existing web smoke test, **When** `npm test -w @geo/web` runs, **Then** it passes with the new token assertions and no Meridian assertions remain.

## Blockers
- None.

## Open questions
- None.

## Planning decisions
**Q1:** How should the design-system components be implemented?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Core primitives only | ✅ | |
| B | All 25 components now | | |
| C | Tokens and shell only | | |
| — | Your answer: use Mantine components directly, styled by the design system Mantine theme and Tailwind classes | | ✅ |
| D | Not decided yet | | |

**Outcome:** Approved: custom answer chosen. Mantine components are used directly; this package supplies tokens, theme, CSS variables, and component defaults. Custom wrappers are added only when Mantine cannot express the required behavior or two or more features need the same component ([ARCH-039](../ARCHITECTURE.md#arch-039)).

**Assumed default (confirmed in the confirmation summary):** Component tokens from `tokens.md` become Mantine `components` defaults; the primary action background follows the semantic `color.action.primary.bg` values.

## Spec changes
None.
