# TASK-001: Stand up the Turborepo npm-workspace skeleton with shared tooling

- **Status:** Ready
- **Date:** 2026-12-10
- **Feature:** [FEAT-001](../features/FEAT-001-organizations-and-registration.md)
- **Kind:** Build
- **Depends on:** None
- **Blocked by:** None
- **Sources:** [TDR-001](../tdrs/TDR-001-monorepo-and-tooling.md), [TDR-002](../tdrs/TDR-002-frontend-framework-and-build.md), [ARCH-001](../ARCHITECTURE.md#arch-001), [ARCH-002](../ARCHITECTURE.md#arch-002), [ARCH-003](../ARCHITECTURE.md#arch-003), [ARCH-006](../ARCHITECTURE.md#arch-006), [ARCH-007](../ARCHITECTURE.md#arch-007), [ARCH-008](../ARCHITECTURE.md#arch-008), [ARCH-015](../ARCHITECTURE.md#arch-015), [ARCH-019](../ARCHITECTURE.md#arch-019), [ARCH-020](../ARCHITECTURE.md#arch-020)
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
