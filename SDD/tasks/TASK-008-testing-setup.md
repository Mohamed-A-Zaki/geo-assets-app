# TASK-008: Add Vitest and Playwright runners with UI modes and coverage wired into Turbo

- **Status:** Done
- **Date:** 2026-12-10
- **Feature:** [FEAT-001](../features/FEAT-001-organizations-and-registration.md)
- **Kind:** Build
- **Depends on:** [TASK-006](TASK-006-api-bootstrap.md), [TASK-007](TASK-007-web-bootstrap.md)
- **Blocked by:** None
- **Sources:** [TDR-007](../tdrs/TDR-007-frontend-testing.md), [TDR-014](../tdrs/TDR-014-backend-testing.md), [TDR-001](../tdrs/TDR-001-monorepo-and-tooling.md), [ARCH-016](../ARCHITECTURE.md#arch-016)
- **Touches:** `apps/web/vitest.config.ts`, `apps/web/playwright.config.ts`, `apps/web/e2e/`, `apps/api/test/`, `package.json`, `turbo.json`
- **Thread:** None
- **Issue:** [#20](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/20)

## What
Create the automated test runners (Vitest for unit/component, Playwright for end-to-end) with UI modes and coverage exposed as root scripts.

**Out of scope:** writing the product tests themselves ([TASK-011](TASK-011-registration-endpoint.md), [TASK-012](TASK-012-registration-page.md)).

## Why
[TDR-007](../tdrs/TDR-007-frontend-testing.md) and [TDR-014](../tdrs/TDR-014-backend-testing.md) fix the test tools, [TDR-001](../tdrs/TDR-001-monorepo-and-tooling.md) requires a root `test:coverage` script, and [ARCH-016](../ARCHITECTURE.md#arch-016) fixes the colocated test layout. The user explicitly requires `test:ui` (Vitest UI) and `test:e2e:ui` (Playwright UI), so they must exist before feature tests are written. This also corrects the root `test:coverage` script created by [TASK-001](TASK-001-monorepo-scaffold.md).

## How
1. Configure Vitest + React Testing Library (jsdom) for `apps/web` with colocated `*.test.ts(x)` support ([ARCH-016](../ARCHITECTURE.md#arch-016)).
2. Configure the API test runner per [TDR-014](../tdrs/TDR-014-backend-testing.md) with `*.e2e.test.ts` under `apps/api/test/`.
3. Add `playwright.config.ts` with `testDir: e2e` and a `baseURL` pointed at the dev server.
4. Add root scripts `test`, `test:ui`, `test:e2e`, `test:e2e:ui`, and `test:coverage`, with matching Turbo tasks and correct `dependsOn`. Set the existing root `test:coverage` script to `turbo run test:coverage` and give each workspace a `test:coverage` script.
5. Add one smoke test per runner and run each command once to confirm it starts.

## Acceptance criteria
- **Given** the workspace, **When** `npm run test` runs, **Then** the Vitest suites execute and report results.
- **Given** the workspace, **When** `npm run test:ui` runs, **Then** the Vitest UI starts.
- **Given** the web app is running, **When** `npm run test:e2e:ui` runs, **Then** the Playwright UI opens against the configured base URL.
- **Given** the workspace, **When** `npm run test:coverage` runs, **Then** Turbo runs the `test:coverage` task in the web and API workspaces and they exit 0.

## Blockers
- None.

## Open questions
- None.

## Planning decisions
Fully determined by the Approved specs listed in Sources; no options were offered.

## Spec changes
None.

## Implementation record

- **Started:** 2026-12-10
- **Finished:** 2026-12-10
- **Result:** Done (Vitest, Playwright, UI modes, and coverage work from the root scripts, with one smoke test per runner)

### Files
| Path | Change | Purpose |
|---|---|---|
| `apps/web/vitest.config.ts` | Created | jsdom + React Testing Library Vitest config, `@/` alias, setup file, and V8 coverage. |
| `apps/web/playwright.config.ts` | Created | Playwright `e2e/` runner, base URL, HTML/list reporters, and dev-server reuse. |
| `apps/web/src/test/setup.ts` | Created | jest-dom matchers, RTL cleanup, jsdom `matchMedia`/`ResizeObserver` mocks, and RTL document defaults. |
| `apps/web/src/test/smoke.test.tsx` | Created | Web Vitest/RTL smoke test for the Arabic RTL registration shell. |
| `apps/web/e2e/smoke.spec.ts` | Created | Playwright smoke journey for the RTL registration shell. |
| `apps/web/package.json` | Modified | Added `test`, `test:ui`, `test:coverage`, `test:e2e`, and `test:e2e:ui` scripts and dev dependencies. |
| `apps/api/vitest.config.ts` | Created | Node Vitest config for `*.test.ts` and `test/**/*.e2e.test.ts`, with V8 coverage. |
| `apps/api/test/smoke.e2e.test.ts` | Created | Nest `@nestjs/testing` + Supertest smoke test for `GET /health`. |
| `apps/api/package.json` | Modified | Added `test`, `test:coverage`, and `test:e2e` scripts and dev dependencies. |
| `package.json` | Modified | Root `test`, `test:ui`, `test:e2e`, `test:e2e:ui`, and corrected `test:coverage` scripts. |
| `turbo.json` | Modified | Added `test:ui`, `test:e2e`, and `test:e2e:ui` tasks and corrected test outputs. |

### Verification
| # | Acceptance criterion | Check | Result |
|---|---|---|---|
| 1 | Given the workspace, When `npm run test` runs, Then the Vitest suites execute and report results | Ran `npm run test`; API Supertest smoke (1 test) and web RTL smoke (1 test) passed via Turbo. | Pass |
| 2 | Given the workspace, When `npm run test:ui` runs, Then the Vitest UI starts | Ran the root `npm run test:ui`; the web Vitest UI started on `localhost:51204/__vitest__/`, ran the smoke test, and stayed in watch mode. A direct `--api 51205` run also confirmed the tokenized UI. | Pass |
| 3 | Given the web app is running, When `npm run test:e2e:ui` runs, Then the Playwright UI opens against the configured base URL | Ran the root `npm run test:e2e:ui`; Playwright reported `Listening on http://127.0.0.1:9323`, served HTTP 200, and the configured base URL reused the running Docker web app. | Pass |
| 4 | Given the workspace, When `npm run test:coverage` runs, Then Turbo runs the `test:coverage` task in the web and API workspaces and they exit 0 | Ran `npm run test:coverage`; both workspaces executed Vitest with V8 coverage and exited 0. | Pass |

Commands run: `npm run test`, `npm run test:ui`, `npm run test:coverage`, `npm run test:e2e`, `npm run test:e2e:ui`, `npm run typecheck`, `npm run lint`, and `npm run build`. All passed.

### Deviations
- Vitest 5 no longer accepts `--port`; the `test:ui` script uses the default UI port and `--watch` so it stays open outside an interactive terminal.
- jsdom does not load `index.html`, so the test setup sets `lang="ar"` and `dir="rtl"` on `document.documentElement` for the smoke test; the real document direction still comes from `apps/web/index.html`.
- `test:e2e:ui` pins the Playwright UI to `127.0.0.1:9323` so its startup is deterministic; Playwright reuses an already-running web server locally and starts the Vite dev server only when needed.

### Follow-ups
- Write the real registration API and page tests in [TASK-011](TASK-011-registration-endpoint.md) and [TASK-012](TASK-012-registration-page.md).
- Add a dedicated PostGIS test database and tenant-isolation/constraint tests when the schema and registration flow exist.
