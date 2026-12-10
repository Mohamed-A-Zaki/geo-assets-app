# TASK-014: Enforce the backend layer matrix in the ESLint boundaries

- **Status:** Done
- **Date:** 2026-12-10
- **Feature:** [FEAT-001](../features/FEAT-001-organizations-and-registration.md)
- **Kind:** Fix
- **Depends on:** [TASK-001](TASK-001-monorepo-scaffold.md)
- **Blocked by:** None
- **Sources:** [TDR-008](../tdrs/TDR-008-backend-framework.md), [ARCH-007](../ARCHITECTURE.md#arch-007), [ARCH-010](../ARCHITECTURE.md#arch-010)
- **Touches:** `packages/config/eslint/index.mjs`
- **Thread:** None
- **Issue:** [#27](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/27)

## What
Close the two missing backend layer edges in `packages/config/eslint/index.mjs` so `common` cannot import `database` and `database` cannot import `common`.

**Out of scope:** the module-to-module one-way rule (only `organizations → users` for [FEAT-001](../features/FEAT-001-organizations-and-registration.md), [ARCH-010](../ARCHITECTURE.md#arch-010)); no feature modules exist yet, so that edge is enforced when they are added.

## Why
[ARCH-010](../ARCHITECTURE.md#arch-010) defines the backend layers and their one-way dependency matrix, and [ARCH-007](../ARCHITECTURE.md#arch-007) makes ESLint the enforcement point. The current policies leave `common → database` and `database → common` allowed, so a cross-layer import lints clean and only a human review would catch it. This fixes the ESLint config created by [TASK-001](TASK-001-monorepo-scaffold.md).

## How
1. In the backend `boundaries/dependencies` policies in `packages/config/eslint/index.mjs`, add `{ from: element('api-common'), disallow: { to: element('api-database') } }` and `{ from: element('api-database'), disallow: { to: element('api-common') } }`; keep the existing allowed edges (`api-module` → `api-common`/`api-config`/`api-database`, `api-common` → `api-config`, `api-database` → `api-config`).
2. Create temporary fixtures `apps/api/src/common/__review__.ts` importing `../database/database-options.js` and `apps/api/src/database/__review__.ts` importing `../common/health/health.module.js`; run `npx eslint` on both and confirm two `boundaries/dependencies` errors (exit 1); delete the fixtures.
3. Run `npm run lint` from the project root and confirm the real code passes.

## Acceptance criteria
- **Given** a file under `apps/api/src/common/`, **When** it imports from `apps/api/src/database/` and is linted, **Then** ESLint reports `boundaries/dependencies` and exits 1.
- **Given** a file under `apps/api/src/database/`, **When** it imports from `apps/api/src/common/` and is linted, **Then** ESLint reports `boundaries/dependencies` and exits 1.
- **Given** the allowed edges (`api-module` → `api-common`/`api-config`/`api-database`, `api-common` → `api-config`, `api-database` → `api-config`), **When** the repository is linted, **Then** `npm run lint` exits 0.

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
- **Result:** Done

### Files
| Path | Change | Purpose |
|---|---|---|
| `packages/config/eslint/index.mjs` | Modified | Added `api-common` → `api-database` and `api-database` → `api-common` disallow policies. |

### Verification
| # | Acceptance criterion | Check | Result |
|---|---|---|---|
| 1 | Given a file under `apps/api/src/common/`, When it imports from `apps/api/src/database/` and is linted, Then ESLint reports `boundaries/dependencies` and exits 1 | Created `apps/api/src/common/__review__.ts` importing `../database/database-options.js`; `npx eslint apps/api/src/common/__review__.ts apps/api/src/database/__review__.ts` reported `Dependencies to elements of type "api-database" are not allowed in elements of type "api-common"` (`boundaries/dependencies`, policy index 6) and exited 1. | Pass |
| 2 | Given a file under `apps/api/src/database/`, When it imports from `apps/api/src/common/` and is linted, Then ESLint reports `boundaries/dependencies` and exits 1 | Created `apps/api/src/database/__review__.ts` importing `../common/health/health.module.js`; the same command reported `Dependencies to elements of type "api-common" are not allowed in elements of type "api-database"` (`boundaries/dependencies`, policy index 9) and exited 1. | Pass |
| 3 | Given the allowed edges, When the repository is linted, Then `npm run lint` exits 0 | `npm run lint` completed 5/5 packages successfully with exit 0. `npm run typecheck` (4/4) and `npm test` (8 API + 6 web) also passed. | Pass |

Commands run: `npx eslint apps/api/src/common/__review__.ts apps/api/src/database/__review__.ts` (2 expected errors, exit 1), `npm run lint`, `npm run typecheck`, `npm test`. The temporary fixture files were deleted after the check.

### Deviations
- None.

### Follow-ups
- None. Module-to-module enforcement remains out of scope until feature modules exist, as recorded in the task.
