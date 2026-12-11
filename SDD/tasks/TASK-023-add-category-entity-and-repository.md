# TASK-023: Add the category entity and repository

- **Status:** Blocked
- **Date:** 2026-12-10
- **Feature:** [FEAT-002](../features/FEAT-002-asset-categories.md)
- **Kind:** Build
- **Depends on:** [TASK-008](TASK-008-add-asset-database-migration.md)
- **Blocked by:** [TASK-008](TASK-008-add-asset-database-migration.md) (Done)
- **Sources:** [PRD-010](../prds/PRD-010-category-fields.md), [PRD-012](../prds/PRD-012-category-deletion-guard.md), [TDR-014](../tdrs/TDR-014-typeorm-migrations.md), [TDR-016](../tdrs/TDR-016-server-side-pagination.md), [DB-001](../DATABASE.md#db-001), [DB-004](../DATABASE.md#db-004), [DB-007](../DATABASE.md#db-007), [DB-010](../DATABASE.md#db-010), [DB-017](../DATABASE.md#db-017), [ARCH-012](../ARCHITECTURE.md#arch-012), [ARCH-017](../ARCHITECTURE.md#arch-017), [ARCH-018](../ARCHITECTURE.md#arch-018)
- **Touches:** apps/api/src/modules/categories/entities/category.entity.ts, apps/api/src/modules/categories/categories.repository.ts, apps/api/src/modules/categories/categories.module.ts, apps/api/src/modules/categories/index.ts, apps/api/src/modules/categories/entities/category.entity.spec.ts, apps/api/src/modules/categories/categories.repository.spec.ts, apps/api/src/app.module.ts
- **Thread:** None
- **Issue:** [#62](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/62)

## What
Add the TypeORM entity and repository for the existing `categories` table, and wire them into a `CategoriesModule`.

**Out of scope:** controllers, services, DTOs, and e2e tests ([TASK-024](TASK-024-add-category-crud-endpoints.md)); shared contract types ([TASK-022](TASK-022-add-shared-category-api-types.md)); the web client and screen ([TASK-025](TASK-025-add-web-category-api-and-query-hooks.md), [TASK-026](TASK-026-build-category-management-page.md)).

## Why
[DB-001](../DATABASE.md#db-001), [DB-004](../DATABASE.md#db-004), [DB-007](../DATABASE.md#db-007), [DB-010](../DATABASE.md#db-010) and [DB-017](../DATABASE.md#db-017) already define the `categories` table; [TDR-014](../tdrs/TDR-014-typeorm-migrations.md) requires a typed entity and a repository in the feature module. Without them the API cannot read or write categories, and the migration would be the only place the schema is expressed.

## How
1. Confirm the `uuid` package is available in `apps/api/package.json` ([TASK-012](TASK-012-add-auth-entities-and-repositories.md) adds it). Generate category ids with `v7()`; do not use `@PrimaryGeneratedColumn('uuid')`, which generates v4.
2. Create `entities/category.entity.ts`:
   - `@Entity({ name: 'categories' })` with `id: string` mapped by `@PrimaryColumn('uuid')`.
   - `name: string` mapped by `@Column({ type: 'text' })`. Do not add `unique: true` or a collation in the entity; the migration owns the `COLLATE "C"` unique index from [DB-004](../DATABASE.md#db-004).
   - `description: string | null` mapped by `@Column({ type: 'text', nullable: true })`.
   - `createdAt`/`updatedAt` mapped with `@CreateDateColumn`/`@UpdateDateColumn`, `type: 'timestamptz'`, `name: 'created_at'`/`'updated_at'`, matching [DB-010](../DATABASE.md#db-010).
   - `@BeforeInsert()` assigns `this.id ??= v7()`.
3. Create `categories.repository.ts` as an injectable wrapper around `Repository<CategoryEntity>`:
   - `list({ page, limit })` returns `{ rows, total }` from `findAndCount` with `order: { createdAt: 'DESC', id: 'DESC' }`, `skip: (page - 1) * limit`, `take: limit`.
   - `findById(id)`; `create(input)`; `save(entity)`; `delete(id)` returning the affected count.
   - Propagate database errors unchanged; the service owns HTTP error mapping ([TASK-024](TASK-024-add-category-crud-endpoints.md)).
4. Create `categories.module.ts` with `TypeOrmModule.forFeature([CategoryEntity])`, provide and export `CategoriesRepository`; export the module and repository from `index.ts` ([ARCH-012](../ARCHITECTURE.md#arch-012)).
5. Import `CategoriesModule` in `app.module.ts` so the auto-loaded entity registry picks it up ([TASK-005](TASK-005-add-authentication-database-migration.md)).
6. Do not create or edit a migration; the table already exists ([TASK-008](TASK-008-add-asset-database-migration.md)).
7. Unit tests: entity metadata (table and columns) and UUID v7 assignment; repository list options/order and rows+total with a stubbed TypeORM repository; a rejected delete propagates the error. Run `npm run typecheck` and `npm test -w @geo/api`.

## Acceptance criteria
- **Given** the TypeORM metadata, **Then** `CategoryEntity` maps to `categories` with `id`, `name`, `description`, `created_at`, and `updated_at` ([DB-001](../DATABASE.md#db-001), [DB-010](../DATABASE.md#db-010)).
- **Given** a new category without an id, **When** it is inserted, **Then** its id is a UUID v7 ([DB-002](../DATABASE.md#db-002)).
- **Given** `list({ page: 2, limit: 20 })`, **Then** the repository orders by `created_at DESC, id DESC`, skips 20, takes 20, and returns rows plus the total ([TDR-016](../tdrs/TDR-016-server-side-pagination.md)).
- **Given** a category referenced by an asset, **When** `delete` runs, **Then** the repository does not swallow the database error ([DB-007](../DATABASE.md#db-007)).
- **Given** the API workspace, **When** `npm run typecheck` and `npm test -w @geo/api` run, **Then** both pass.

## Blockers
- [TASK-008](TASK-008-add-asset-database-migration.md) must be Done.

## Open questions
- None.

## Planning decisions
**Q4:** What order should the category list use?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Name ascending | ✅ | |
| B | Newest first | | ✅ |
| C | Not decided yet | | |

**Outcome:** Approved: option B chosen. The repository orders by `created_at DESC, id DESC` so equal timestamps stay deterministic; the API serves this order in [TASK-024](TASK-024-add-category-crud-endpoints.md).

## Spec changes
None.
