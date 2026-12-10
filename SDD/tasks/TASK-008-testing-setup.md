# TASK-008: Add Vitest and Playwright runners with UI modes wired into Turbo

- **Status:** Ready
- **Date:** 2026-12-10
- **Feature:** [FEAT-001](../features/FEAT-001-organizations-and-registration.md)
- **Kind:** Build
- **Depends on:** [TASK-006](TASK-006-api-bootstrap.md), [TASK-007](TASK-007-web-bootstrap.md)
- **Blocked by:** None
- **Sources:** [TDR-007](../tdrs/TDR-007-frontend-testing.md), [TDR-014](../tdrs/TDR-014-backend-testing.md), [ARCH-016](../ARCHITECTURE.md#arch-016)
- **Touches:** `apps/web/vitest.config.ts`, `apps/web/playwright.config.ts`, `apps/web/e2e/`, `apps/api/test/`, `package.json`, `turbo.json`
- **Thread:** None
- **Issue:** [#20](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/20)

## What
Create the automated test runners (Vitest for unit/component, Playwright for end-to-end) with UI modes exposed as root scripts.

**Out of scope:** writing the product tests themselves ([TASK-011](TASK-011-registration-endpoint.md), [TASK-012](TASK-012-registration-page.md)).

## Why
[TDR-007](../tdrs/TDR-007-frontend-testing.md) and [TDR-014](../tdrs/TDR-014-backend-testing.md) fix the test tools, and [ARCH-016](../ARCHITECTURE.md#arch-016) fixes the colocated test layout. The user explicitly requires `test:ui` (Vitest UI) and `test:e2e:ui` (Playwright UI), so they must exist before feature tests are written.

## How
1. Configure Vitest + React Testing Library (jsdom) for `apps/web` with colocated `*.test.ts(x)` support ([ARCH-016](../ARCHITECTURE.md#arch-016)).
2. Configure the API test runner per [TDR-014](../tdrs/TDR-014-backend-testing.md) with `*.e2e.test.ts` under `apps/api/test/`.
3. Add `playwright.config.ts` with `testDir: e2e` and a `baseURL` pointed at the dev server.
4. Add root scripts `test`, `test:ui`, `test:e2e`, `test:e2e:ui` and matching Turbo tasks with correct `dependsOn`.
5. Add one smoke test per runner and run each command once to confirm it starts.

## Acceptance criteria
- **Given** the workspace, **When** `npm run test` runs, **Then** the Vitest suites execute and report results.
- **Given** the workspace, **When** `npm run test:ui` runs, **Then** the Vitest UI starts.
- **Given** the web app is running, **When** `npm run test:e2e:ui` runs, **Then** the Playwright UI opens against the configured base URL.

## Blockers
- None.

## Open questions
- None.

## Planning decisions
Fully determined by the Approved specs listed in Sources; no options were offered.

## Spec changes
None.
