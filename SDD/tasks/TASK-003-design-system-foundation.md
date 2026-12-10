# TASK-003: Establish the design-system tokens, Mantine theme, and Tailwind bridge

- **Status:** Ready
- **Date:** 2026-12-10
- **Feature:** [FEAT-001](../features/FEAT-001-organizations-and-registration.md)
- **Kind:** Build
- **Depends on:** [TASK-001](TASK-001-monorepo-scaffold.md)
- **Blocked by:** None
- **Sources:** [TDR-003](../tdrs/TDR-003-ui-and-styling.md), [ARCH-014](../ARCHITECTURE.md#arch-014), [DS-001](../design-system/README.md#ds-001), [DS-002](../design-system/README.md#ds-002), [DS-003](../design-system/README.md#ds-003), [DS-004](../design-system/README.md#ds-004), [DS-005](../design-system/README.md#ds-005), [DS-006](../design-system/README.md#ds-006), [DS-007](../design-system/README.md#ds-007), [DS-008](../design-system/README.md#ds-008), [DS-009](../design-system/README.md#ds-009), [DS-010](../design-system/README.md#ds-010), [DS-011](../design-system/README.md#ds-011), [DS-012](../design-system/README.md#ds-012), [DS-013](../design-system/README.md#ds-013), [DS-014](../design-system/README.md#ds-014), [DS-015](../design-system/README.md#ds-015), [DS-016](../design-system/README.md#ds-016), [DS-017](../design-system/README.md#ds-017), [DS-018](../design-system/README.md#ds-018), [DS-019](../design-system/README.md#ds-019), [DS-020](../design-system/README.md#ds-020), [DS-021](../design-system/README.md#ds-021), [DS-022](../design-system/README.md#ds-022), [DS-023](../design-system/README.md#ds-023), [DS-024](../design-system/README.md#ds-024), [DS-025](../design-system/README.md#ds-025), [DS-026](../design-system/README.md#ds-026), [DS-027](../design-system/README.md#ds-027), [DS-028](../design-system/README.md#ds-028), [DS-036](../design-system/README.md#ds-036), [DS-037](../design-system/README.md#ds-037), [DS-038](../design-system/README.md#ds-038), [DS-039](../design-system/README.md#ds-039), design-system/tokens
- **Touches:** `packages/design-system/tokens/`, `packages/design-system/src/theme.ts`, `packages/design-system/src/global.css`, `packages/design-system/src/index.ts`, `packages/design-system/package.json`
- **Thread:** None
- **Issue:** [#15](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/15)

## What
Create the single token source plus the Mantine theme and Tailwind v4 `@theme` bridge that every screen will consume.

**Out of scope:** base components ([TASK-004](TASK-004-design-system-base-components.md)); page layouts ([TASK-012](TASK-012-registration-page.md)).

## Why
[TDR-003](../tdrs/TDR-003-ui-and-styling.md) fixes Mantine v9 plus Tailwind v4 via `tailwind-preset-mantine`, and [ARCH-014](../ARCHITECTURE.md#arch-014) keeps tokens and theming in `packages/design-system`. [DS-028](../design-system/README.md) (token tiers, `--geo-` prefix) and [DS-036](../design-system/README.md)/[DS-037](../design-system/README.md) require one generated source instead of hand-copied values.

## How
1. Add `packages/design-system/package.json` (name `@geo/design-system`, ESM) and a token-generation script, following the three-tier token model and `--geo-` naming from [DS-028](../design-system/README.md#ds-028).
2. Create `packages/design-system/tokens/*.json` as the only token source of truth (colors, spacing, radius, typography, shadows).
3. Generate CSS custom properties and feed them into `src/theme.ts` (`createTheme` from Mantine) so Mantine and Tailwind read the same values.
4. Create `src/global.css` with `@import "tailwindcss";` and an `@theme` block mapping the generated tokens; wire `tailwind-preset-mantine`.
5. Export the theme, global styles, and tokens from `src/index.ts`; document usage in the package README.
6. Run the generator and confirm the Mantine theme and Tailwind tokens match the JSON.

## Acceptance criteria
- **Given** the app imports `@geo/design-system`, **When** it builds, **Then** Mantine components and Tailwind utility classes render using the token colors.
- **Given** one token value changes in JSON, **When** the generator reruns, **Then** both the CSS variable and the Mantine theme value change with no other edit.
- **Given** the app renders in RTL, **When** styled components display, **Then** logical spacing and alignment apply without a broken layout.

## Blockers
- None.

## Open questions
- None.

## Planning decisions
Fully determined by the Approved specs listed in Sources; no options were offered.

## Spec changes
None.
