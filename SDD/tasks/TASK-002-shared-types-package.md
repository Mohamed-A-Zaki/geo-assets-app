# TASK-002: Publish `@geo/shared-types` with the API envelope and core domain types

- **Status:** Done
- **Date:** 2026-12-10
- **Feature:** [FEAT-001](../features/FEAT-001-organizations-and-registration.md)
- **Kind:** Build
- **Depends on:** [TASK-001](TASK-001-monorepo-scaffold.md)
- **Blocked by:** None
- **Sources:** [TDR-018](../tdrs/TDR-018-api-response-format.md), [ARCH-015](../ARCHITECTURE.md#arch-015), [PRD-001](../prds/PRD-001-user-roles-and-access-scope.md)
- **Touches:** `packages/shared-types/`
- **Thread:** None
- **Issue:** [#14](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/14)

## What
Create `@geo/shared-types` exporting the response envelope, field-error shape, and the `UserRole`/organization summary types both apps share.

**Out of scope:** runtime validation (DTOs in [TASK-011](TASK-011-registration-endpoint.md)); TypeORM entities ([TASK-009](TASK-009-organizations-users-schema.md)).

## Why
[TDR-018](../tdrs/TDR-018-api-response-format.md) defines one response envelope and [ARCH-015](../ARCHITECTURE.md#arch-015) makes shared types the single source, so web and API must not each redeclare it. Roles come from [PRD-001](../prds/PRD-001-user-roles-and-access-scope.md) and must match the backend exactly.

## How
1. Create `packages/shared-types/package.json` (name `@geo/shared-types`, ESM, `types` entry) extending `packages/config/tsconfig/base.json`.
2. Add `src/index.ts` re-exporting all modules.
3. Define the envelope from [TDR-018](../tdrs/TDR-018-api-response-format.md): `ApiSuccess<T>`, `ApiErrorBody` (code, message, details), `ApiFieldError`, and the discriminated `ApiResponse<T>`.
4. Define `UserRole` (`PLATFORM_ADMIN` | `ORGANIZATION_ADMIN`) from [PRD-001](../prds/PRD-001-user-roles-and-access-scope.md), plus read-only `OrganizationSummary` and `UserSummary` shapes (no password field).
5. Keep the package dependency-free (no NestJS/React imports) and add a `typecheck` script.

## Acceptance criteria
- **Given** the web app imports `ApiResponse`, **When** it type-checks, **Then** the import resolves from `@geo/shared-types`.
- **Given** an error envelope object missing `error.code`, **When** it is assigned to `ApiResponse`, **Then** TypeScript reports an error.
- **Given** a `UserSummary` literal that includes `passwordHash`, **When** it is type-checked, **Then** excess-property checking rejects it.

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
| `packages/shared-types/src/index.ts` | Modified | Envelope, field-error, role, and summary types (How steps 2-4). |

### Verification
| # | Acceptance criterion | Check | Result |
|---|---|---|---|
| 1 | Web imports `ApiResponse` and type-checks | Temporary `apps/web/src/__check__.ts` importing `@geo/shared-types`, then `npm run typecheck -w @geo/web` | Pass |
| 2 | Error envelope without `error.code` is rejected | `@ts-expect-error` case in a temporary `packages/shared-types` file, then `npm run typecheck -w @geo/shared-types` | Pass |
| 3 | `UserSummary` with `passwordHash` is rejected | `@ts-expect-error` excess-property case in the same temporary file | Pass |

Commands run: `npm run typecheck -w @geo/shared-types`, `npm run typecheck -w @geo/web` : both passed; the temporary check files were removed afterwards.

### Deviations
None.

### Follow-ups
None.
