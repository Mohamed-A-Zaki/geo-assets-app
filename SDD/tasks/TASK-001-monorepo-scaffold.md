# TASK-001: Stand up the Turborepo npm-workspace skeleton with shared tooling

- **Status:** Done
- **Date:** 2026-12-10
- **Feature:** [FEAT-001](../features/FEAT-001-organizations-and-registration.md)
- **Kind:** Build
- **Depends on:** None
- **Blocked by:** None
- **Sources:** [TDR-001](../tdrs/TDR-001-monorepo-and-tooling.md), [TDR-002](../tdrs/TDR-002-frontend-framework-and-build.md), [ARCH-001](../ARCHITECTURE.md#arch-001), [ARCH-002](../ARCHITECTURE.md#arch-002), [ARCH-003](../ARCHITECTURE.md#arch-003), [ARCH-006](../ARCHITECTURE.md#arch-006), [ARCH-007](../ARCHITECTURE.md#arch-007), [ARCH-008](../ARCHITECTURE.md#arch-008), [ARCH-015](../ARCHITECTURE.md#arch-015), [ARCH-019](../ARCHITECTURE.md#arch-019), [ARCH-020](../ARCHITECTURE.md#arch-020), [ARCH-021](../ARCHITECTURE.md#arch-021)
- **Touches:** `package.json`, `turbo.json`, `.gitignore`, `.nvmrc`, `README.md`, `apps/web/package.json`, `apps/api/package.json`, `packages/config/`
- **Thread:** None
- **Issue:** [#13](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/13)

## What
Create the root monorepo workspace, Turbo pipeline, and shared `packages/config` so both apps build and lint under one toolchain.

**Out of scope:** app source and framework bootstraps ([TASK-006](TASK-006-api-bootstrap.md), [TASK-007](TASK-007-web-bootstrap.md)); shared types ([TASK-002](TASK-002-shared-types-package.md)); design system ([TASK-003](TASK-003-design-system-foundation.md)).

## Why
[ARCH-001](../ARCHITECTURE.md#arch-001) fixes the folder layout and [TDR-001](../tdrs/TDR-001-monorepo-and-tooling.md) fixes Turborepo with npm Workspaces, so every later task needs this skeleton. Without it there is nowhere to put the app bootstraps, and [ARCH-002](../ARCHITECTURE.md#arch-002)/[ARCH-003](../ARCHITECTURE.md#arch-003) dependency rules cannot be enforced.

## How
1. Create root `package.json` (private, `workspaces: ["apps/*", "packages/*"]`, scripts `dev`, `build`, `lint`, `typecheck`, `test` proxying `turbo run <task>`).
2. Add `turbo.json` with `build`, `lint`, `typecheck`, `test` pipelines and correct `dependsOn`/`outputs`.
3. Add `.gitignore` (node_modules, dist, .env, coverage, Playwright reports), `.nvmrc` and `engines` on the current Node LTS, and a short root `README.md`.
4. Create minimal `apps/web/package.json` (`@geo/web`) and `apps/api/package.json` (`@geo/api`); their source bootstraps come in [TASK-006](TASK-006-api-bootstrap.md)/007.
5. Build `packages/config`: `tsconfig/base.json`, `tsconfig/web.json`, `tsconfig/api.json`, and a flat ESLint config wiring `eslint-plugin-boundaries` plus `import/no-cycle` per [ARCH-006](../ARCHITECTURE.md#arch-006) and [ARCH-007](../ARCHITECTURE.md#arch-007).
6. Configure path aliases `@/*` -> each app's `src/*`; shared packages are imported as `@geo/*` ([ARCH-015](../ARCHITECTURE.md#arch-015)).
7. Run `npm install`, `npm run lint`, and `npm run typecheck` to confirm the empty workspace is green.

## Acceptance criteria
- **Given** a fresh clone, **When** `npm install` then `npm run lint` and `npm run typecheck` run, **Then** both exit 0.
- **Given** a web file importing another feature's module, **When** `turbo run lint` runs, **Then** the boundaries rule fails the build with the offending import.
- **Given** a file importing `@geo/shared-types`, **When** the app type-checks, **Then** the alias resolves to the workspace package.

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
| `package.json` | Created; modified | Root private workspace, npm `packageManager`, Node engine, Turbo scripts. |
| `turbo.json` | Created | `build`, `lint`, `typecheck`, `test`, `test:coverage`, and `dev` pipelines with `dependsOn`/`outputs`. |
| `tsconfig.json` | Created | Root TypeScript config extending `packages/config/tsconfig/base.json`. |
| `eslint.config.mjs` | Created | Flat ESLint entry re-exporting the shared config. |
| `.gitignore` | Created | Ignores `node_modules`, builds, coverage, `.turbo`, env files, logs, and test reports. |
| `.nvmrc` | Created | Node 24 (current LTS). |
| `README.md` | Created; modified | Short root README (and the [TASK-005](TASK-005-local-infrastructure.md) Docker section). |
| `apps/web/package.json` | Created | `@geo/web` workspace with `lint`/`typecheck`. |
| `apps/web/tsconfig.json` | Created | Web base config plus `@/*` → `src/*`. |
| `apps/web/src/index.ts` | Created | Placeholder entry until [TASK-007](TASK-007-web-bootstrap.md). |
| `apps/api/package.json` | Created; modified | `@geo/api` workspace (runtime/dev dependencies added by [TASK-006](TASK-006-api-bootstrap.md)). |
| `apps/api/tsconfig.json` | Created | API base config plus `@/*` → `src/*`. |
| `packages/config/package.json` | Created | Exports the shared ESLint and tsconfig files. |
| `packages/config/tsconfig/base.json` | Created | Strict shared TypeScript baseline. |
| `packages/config/tsconfig/web.json` | Created | DOM + JSX web config. |
| `packages/config/tsconfig/api.json` | Created | NodeNext + decorators API config. |
| `packages/config/eslint/index.mjs` | Created; rewritten | Flat ESLint config: boundary policies plus `import/no-cycle`. |

### Verification
| # | Acceptance criterion | Check | Result |
|---|---|---|---|
| 1 | Given a fresh clone, When `npm install` then `npm run lint` and `npm run typecheck` run, Then both exit 0 | `npm install` exit 0 (only transitive `EBADENGINE` warnings from `@nestjs/cli`), `npm run lint` 4/4 successful, `npm run typecheck` 3/3 successful | Pass |
| 2 | Given a web file importing another feature's module, When `turbo run lint` runs, Then the boundaries rule fails the build with the offending import | Temporary `apps/web/src/features/organizations/use-organizations.ts` importing `../auth` and `use-organizations-alias.ts` importing `@/features/auth`; `npx eslint apps/web/src/features` reported 2 `boundaries/dependencies` errors. Temporary files removed; `npm run lint` 4/4 successful | Pass |
| 3 | Given a file importing `@geo/shared-types`, When the app type-checks, Then the alias resolves to the workspace package | Temporary `apps/web/src/__check__.ts` importing `ApiResponse`; `npm run typecheck -w @geo/web` exit 0. Temporary file removed | Pass |

Commands run: `npm install`, `npm run lint`, `npm run typecheck`, `npx eslint apps/web/src/features`, `npm run typecheck -w @geo/web` : all exit 0 after the fixes, with the temporary check files removed.

### Deviations
- The scaffold was already present from earlier session work while the task was still `Ready`. This run audited it against the How, fixed the two defects below, verified every criterion, and closed the task.
- `packages/config/eslint/index.mjs` originally used the deprecated `boundaries/element-types` + `rules` syntax. The installed `eslint-plugin-boundaries@7.4.5` ignored one policy, so a cross-feature import passed (acceptance criterion 2 failed). Rewritten to `boundaries/dependencies` with `policies` and object selectors.
- `engines.node` changed from `>=22` to `>=24` to match `.nvmrc` 24 and the README (current Node LTS).
- `README.md` had garbled dashes from an earlier UTF-8/CP1252 mix; repaired.

### Follow-ups
- No workspace defines a `test` script yet, so `turbo run test` has no tasks until [TASK-008](TASK-008-testing-setup.md).
- `npm install` prints `EBADENGINE` warnings for `@nestjs/schematics@12.0.17` and `@angular-devkit/*` on Node 24.14.0; builds and typechecks still pass (already recorded as a [TASK-006](TASK-006-api-bootstrap.md) deviation).
- [FEAT-001](../features/FEAT-001-organizations-and-registration.md) is still marked `Planning` although tasks are already being built; advance it with the checker when Python is available (it is not installed on this machine).
