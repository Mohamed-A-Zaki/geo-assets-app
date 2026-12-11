# TASK-024: Add the category CRUD endpoints

- **Status:** Blocked
- **Date:** 2026-12-10
- **Feature:** [FEAT-002](../features/FEAT-002-asset-categories.md)
- **Kind:** Build
- **Depends on:** [TASK-022](TASK-022-add-shared-category-api-types.md), [TASK-023](TASK-023-add-category-entity-and-repository.md), [TASK-014](TASK-014-add-jwt-auth-and-roles-guards.md), [TASK-009](TASK-009-add-api-test-database.md)
- **Blocked by:** [TASK-022](TASK-022-add-shared-category-api-types.md), [TASK-023](TASK-023-add-category-entity-and-repository.md), [TASK-014](TASK-014-add-jwt-auth-and-roles-guards.md), [TASK-009](TASK-009-add-api-test-database.md) (Done)
- **Sources:** [PRD-001](../prds/PRD-001-user-roles-and-permissions.md), [PRD-002](../prds/PRD-002-single-agency-data-visibility.md), [PRD-010](../prds/PRD-010-category-fields.md), [PRD-011](../prds/PRD-011-category-name-uniqueness.md), [PRD-012](../prds/PRD-012-category-deletion-guard.md), [TDR-010](../tdrs/TDR-010-rest-contract-envelope.md), [TDR-011](../tdrs/TDR-011-class-validator.md), [TDR-012](../tdrs/TDR-012-openapi-swagger.md), [TDR-016](../tdrs/TDR-016-server-side-pagination.md), [TDR-019](../tdrs/TDR-019-nestjs-guards-roles.md), [TDR-025](../tdrs/TDR-025-backend-testing.md), [DB-001](../DATABASE.md#db-001), [DB-004](../DATABASE.md#db-004), [DB-007](../DATABASE.md#db-007), [DB-010](../DATABASE.md#db-010), [DB-017](../DATABASE.md#db-017), [ARCH-014](../ARCHITECTURE.md#arch-014), [ARCH-016](../ARCHITECTURE.md#arch-016), [ARCH-018](../ARCHITECTURE.md#arch-018), [ARCH-021](../ARCHITECTURE.md#arch-021), [ARCH-030](../ARCHITECTURE.md#arch-030), [ARCH-034](../ARCHITECTURE.md#arch-034), [ARCH-035](../ARCHITECTURE.md#arch-035)
- **Touches:** apps/api/src/modules/categories/categories.controller.ts, apps/api/src/modules/categories/categories.service.ts, apps/api/src/modules/categories/categories.module.ts, apps/api/src/modules/categories/dto/create-category.dto.ts, apps/api/src/modules/categories/dto/update-category.dto.ts, apps/api/src/modules/categories/dto/category-list-query.dto.ts, apps/api/src/modules/categories/index.ts, apps/api/test/categories.e2e-spec.ts
- **Thread:** None
- **Issue:** [#63](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/63)

## What
Expose the authenticated, paginated category API with admin-only writes.

**Out of scope:** the entity, repository, and module wiring ([TASK-023](TASK-023-add-category-entity-and-repository.md)); shared contract types ([TASK-022](TASK-022-add-shared-category-api-types.md)); the web hooks and screen ([TASK-025](TASK-025-add-web-category-api-and-query-hooks.md), [TASK-026](TASK-026-build-category-management-page.md)); category search, filtering, or sorting (not in [FEAT-002](../features/FEAT-002-asset-categories.md)).

## Why
[PRD-010](../prds/PRD-010-category-fields.md), [PRD-011](../prds/PRD-011-category-name-uniqueness.md) and [PRD-012](../prds/PRD-012-category-deletion-guard.md) define the category lifecycle; [PRD-001](../prds/PRD-001-user-roles-and-permissions.md) makes writes admin-only and reads shared. [TDR-010](../tdrs/TDR-010-rest-contract-envelope.md), [TDR-011](../tdrs/TDR-011-class-validator.md), [TDR-016](../tdrs/TDR-016-server-side-pagination.md) and [TDR-019](../tdrs/TDR-019-nestjs-guards-roles.md) fix the envelope, validation, pagination, and guards; [DB-004](../DATABASE.md#db-004) and [DB-007](../DATABASE.md#db-007) define the uniqueness and delete constraints; [TDR-025](../tdrs/TDR-025-backend-testing.md) covers the API test suite. Without this task the SPA has no category data source and [FEAT-003](../features/FEAT-003-asset-management.md) has no list for the asset form.

## How
1. DTOs (shared types from [TASK-022](TASK-022-add-shared-category-api-types.md); validation per [TDR-011](../tdrs/TDR-011-class-validator.md)):
   - `create-category.dto.ts` implements `CreateCategoryRequest`: `name` with a `@Transform` that trims string values, then `@IsString`, `@IsNotEmpty`, `@Length(1, 200)`; optional `description` with `@IsString` and `@MaxLength(1000)`; Swagger metadata.
   - `update-category.dto.ts` implements `UpdateCategoryRequest` with optional `name` and `description` under the same rules; no other writable fields.
   - `category-list-query.dto.ts` implements `CategoryListQuery`: `page` defaults to 1 with `@Type(() => Number)`, `@IsInt`, `@Min(1)`; `limit` defaults to 20 with `@Max(100)`; Swagger metadata.
2. Service:
   - `list(query)` calls the repository, maps entities to `Category` with ISO date strings, and returns `Paginated<Category>` with `meta: { page, limit, total, totalPages }` ([TDR-016](../tdrs/TDR-016-server-side-pagination.md)); `totalPages` is `Math.ceil(total / limit)`.
   - `create(dto)` saves through the repository and returns the mapped category. Map a PostgreSQL unique violation (SQLSTATE `23505`) to `ConflictException` with `{ code: 'CATEGORY_NAME_TAKEN', message: 'A category with this name already exists.' }` ([DB-004](../DATABASE.md#db-004), [PRD-011](../prds/PRD-011-category-name-uniqueness.md)).
   - `update(id, dto)` returns 404 when missing, applies only provided fields, saves, maps `23505` the same way; renaming to the same name succeeds.
   - `remove(id)` deletes and returns 204; 404 when missing; map a PostgreSQL foreign-key violation (SQLSTATE `23503`) on the asset reference to `ConflictException` with `{ code: 'CATEGORY_IN_USE', message: 'This category still has assets.' }` ([PRD-012](../prds/PRD-012-category-deletion-guard.md)).
   - Never return entities directly; map to shared types at the boundary ([ARCH-021](../ARCHITECTURE.md#arch-021)).
3. Controller `@Controller('categories')` under the global `/api/v1` prefix:
   - `GET /categories` — any authenticated role, returns `{ data, meta }`.
   - `POST /categories` — `@Roles('system_admin')`, 201.
   - `PATCH /categories/:id` — `@Roles('system_admin')`, `ParseUUIDPipe` on `id`.
   - `DELETE /categories/:id` — `@Roles('system_admin')`, `@HttpCode(204)`.
   - Add Swagger tags, operations, auth, and response metadata ([TDR-012](../tdrs/TDR-012-openapi-swagger.md)).
4. Register the controller and service in `categories.module.ts`; export only what other modules need from `index.ts` ([ARCH-012](../ARCHITECTURE.md#arch-012)).
5. Add `apps/api/test/categories.e2e-spec.ts` using the test database ([TASK-009](TASK-009-add-api-test-database.md)) and the auth test helper ([TASK-014](TASK-014-add-jwt-auth-and-roles-guards.md)). Cover: default and explicit pagination/meta; newest-first order; create with name and description; create with name only; trim; empty and whitespace-only name; 201-character name; 1001-character description; unknown field; exact duplicate 409; case-different duplicate 201; rename to own name 200; update and delete; delete unused 204; delete a category referenced by an inserted asset row 409 with both rows still present; Viewer GET 200 and writes 403; unauthenticated 401; `page=0` and `limit=101` 400.
6. Run `npm run typecheck`, `npm run lint`, and `npm run test:e2e -w @geo/api`.

## Acceptance criteria
- **Given** `GET /api/v1/categories?page=1&limit=20`, **Then** the response is `{ data, meta }` with the correct total and newest-first order ([TDR-016](../tdrs/TDR-016-server-side-pagination.md), Q4).
- **Given** a System Admin creates a category with a name and description, **Then** it is returned and appears in the list ([PRD-010](../prds/PRD-010-category-fields.md)).
- **Given** a create with only a name, **Then** `description` is `null` ([PRD-010](../prds/PRD-010-category-fields.md)).
- **Given** an empty, whitespace-only, or 201-character name, a 1001-character description, or an unknown field, **Then** the API returns 400 with field details ([TDR-011](../tdrs/TDR-011-class-validator.md), [DB-017](../DATABASE.md#db-017), Q3).
- **Given** an exact duplicate name, **Then** 409 `CATEGORY_NAME_TAKEN`; a case-different name succeeds; renaming to the same name succeeds ([PRD-011](../prds/PRD-011-category-name-uniqueness.md)).
- **Given** a delete for an unused category, **Then** 204; **Given** a category referenced by an asset, **Then** 409 `CATEGORY_IN_USE` and both rows remain ([PRD-012](../prds/PRD-012-category-deletion-guard.md)).
- **Given** a Viewer, **Then** listing succeeds and writes return 403; **Given** no session, **Then** 401 ([PRD-001](../prds/PRD-001-user-roles-and-permissions.md), [TDR-019](../tdrs/TDR-019-nestjs-guards-roles.md)).
- **Given** two users in the same agency, **Then** both see all categories because there is no tenant filter ([PRD-002](../prds/PRD-002-single-agency-data-visibility.md), [DB-001](../DATABASE.md#db-001)).

## Blockers
- [TASK-022](TASK-022-add-shared-category-api-types.md), [TASK-023](TASK-023-add-category-entity-and-repository.md), [TASK-014](TASK-014-add-jwt-auth-and-roles-guards.md), and [TASK-009](TASK-009-add-api-test-database.md) must be Done.

## Open questions
- None.

## Planning decisions
**Q2:** Should the category list endpoint be paginated?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Full list, name order | ✅ | |
| B | Paginate like assets | | ✅ |
| C | Not decided yet | | |

**Outcome:** Approved: option B chosen. `GET /categories` accepts `page` and `limit` and returns `{ data, meta }` like assets ([TDR-016](../tdrs/TDR-016-server-side-pagination.md)).

**Q3:** How should the category name handle surrounding whitespace?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Trim and reject blank | ✅ | ✅ |
| B | Keep as entered | | |
| C | Trim and allow empty | | |
| D | Not decided yet | | |

**Outcome:** Approved: option A chosen. The DTO trims `name`; empty or whitespace-only values fail validation. `description` is not trimmed by this decision.

**Q4:** What order should the category list use?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Name ascending | ✅ | |
| B | Newest first | | ✅ |
| C | Not decided yet | | |

**Outcome:** Approved: option B chosen. Order is `created_at DESC, id DESC`, implemented in [TASK-023](TASK-023-add-category-entity-and-repository.md) and exposed here.

## Spec changes
None.
