# TDR-003: Use Mantine v9 with Tailwind CSS v4 for UI and styling

- **Status:** Superseded by [TDR-021](TDR-021-design-system-integration.md)
- **Date:** 2026-12-10
- **Related:** [TDR-002](TDR-002-frontend-framework-and-build.md), [PRD-001](../prds/PRD-001-user-roles-and-access-scope.md), [PRD-002](../prds/PRD-002-tenant-data-isolation.md)

## Context
The UI is Arabic-first and RTL, dense with tables, forms, and an interactive map, and must follow the Meridian design system. The spec fixes Mantine v9 as the component source and Tailwind CSS v4 as the utility-styling layer, integrated through `tailwind-preset-mantine` v4. This decision records the component and styling stack.

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Use Mantine v9 as the primary component library (all `@mantine/*` packages on 9.x) and Tailwind CSS v4 as the utility layer, integrated with `tailwind-preset-mantine` v4 and the `@tailwindcss/vite` plugin. Tailwind v4 is configured CSS-first with `@theme` and bound to Meridian `--geo-*` tokens. Mantine owns component behavior and interactions; Tailwind owns layout, flex/grid, spacing, responsive and custom styling. Do not duplicate the same value in Mantine and Tailwind themes; both read the same design tokens.

## Options considered
### Option A: Mantine v9 + Tailwind v4 via tailwind-preset-mantine (chosen)
- Pros: batteries-included accessible components plus fast layout utilities, unified through Meridian tokens; matches the spec.
- Cons: two styling systems to keep aligned; import-order and theming discipline required.
### Option B: Mantine only (Mantine styles, no Tailwind)
- Pros: one styling system, fewer moving parts.
- Cons: slower custom layout work. Why not: the spec fixes Tailwind for layout and utilities.
### Option C: Tailwind + a headless UI library
- Pros: full control of markup and styles.
- Cons: far more component work for forms, tables, modals. Why not: the spec fixes Mantine as the component source.

## Consequences
- Positive: accessible components out of the box, consistent tokens, fast layout.
- Negative / trade-offs we accept: must manage CSS import order and avoid duplicate token values.
- Follow-ups: design-system token bridge and Mantine theme in `packages/design-system`.

## Verification
A page renders Mantine components styled with Tailwind utilities; RTL layout is correct; the same token value drives both Mantine and Tailwind output.

## Revisit when
Mantine and Tailwind token sync becomes error-prone, or a Mantine major upgrade breaks the preset.
