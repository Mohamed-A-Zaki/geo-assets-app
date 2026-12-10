# TASK-013: Remove the out-of-scope pagination types from `@geo/shared-types`

- **Status:** Done
- **Date:** 2026-12-10
- **Feature:** [FEAT-001](../features/FEAT-001-organizations-and-registration.md)
- **Kind:** Fix
- **Depends on:** [TASK-002](TASK-002-shared-types-package.md)
- **Blocked by:** None
- **Sources:** [TDR-018](../tdrs/TDR-018-api-response-format.md), [ARCH-015](../ARCHITECTURE.md#arch-015)
- **Touches:** `packages/shared-types/src/index.ts`
- **Thread:** None
- **Issue:** [#26](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/26)

## What
Remove `PaginationMeta` and `PaginatedData` from `@geo/shared-types`, leaving only the envelope, field-error, role, and summary types that [TASK-002](TASK-002-shared-types-package.md) planned.

**Out of scope:** defining pagination types or the metadata shape; that waits for the [TDR-018](../tdrs/TDR-018-api-response-format.md) follow-up when a paginated list endpoint needs it ([FEAT-003](../features/FEAT-003-categories.md)).

## Why
[TASK-002](TASK-002-shared-types-package.md)'s How defines the envelope from [TDR-018](../tdrs/TDR-018-api-response-format.md) but not pagination, and [TDR-018](../tdrs/TDR-018-api-response-format.md) leaves the pagination metadata shape as a follow-up. The added `ApiResponse<PaginatedData<T>>` would serialize as `{ "data": { "data": [...], "meta": { ... } } }`, while [TDR-018](../tdrs/TDR-018-api-response-format.md) puts metadata alongside `data` (`{ "data": [...], "meta": { ... } }`); its `page`/`pageSize`/`total` fields are an unapproved decision.

## How
1. Delete `PaginationMeta` and `PaginatedData` from `packages/shared-types/src/index.ts`; keep `ApiSuccess`, `ApiErrorBody`, `ApiFieldError`, `ApiResponse`, the `UserRole` union, and the summary types unchanged.
2. Search `packages/shared-types`, `apps/web/src`, `apps/api/src`, and `apps/api/test` for `PaginationMeta`/`PaginatedData`; no references are expected, and any found must be updated to a local type or removed.
3. Run `npm run typecheck` and `npm run lint` from the project root and confirm both pass.

## Acceptance criteria
- **Given** `packages/shared-types`, **When** a consumer imports `PaginatedData` or `PaginationMeta`, **Then** TypeScript reports that the member is not exported.
- **Given** the remaining public exports, **When** the original [TASK-002](TASK-002-shared-types-package.md) checks run, **Then** the web import of `ApiResponse` resolves, an error envelope without `error.code` is rejected, and a `UserSummary` with `passwordHash` is rejected.
- **Given** the repository, **When** `npm run typecheck` and `npm run lint` run, **Then** both exit 0.

## Blockers
- None.

## Open questions
- None.

## Planning decisions
**Q1:** Pagination types (`PaginationMeta`/`PaginatedData`) in `@geo/shared-types` are outside [TASK-002](TASK-002-shared-types-package.md)'s scope and contradict [TDR-018](../tdrs/TDR-018-api-response-format.md), and the metadata shape is a deferred decision. What should the fix do?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Remove the pagination types until the metadata shape is decided | ✅ | ✅ |
| B | Define the pagination metadata shape now in a new TDR and fix the types | | |
| C | Not decided yet | | |

**Outcome:** Approved: option A chosen.

## Spec changes
None.

## Implementation record

- **Started:** 2026-12-10
- **Finished:** 2026-12-10
- **Result:** Done

### Files
| Path | Change | Purpose |
|---|---|---|
| `packages/shared-types/src/index.ts` | Modified | Removed the out-of-scope `PaginationMeta` and `PaginatedData` exports. |

### Verification
| # | Acceptance criterion | Check | Result |
|---|---|---|---|
| 1 | Given `packages/shared-types`, When a consumer imports `PaginatedData` or `PaginationMeta`, Then TypeScript reports that the member is not exported | Temporary `packages/shared-types/src/__removed__.ts` importing both members, then `npm run typecheck -w @geo/shared-types`; TypeScript reported `TS2305` for both members; file removed afterwards. | Pass |
| 2 | Given the remaining public exports, When the original [TASK-002](TASK-002-shared-types-package.md) checks run, Then the web import of `ApiResponse` resolves, an error envelope without `error.code` is rejected, and a `UserSummary` with `passwordHash` is rejected | Temporary `packages/shared-types/src/__check__.ts` with `ApiResponse`, a missing-code error envelope under `@ts-expect-error`, and a `UserSummary` with `passwordHash` under `@ts-expect-error`; `npm run typecheck -w @geo/shared-types` exited 0; file removed afterwards. | Pass |
| 3 | Given the repository, When `npm run typecheck` and `npm run lint` run, Then both exit 0 | Root `npm run typecheck` and `npm run lint` both passed. | Pass |

Commands run: `npm run typecheck -w @geo/shared-types`, `npm run typecheck`, `npm run lint`, `npm test` : all passed; `npm test` reported 8 API tests and 6 web tests passing.

### Deviations
None.

### Follow-ups
None.
