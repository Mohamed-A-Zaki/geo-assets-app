# TASK-004: Provide the base form and feedback components for registration screens

- **Status:** Ready
- **Date:** 2026-12-10
- **Feature:** [FEAT-001](../features/FEAT-001-organizations-and-registration.md)
- **Kind:** Build
- **Depends on:** [TASK-003](TASK-003-design-system-foundation.md)
- **Blocked by:** None
- **Sources:** [TDR-003](../tdrs/TDR-003-ui-and-styling.md), [ARCH-014](../ARCHITECTURE.md#arch-014), [DS-029](../design-system/README.md#ds-029), [DS-030](../design-system/README.md#ds-030), [DS-031](../design-system/README.md#ds-031), [DS-032](../design-system/README.md#ds-032), [DS-033](../design-system/README.md#ds-033), [DS-034](../design-system/README.md#ds-034), design-system/components
- **Touches:** `packages/design-system/src/components/`, `packages/design-system/src/index.ts`
- **Thread:** None
- **Issue:** [#16](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/16)

## What
Wrap the Mantine controls the registration screen needs into token-driven, typed design-system components.

**Out of scope:** the registration page composition ([TASK-012](TASK-012-registration-page.md)); the rest of the component library, which later features will add.

## Why
[ARCH-014](../ARCHITECTURE.md#arch-014) puts reusable base components in `packages/design-system` and composed feature components in the feature folder, so the registration page must build on these primitives. [TDR-003](../tdrs/TDR-003-ui-and-styling.md) fixes Mantine as the base.

## How
1. Create `packages/design-system/src/components/` wrappers for `Input`, `PasswordInput`, `Button`, `Card`, and `Alert`, each wrapping the Mantine component and forwarding refs and props.
2. Style them only through theme tokens (no hard-coded colors) and keep them presentational with no data fetching.
3. Export all components and their prop types from `packages/design-system/src/index.ts`.
4. Add accessible defaults (labels via callers, `aria-invalid` on error, disabled behavior) and confirm RTL rendering.

## Acceptance criteria
- **Given** a form imports `Input` and `Button`, **When** it renders with labels, **Then** each control exposes an accessible name and role.
- **Given** `Input` receives an error message, **When** it renders, **Then** it shows the error text and error styling from the tokens.
- **Given** a `Button` is disabled, **When** the user clicks it, **Then** its click handler does not fire.

## Blockers
- None.

## Open questions
- None.

## Planning decisions
Fully determined by the Approved specs listed in Sources; no options were offered.

## Spec changes
None.
