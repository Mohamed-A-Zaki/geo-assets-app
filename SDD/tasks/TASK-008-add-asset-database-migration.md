# TASK-008: Create the category and asset database migration

- **Status:** Done
- **Date:** 2026-12-10
- **Feature:** None (project-wide)
- **Kind:** Build
- **Depends on:** [TASK-005](TASK-005-add-authentication-database-migration.md)
- **Blocked by:** None
- **Sources:** [TDR-013](../tdrs/TDR-013-postgresql-postgis.md), [TDR-014](../tdrs/TDR-014-typeorm-migrations.md), [TDR-015](../tdrs/TDR-015-year-based-asset-number.md), [TDR-016](../tdrs/TDR-016-server-side-pagination.md), [DB-001](../DATABASE.md#db-001), [DB-004](../DATABASE.md#db-004), [DB-006](../DATABASE.md#db-006), [DB-007](../DATABASE.md#db-007), [DB-008](../DATABASE.md#db-008), [DB-009](../DATABASE.md#db-009), [DB-010](../DATABASE.md#db-010), [DB-011](../DATABASE.md#db-011), [DB-012](../DATABASE.md#db-012), [DB-017](../DATABASE.md#db-017)
- **Touches:** apps/api/src/database/migrations/
- **Thread:** None
- **Issue:** [#47](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/47)

## What
Create the second versioned migration for categories, assets, and the asset-number counter.

**Out of scope:** Asset CRUD, number allocation code, image storage, and dashboard queries (their feature tasks).

## Why
[DB-001](../DATABASE.md#db-001) defines `categories`, `assets`, and `asset_number_counters`; [TDR-013](../tdrs/TDR-013-postgresql-postgis.md) and [TDR-015](../tdrs/TDR-015-year-based-asset-number.md) require PostGIS geography, trigram search, and a per-year counter. Without this migration, the category and asset features have no schema, and the search and map indexes would be missing.

## How
1. Add a second timestamped migration under `apps/api/src/database/migrations/` that depends on the auth migration order; do not edit the first migration.
2. In `up`, create the `asset_status` enum (`good`, `needs_maintenance`, `out_of_service`).
3. Create `categories` exactly as `SDD/DATABASE.md`: uuid primary key, `name text COLLATE "C" NOT NULL UNIQUE CHECK (char_length(name) BETWEEN 1 AND 200)`, nullable `description text CHECK (description IS NULL OR char_length(description) <= 1000)`, `created_at timestamptz NOT NULL DEFAULT now()`, and `updated_at timestamptz NOT NULL DEFAULT now()`.
4. Create `assets`: uuid primary key, `asset_number varchar(20) NOT NULL UNIQUE CHECK (asset_number ~ '^AST-[0-9]{4}-[0-9]{6,}$')`, `name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 200)`, `category_id uuid NOT NULL REFERENCES categories(id) ON DELETE RESTRICT`, `status asset_status NOT NULL`, `location geography(Point, 4326) NOT NULL`, `notes text NULL CHECK (notes IS NULL OR char_length(notes) <= 2000)`, `image_key text NULL CHECK (image_key IS NULL OR char_length(image_key) <= 500)`, `registered_at timestamptz NOT NULL DEFAULT now()`, `created_at timestamptz NOT NULL DEFAULT now()`, and `updated_at timestamptz NOT NULL DEFAULT now()`.
5. Add `idx_assets_location` GIST on `location`, `idx_assets_category_id`, `idx_assets_status`, `idx_assets_status_category` on (`status`, `category_id`), `idx_assets_registered_at` on `registered_at DESC`, `idx_assets_name_trgm` GIN on `name gin_trgm_ops`, and `idx_assets_number_trgm` GIN on `asset_number gin_trgm_ops`.
6. Create `asset_number_counters`: `year integer PRIMARY KEY`, `last_value bigint NOT NULL DEFAULT 0 CHECK (last_value >= 0)`, `updated_at timestamptz NOT NULL DEFAULT now()`.
7. In `down`, drop `assets`, `categories`, `asset_number_counters`, and the `asset_status` type in dependency order.
8. Add a migration test or documented SQL verification for the restrict delete, the regex check, the geography type, the GIST/trigram indexes, and the counter default.

## Acceptance criteria
- **Given** the auth migration has run, **When** this migration runs, **Then** `categories`, `assets`, `asset_number_counters`, and `asset_status` exist with the listed columns, defaults, and indexes.
- **Given** a category referenced by an asset, **When** the category is deleted, **Then** the restrict constraint rejects it.
- **Given** an invalid asset number such as `AST-26-1`, **When** inserted, **Then** the check constraint rejects it; `AST-2026-000001` is accepted.
- **Given** an insert into `assets`, **When** `location` uses `POINT(lng lat)`, **Then** it is stored as `geography(Point,4326)` and the GIST index serves `ST_DWithin(location, point, 50)`.
- **Given** a name or number search, **Then** the trigram indexes are used; given a new counter year, **Then** `last_value` starts at 0.
- **Given** `db:revert`, **Then** this migration removes only its tables and enum, leaving the auth tables intact.

## Blockers
- [TASK-005](TASK-005-add-authentication-database-migration.md) must be Done (it creates the extensions, `users`, and the migration order).

## Open questions
- None.

## Planning decisions
This task follows the same scope choice as [TASK-005](TASK-005-add-authentication-database-migration.md) Q1 option A: all five tables now, with this task owning the second migration.

## Spec changes
None.

## Implementation record

- **Started:** 2026-12-11
- **Finished:** 2026-12-11
- **Result:** Done

### Files
| Path | Change | Purpose |
|---|---|---|
| apps/api/src/database/migrations/1720000001000-asset-schema.ts | Created | `up`/`down` for `asset_status`, `categories`, `assets`, `asset_number_counters`, and indexes (How steps 1–7) |
| apps/api/src/database/migrations/asset-schema.test.ts | Created | SQL-structure test capturing the executed queries (How step 8) |

### Verification
Verified against a fresh `postgis/postgis:17-3.7` container: both migrations ran in order, then the behavior checks ran, then the container was removed.

| # | Acceptance criterion | Check | Result |
|---|---|---|---|
| 1 | After the auth migration, this migration creates `categories`, `assets`, `asset_number_counters`, `asset_status` with the listed columns, defaults, indexes | `db:migrate` executed both migrations; catalog check: enum `good,needs_maintenance,out_of_service`; `categories.name` = `text NOT NULL COLLATE "C"`; `assets.location` = `geography(Point,4326)`; counter `last_value` default `0`; all eight asset indexes present (`assets_asset_number_key`, `idx_assets_location` gist, `idx_assets_category_id`, `idx_assets_status`, `idx_assets_status_category`, `idx_assets_registered_at` DESC, `idx_assets_name_trgm` gin, `idx_assets_number_trgm` gin) | Pass |
| 2 | Deleting a category referenced by an asset is rejected | `delete from categories` with a referencing asset returned SQLSTATE `23503` | Pass |
| 3 | `AST-26-1` is rejected; `AST-2026-000001` is accepted | Valid insert succeeded; invalid number returned SQLSTATE `23514` | Pass |
| 4 | `POINT(lng lat)` is stored as `geography(Point,4326)` and the GIST index serves `ST_DWithin(...,50)` | Column type `geography(Point,4326)`; `EXPLAIN` (seqscan off) shows `Index Scan using idx_assets_location` with the `ST_DWithin` condition | Pass |
| 5 | Name/number searches use the trigram indexes; a new counter year starts at 0 | `EXPLAIN` shows `Bitmap Index Scan on idx_assets_name_trgm` for `name ILIKE '%tower%'` and on `idx_assets_number_trgm` for `asset_number ILIKE '%2026%'`; a year insert returned `last_value = 0` | Pass |
| 6 | `db:revert` removes only this migration's tables and enum, leaving the auth tables | Revert dropped `assets`, `categories`, `asset_number_counters`, `asset_status`; `users` and `refresh_tokens` remained, and `migrations` held only the auth row | Pass |

Also: `npm run typecheck --workspace @geo/api`, `npm run test --workspace @geo/api` (3 files / 6 tests), `npm run build --workspace @geo/api`, and `npm run lint --workspace @geo/api` all passed.

### Deviations
- None.

### Follow-ups
- [TASK-023](TASK-023-add-category-entity-and-repository.md) maps `categories`; [TASK-012](TASK-012-add-auth-entities-and-repositories.md) maps the auth tables. No entity work was done here (out of scope).
