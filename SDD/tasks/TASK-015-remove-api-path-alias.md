# TASK-015: Remove the `@/*` alias from the API

- **Status:** Ready
- **Date:** 2026-12-10
- **Feature:** [FEAT-001](../features/FEAT-001-organizations-and-registration.md)
- **Kind:** Fix
- **Depends on:** [TASK-001](TASK-001-monorepo-scaffold.md)
- **Blocked by:** None
- **Sources:** [ARCH-021](../ARCHITECTURE.md#arch-021)
- **Touches:** `apps/api/tsconfig.json`
- **Thread:** None
- **Issue:** [#28](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/28)

## What
Remove the `@/*` path alias from `apps/api/tsconfig.json`, leaving the API on relative imports as its code already is.

**Out of scope:** the web `@/*` alias, which Vite resolves ([TASK-007](TASK-007-web-bootstrap.md)).

## Why
[ARCH-021](../ARCHITECTURE.md#arch-021) supersedes the API scope of [ARCH-006](../ARCHITECTURE.md#arch-006): `@/*` is resolved by Vite only in the web app, and tsc/NestJS do not rewrite aliases at runtime. Any API import through `@/` type-checks and builds but fails with `ERR_MODULE_NOT_FOUND`; the alias, created by [TASK-001](TASK-001-monorepo-scaffold.md), is unused today, so removing it closes the trap before feature code adopts it.

## How
1. Remove the `paths` mapping (`"@/*": ["./src/*"]`) from `apps/api/tsconfig.json`; if `compilerOptions` becomes empty, remove it and keep `extends` and `include` unchanged.
2. Search `apps/api/src` and `apps/api/test` for `@/` imports; the current sources use relative `.js` imports, so only unexpected findings need rewriting.
3. Create a temporary `apps/api/src/__alias_check__.ts` importing `@/main.js`; run `npm run typecheck -w @geo/api` and confirm it fails to resolve (before this change it passed); delete the file.
4. Run `npm run typecheck` and `npm run build` from the project root and confirm both pass.

## Acceptance criteria
- **Given** `apps/api/tsconfig.json`, **When** it is inspected, **Then** it has no `@/*` path mapping.
- **Given** a temporary API file importing `@/main.js`, **When** `npm run typecheck -w @geo/api` runs, **Then** TypeScript cannot resolve the module (previously it resolved).
- **Given** the current API sources, **When** `npm run typecheck` and `npm run build` run, **Then** both exit 0.

## Blockers
- None.

## Open questions
- None.

## Planning decisions
**Q1:** The `@/*` alias in `apps/api` resolves during typecheck/build but fails at runtime ([ARCH-006](../ARCHITECTURE.md#arch-006) mentions Vite resolution for the web only). What should the fix do?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Drop `@/*` for the API and use relative imports ([ARCH-021](../ARCHITECTURE.md#arch-021)) | ✅ | ✅ |
| B | Keep the API alias and add a runtime resolver (new TDR) | | |
| C | Not decided yet | | |

**Outcome:** Approved: option A chosen.

## Spec changes
[ARCH-021](../ARCHITECTURE.md#arch-021) supersedes [ARCH-006](../ARCHITECTURE.md#arch-006) for the API scope: the web keeps `@/*` → `src/*`; the API uses relative imports only.
