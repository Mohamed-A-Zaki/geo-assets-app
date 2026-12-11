# TASK-025: Add the web category API and query hooks

- **Status:** Blocked
- **Date:** 2026-12-10
- **Feature:** [FEAT-002](../features/FEAT-002-asset-categories.md)
- **Kind:** Build
- **Depends on:** [TASK-024](TASK-024-add-category-crud-endpoints.md), [TASK-017](TASK-017-add-web-auth-session-client-and-route-guard.md), [TASK-022](TASK-022-add-shared-category-api-types.md)
- **Blocked by:** [TASK-024](TASK-024-add-category-crud-endpoints.md), [TASK-017](TASK-017-add-web-auth-session-client-and-route-guard.md), [TASK-022](TASK-022-add-shared-category-api-types.md) (Done)
- **Sources:** [PRD-010](../prds/PRD-010-category-fields.md), [PRD-011](../prds/PRD-011-category-name-uniqueness.md), [PRD-012](../prds/PRD-012-category-deletion-guard.md), [TDR-006](../tdrs/TDR-006-tanstack-query-zustand.md), [TDR-010](../tdrs/TDR-010-rest-contract-envelope.md), [TDR-016](../tdrs/TDR-016-server-side-pagination.md), [TDR-024](../tdrs/TDR-024-frontend-testing.md), [ARCH-015](../ARCHITECTURE.md#arch-015), [ARCH-034](../ARCHITECTURE.md#arch-034), [ARCH-037](../ARCHITECTURE.md#arch-037)
- **Touches:** apps/web/src/features/categories/api/categories-api.ts, apps/web/src/features/categories/api/use-categories.ts, apps/web/src/features/categories/api/__tests__/categories-api.test.ts
- **Thread:** None
- **Issue:** [#64](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/64)

## What
Add the category API client and TanStack Query hooks that the category screen will use.

**Out of scope:** the screen and its components ([TASK-026](TASK-026-build-category-management-page.md)); the API endpoints ([TASK-024](TASK-024-add-category-crud-endpoints.md)); shared contract types ([TASK-022](TASK-022-add-shared-category-api-types.md)).

## Why
[TDR-006](../tdrs/TDR-006-tanstack-query-zustand.md) and [ARCH-037](../ARCHITECTURE.md#arch-037) keep server state in feature-scoped TanStack Query hooks, and [TDR-010](../tdrs/TDR-010-rest-contract-envelope.md) requires every response to go through the shared envelope client. [TDR-016](../tdrs/TDR-016-server-side-pagination.md) makes the list page-aware. Without this layer the screen would call HTTP directly and duplicate error and cache handling.

## How
1. Create `categories-api.ts` using the authenticated, envelope-aware HTTP client from [TASK-017](TASK-017-add-web-auth-session-client-and-route-guard.md):
   - `listCategories({ page, limit })` calls `GET /categories?page=<page>&limit=<limit>` and returns `Paginated<Category>` (data plus meta).
   - `createCategory(input)` calls `POST /categories` with `CreateCategoryRequest` and returns `Category`.
   - `updateCategory(id, input)` calls `PATCH /categories/<id>` with `UpdateCategoryRequest` and returns `Category`.
   - `deleteCategory(id)` calls `DELETE /categories/<id>` and returns void.
2. Create `use-categories.ts`:
   - `useCategoriesQuery(page, limit)` uses the key `['categories', { page, limit }]` and defaults to page 1, limit 20.
   - `useCreateCategory`, `useUpdateCategory`, and `useDeleteCategory` invalidate `['categories']` on success so every page refetches.
   - Surface the parsed `ApiErrorBody` from [TASK-017](TASK-017-add-web-auth-session-client-and-route-guard.md); do not swallow `CATEGORY_NAME_TAKEN` or `CATEGORY_IN_USE`.
3. Keep the API limit of 100 in the server; the hooks expose page and limit but do not invent a different cap.
4. Tests with a mocked HTTP client: request paths, methods, and bodies; meta reading; cache invalidation after each mutation; error body propagation. Run `npm run typecheck`, `npm run lint`, and `npm test -w @geo/web`.

## Acceptance criteria
- **Given** `useCategoriesQuery(2, 20)`, **Then** it requests `/api/v1/categories?page=2&limit=20` and returns data with `meta` ([TDR-016](../tdrs/TDR-016-server-side-pagination.md)).
- **Given** a successful create, update, or delete, **Then** the list query key `['categories']` is invalidated ([TDR-006](../tdrs/TDR-006-tanstack-query-zustand.md)).
- **Given** a 409 response, **Then** the caller can read `CATEGORY_NAME_TAKEN` or `CATEGORY_IN_USE` from the error body ([TDR-010](../tdrs/TDR-010-rest-contract-envelope.md), [ARCH-034](../ARCHITECTURE.md#arch-034)).
- **Given** the web workspace, **When** `npm run typecheck`, `npm run lint`, and `npm test -w @geo/web` run, **Then** all pass.

## Blockers
- [TASK-024](TASK-024-add-category-crud-endpoints.md), [TASK-017](TASK-017-add-web-auth-session-client-and-route-guard.md), and [TASK-022](TASK-022-add-shared-category-api-types.md) must be Done.

## Open questions
- None.

## Planning decisions
**Q2:** Should the category list endpoint be paginated?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Full list, name order | ✅ | |
| B | Paginate like assets | | ✅ |
| C | Not decided yet | | |

**Outcome:** Approved: option B chosen. The hooks carry `page` and `limit` and type the response as `Paginated<Category>` ([TDR-016](../tdrs/TDR-016-server-side-pagination.md)).

## Spec changes
None.
