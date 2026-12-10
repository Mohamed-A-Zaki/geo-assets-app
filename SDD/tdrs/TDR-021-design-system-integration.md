# TDR-021: Integrate Mantine and Tailwind with tailwind-preset-mantine as the whole design system

- **Status:** Approved
- **Date:** 2026-12-10
- **Related:** [TDR-003](TDR-003-ui-and-styling.md) (superseded), [TDR-002](TDR-002-frontend-framework-and-build.md)

## Context
[TDR-003](TDR-003-ui-and-styling.md) (superseded) fixed Mantine v9 + Tailwind CSS v4 through `tailwind-preset-mantine`, but the previous design-system step added a custom `--geo-*` token layer, token-generation scripts, and wrapper components on top. The user wants the design system to be as simple as the approved stack itself: Mantine + Tailwind + `tailwind-preset-mantine`, using the package's documented setup, with a modern-minimalistic blue look, Tajawal via Fontsource, and no custom component wrappers.

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Use Mantine v9 as the only component source and Tailwind CSS v4 as the layout/styling utility layer, integrated with `tailwind-preset-mantine` v4 exactly as its documentation describes. The Mantine theme (`createTheme`) is the single source for color, typography, spacing, radius, shadows, and breakpoints. The app imports the preset's recommended all-in-one stylesheet (`@import 'tailwind-preset-mantine'`) once; `MantineProvider` applies the custom theme at runtime. The `tailwind-preset-mantine/vite` generated stylesheet is used only if the theme adds custom keys (custom colors, spacing, or breakpoints) that the preset's default stylesheet does not cover. Do not add a custom `--geo-*` token layer, token-generation scripts, or wrapper components. Components come directly from `@mantine/core`. The default theme is extended only where the product needs it (blue primary, Tajawal `fontFamily`, `defaultRadius: 'md'`). Tajawal is self-hosted through `@fontsource/tajawal` following the Fontsource usage documentation.

## Options considered
### Option A: Mantine theme + tailwind-preset-mantine as the whole system (chosen)
- Pros: one documented integration; Mantine stays the single value source; less code to maintain; no duplicate token layer.
- Cons: values are expressed through Mantine's theme keys rather than a bespoke token naming scheme.
### Option B: Keep the custom `--geo-*` token pipeline and wrapper components
- Pros: bespoke token names and pre-styled component wrappers.
- Cons: a second value source to keep in sync, generation scripts, and more code than the product needs. Why not: the user asked to remove it and use the documented preset setup.
### Option C: Mantine only, without Tailwind
- Pros: one styling system.
- Cons: loses the approved Tailwind layout utilities. Why not: [TDR-003](TDR-003-ui-and-styling.md) (superseded) and the user keep Tailwind.

## Consequences
- Positive: the design system becomes a thin Mantine theme plus the preset's all-in-one stylesheet; components are used directly from Mantine; Tailwind utilities and Mantine share the same theme values.
- Negative / trade-offs we accept: customization goes through the Mantine theme and Tailwind utilities; there is no separate design-token vocabulary.
- Follow-ups: the design-system task owns the thin theme, the preset wiring, the Fontsource loading, and the removal of the old token pipeline and wrappers ([TASK-003](../tasks/TASK-003-design-system-foundation.md)).

## Verification
The web app builds with the preset's all-in-one stylesheet import; Mantine components and Tailwind utilities render from the same runtime theme; Tajawal 400/500/700 load from the app bundle with no Google Fonts request; no `--geo-*` variables or wrapper components remain.

## Revisit when
The product adds custom theme keys (custom colors, spacing, or breakpoints) that require the preset's generated stylesheet, needs a design-token vocabulary the Mantine theme cannot express, or a Mantine major upgrade changes the preset's integration API.
