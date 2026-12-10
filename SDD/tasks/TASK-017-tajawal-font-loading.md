# TASK-017: Load Tajawal in the web app (merged into TASK-003)

- **Status:** Superseded by [TASK-003](TASK-003-design-system-foundation.md)
- **Date:** 2026-12-10
- **Feature:** [FEAT-001](../features/FEAT-001-organizations-and-registration.md)
- **Kind:** Fix
- **Depends on:** [TASK-007](TASK-007-web-bootstrap.md), [TASK-008](TASK-008-testing-setup.md)
- **Blocked by:** None
- **Sources:** [TDR-021](../tdrs/TDR-021-design-system-integration.md), [DS-011](../design-system/README.md#ds-011), [DS-044](../design-system/README.md#ds-044), [typography.md](../design-system/typography.md)
- **Touches:** `apps/web/package.json`, `package-lock.json`, `apps/web/src/main.tsx`, `apps/web/e2e/tajawal-font.spec.ts`
- **Thread:** None
- **Issue:** [#31](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/31)

## What
Historical only. This task loaded Tajawal 400/500/700 via `@fontsource/tajawal`. It is **merged into [TASK-003](TASK-003-design-system-foundation.md)**, which owns the font dependency, imports, preload links, and the regression test as part of the design-system rework ([DS-044](../design-system/README.md#ds-044)).

## Why
Keeping font loading inside the design-system task avoids a separate task for one concern and keeps the theme, stylesheet, and typography together ([DS-044](../design-system/README.md#ds-044)). The approved typeface is unchanged ([DS-011](../design-system/README.md#ds-011)).

## How
Not an active task. The remaining work is performed by [TASK-003](TASK-003-design-system-foundation.md) steps 5 and 9; the font regression test (`apps/web/e2e/tajawal-font.spec.ts`) stays in the repo and is owned by [TASK-003](TASK-003-design-system-foundation.md).

## Acceptance criteria
Not applicable; a superseded task has no acceptance criteria. The font criteria are part of [TASK-003](TASK-003-design-system-foundation.md).

## Blockers
- None.

## Open questions
- None.

## Planning decisions
No options were offered. The user asked to merge font loading into the design-system task instead of keeping a separate task.

## Spec changes
- [DS-044](../design-system/README.md#ds-044) records that font loading is part of the design-system task.
- This task is superseded by [TASK-003](TASK-003-design-system-foundation.md).

## Supersession record
- **Superseded:** 2026-12-10
- **Replaced by:** [TASK-003](TASK-003-design-system-foundation.md)
- **Reason:** One design-system task owns the theme, stylesheet, and Tajawal loading.
- **Kept:** the font regression test and the Fontsource dependency, which [TASK-003](TASK-003-design-system-foundation.md) verifies.
