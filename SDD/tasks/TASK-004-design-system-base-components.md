# TASK-004: Design-system base-component wrappers (cancelled)

- **Status:** Cancelled
- **Date:** 2026-12-10
- **Feature:** [FEAT-001](../features/FEAT-001-organizations-and-registration.md)
- **Kind:** Build
- **Depends on:** [TASK-003](TASK-003-design-system-foundation.md)
- **Blocked by:** None
- **Sources:** [TDR-021](../tdrs/TDR-021-design-system-integration.md), [ARCH-022](../ARCHITECTURE.md#arch-022), [DS-043](../design-system/README.md#ds-043)
- **Touches:** `packages/design-system/src/components/`
- **Thread:** None
- **Issue:** [#16](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/16)

## What
Cancelled. Mantine already provides `TextInput`, `PasswordInput`, `Button`, `Card`, and `Alert` with accessible behavior, so the approved design system ships **no wrapper components** ([DS-043](../design-system/README.md#ds-043)). Screens use `@mantine/core` directly.

**Superseded by the design-system rework:** [TASK-003](TASK-003-design-system-foundation.md) removes the old `packages/design-system/src/components/` wrappers and migrates the registration page to `@mantine/core`.

## Why
[TDR-021](../tdrs/TDR-021-design-system-integration.md) supersedes the previous styling decision and [DS-043](../design-system/README.md#ds-043) records the user's choice to rely on Mantine's components instead of custom wrappers. [ARCH-022](../ARCHITECTURE.md#arch-022) places only the theme and stylesheet in `packages/design-system`.

## How
Not applicable; the task is cancelled. No wrapper components will be built. [TASK-003](TASK-003-design-system-foundation.md) removes the previously created wrappers and updates consumers to import from `@mantine/core` directly.

## Acceptance criteria
Not applicable; a cancelled task has no acceptance criteria. The replacement work is verified by [TASK-003](TASK-003-design-system-foundation.md).

## Blockers
- None.

## Open questions
- None.

## Planning decisions
No options were offered. The task is cancelled because [DS-043](../design-system/README.md#ds-043) uses Mantine components directly.

## Spec changes
None. [TDR-021](../tdrs/TDR-021-design-system-integration.md) and [DS-043](../design-system/README.md#ds-043) already define the no-wrapper design system; this task records the cancellation.

## Cancellation record
- **Cancelled:** 2026-12-10
- **Reason:** No wrapper layer is needed; Mantine components are used directly.
- **Handled by:** [TASK-003](TASK-003-design-system-foundation.md) (removes the wrappers, updates consumers, and loads Tajawal).
- **History:** The earlier implementation (wrappers around `TextInput`, `PasswordInput`, `Button`, `Card`, `Alert`) is kept only in git history and must not be restored.
