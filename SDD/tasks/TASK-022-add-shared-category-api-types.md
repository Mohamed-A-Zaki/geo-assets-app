# TASK-022: Add shared category API types

- **Status:** Blocked
- **Date:** 2026-12-10
- **Feature:** [FEAT-002](../features/FEAT-002-asset-categories.md)
- **Kind:** Build
- **Depends on:** [TASK-011](TASK-011-add-shared-auth-and-account-types.md)
- **Blocked by:** [TASK-011](TASK-011-add-shared-auth-and-account-types.md) (Done)
- **Sources:** [PRD-010](../prds/PRD-010-category-fields.md), [PRD-011](../prds/PRD-011-category-name-uniqueness.md), [PRD-012](../prds/PRD-012-category-deletion-guard.md), [TDR-010](../tdrs/TDR-010-rest-contract-envelope.md), [TDR-016](../tdrs/TDR-016-server-side-pagination.md), [DB-001](../DATABASE.md#db-001), [DB-004](../DATABASE.md#db-004), [DB-007](../DATABASE.md#db-007), [DB-017](../DATABASE.md#db-017), [ARCH-036](../ARCHITECTURE.md#arch-036)
- **Touches:** packages/shared-types/src/categories.ts, packages/shared-types/src/index.ts
- **Thread:** None
- **Issue:** [#61](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/61)

## What
Define the shared, hand-written category contracts that the API and the web app both consume.

**Out of scope:** NestJS DTO classes and validation ([TASK-024](TASK-024-add-category-crud-endpoints.md)); entity and repository mapping ([TASK-023](TASK-023-add-category-entity-and-repository.md)); HTTP calls, query hooks, and the screen ([TASK-025](TASK-025-add-web-category-api-and-query-hooks.md), [TASK-026](TASK-026-build-category-management-page.md)).

## Why
[ARCH-036](../ARCHITECTURE.md#arch-036) keeps API contract types hand-written in `packages/shared-types`, and [TDR-010](../tdrs/TDR-010-rest-contract-envelope.md) requires one envelope shared by the SPA and the API. Without a shared category shape, the API DTOs and the web client would drift from the fields in [PRD-010](../prds/PRD-010-category-fields.md) and the limits in [DB-017](../DATABASE.md#db-017).

## How
1. Create `packages/shared-types/src/categories.ts` with these exports:
   - `export interface Category { id: string; name: string; description: string | null; createdAt: string; updatedAt: string; }`
   - `export interface CreateCategoryRequest { name: string; description?: string | null; }`
   - `export interface UpdateCategoryRequest { name?: string; description?: string | null; }`
   - `export interface CategoryListQuery { page?: number; limit?: number; }`
2. Reuse `Paginated<Category>` and `PageMeta` from `auth.ts` ([TASK-011](TASK-011-add-shared-auth-and-account-types.md)) for the list response; do not redefine them.
3. Re-export the new types from `packages/shared-types/src/index.ts` next to the existing envelope types, without changing `ApiSuccess`, `ApiError`, or `ApiResponse`.
4. Keep string limits and trimming out of these types; the API DTOs enforce [DB-017](../DATABASE.md#db-017) and the trimming decision recorded in [TASK-024](TASK-024-add-category-crud-endpoints.md).
5. Run `npm run typecheck` and `npm run lint` from the project root.

## Acceptance criteria
- **Given** an import from `@geo/shared-types`, **When** the module loads, **Then** `Category`, `CreateCategoryRequest`, `UpdateCategoryRequest`, and `CategoryListQuery` are exported.
- **Given** a `Category` value, **When** `description` is `null`, **Then** the type accepts it, and it also accepts a string ([PRD-010](../prds/PRD-010-category-fields.md)).
- **Given** a `Paginated<Category>`, **Then** its `meta` exposes `page`, `limit`, `total`, and `totalPages` through `PageMeta` ([TDR-016](../tdrs/TDR-016-server-side-pagination.md)).
- **Given** the workspace, **When** `npm run typecheck` runs, **Then** both applications compile and the existing envelope types are unchanged.

## Blockers
- [TASK-011](TASK-011-add-shared-auth-and-account-types.md) must be Done.

## Open questions
- None.

## Planning decisions
**Q1:** How should [FEAT-002](../features/FEAT-002-asset-categories.md) be split into tasks? (plan-level)

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Per-layer, five tasks | ✅ | ✅ |
| B | Two vertical slices | | |
| C | One feature task | | |
| D | Not decided yet | | |

**Outcome:** Approved: option A chosen.

**Q2:** Should the category list endpoint be paginated?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Full list, name order | ✅ | |
| B | Paginate like assets | | ✅ |
| C | Not decided yet | | |

**Outcome:** Approved: option B chosen. `CategoryListQuery` and `Paginated<Category>` follow [TDR-016](../tdrs/TDR-016-server-side-pagination.md); the row order is recorded in [TASK-024](TASK-024-add-category-crud-endpoints.md).

## Spec changes
None.
