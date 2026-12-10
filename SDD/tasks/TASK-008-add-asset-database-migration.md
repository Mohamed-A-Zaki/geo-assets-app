# TASK-008: Create the category and asset database migration

- **Status:** Blocked
- **Date:** 2026-12-10
- **Feature:** None (project-wide)
- **Kind:** Build
- **Depends on:** [TASK-005](TASK-005-add-authentication-database-migration.md)
- **Blocked by:** [TASK-005](TASK-005-add-authentication-database-migration.md)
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
