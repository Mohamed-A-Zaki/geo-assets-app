# TASK-005: Create the authentication database migration

- **Status:** Done
- **Date:** 2026-12-10
- **Feature:** None (project-wide)
- **Kind:** Build
- **Depends on:** None
- **Blocked by:** None
- **Sources:** [TDR-013](../tdrs/TDR-013-postgresql-postgis.md), [TDR-014](../tdrs/TDR-014-typeorm-migrations.md), [TDR-023](../tdrs/TDR-023-docker-compose-local.md), [DB-001](../DATABASE.md#db-001), [DB-002](../DATABASE.md#db-002), [DB-003](../DATABASE.md#db-003), [DB-005](../DATABASE.md#db-005), [DB-010](../DATABASE.md#db-010), [DB-015](../DATABASE.md#db-015), [DB-018](../DATABASE.md#db-018), [ARCH-019](../ARCHITECTURE.md#arch-019)
- **Touches:** apps/api/src/database/migrations/, apps/api/src/database/data-source.ts, apps/api/package.json
- **Thread:** None
- **Issue:** [#44](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/44)

## What
Create the first versioned migration for the authentication tables.

**Out of scope:** The category and asset tables ([TASK-008](TASK-008-add-asset-database-migration.md)), the first-admin seed ([FEAT-001](../features/FEAT-001-authentication-and-roles.md)), and authentication services or guards ([FEAT-001](../features/FEAT-001-authentication-and-roles.md)).

## Why
[DB-001](../DATABASE.md#db-001) and [DB-003](../DATABASE.md#db-003) define `users`, and [DB-015](../DATABASE.md#db-015) defines `refresh_tokens`. [TDR-013](../tdrs/TDR-013-postgresql-postgis.md) and [TDR-014](../tdrs/TDR-014-typeorm-migrations.md) require PostGIS and versioned TypeORM migrations, while [ARCH-019](../ARCHITECTURE.md#arch-019) places migrations centrally. Without this task, the authentication feature would have no place to store accounts or refresh tokens.

## How
1. Add a timestamped migration under `apps/api/src/database/migrations/` (for example `1720000000000-initial-auth-schema.ts`) implementing `MigrationInterface` with `up` and `down`.
2. In `up`, run `CREATE EXTENSION IF NOT EXISTS postgis;` and `CREATE EXTENSION IF NOT EXISTS pg_trgm;`, then create the `user_role` enum (`system_admin`, `viewer`) and the `user_status` enum (`active`, `deactivated`).
3. Create `users` exactly as `SDD/DATABASE.md`: uuid primary key (application-generated), `email text COLLATE "C" NOT NULL UNIQUE CHECK (char_length(email) BETWEEN 1 AND 254)`, `password_hash text NOT NULL`, `role user_role NOT NULL`, `status user_status NOT NULL DEFAULT 'active'`, `language varchar(2) NOT NULL DEFAULT 'ar' CHECK (language IN ('ar', 'en'))`, `created_at timestamptz NOT NULL DEFAULT now()`, and `updated_at timestamptz NOT NULL DEFAULT now()`; add `idx_users_status`.
4. Create `refresh_tokens`: uuid primary key, `user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE`, `token_hash text NOT NULL UNIQUE`, `family_id uuid NOT NULL`, `replaced_by_id uuid NULL REFERENCES refresh_tokens(id) ON DELETE SET NULL`, `expires_at timestamptz NOT NULL`, `revoked_at timestamptz NULL`, and `created_at timestamptz NOT NULL DEFAULT now()`; add `idx_refresh_tokens_user_id`, `idx_refresh_tokens_family_id`, and `idx_refresh_tokens_expires_at`.
5. In `down`, drop `refresh_tokens`, `users`, the two enum types, and the `pg_trgm` extension in that order; do not drop `postgis` because the asset table will use it.
6. Update `apps/api/src/database/data-source.ts` to load the repository-root `.env` from both `src/database` and `dist/database` (resolve `../../../.env` from `import.meta.dirname`) so the CLI works from `apps/api` without duplicating credentials.
7. Add `db:migrate`, `db:revert`, and `db:show` scripts to `apps/api/package.json`. Each script builds first and then runs the compiled data source, for example `npm run build && typeorm migration:run -d dist/database/data-source.js`; use the matching `migration:revert` and `migration:show` commands. Keep `synchronize: false`.
8. Add a migration test or a documented SQL verification for the case-sensitive email unique constraint, the refresh-token cascade, the self-referencing `replaced_by_id`, and idempotent re-runs.

## Acceptance criteria
- **Given** an empty PostGIS database, **When** the migration runs, **Then** `users`, `refresh_tokens`, `user_role`, and `user_status` exist with the listed columns, defaults, and indexes.
- **Given** the migration has run, **When** the same email is inserted twice with different letter case, **Then** both rows are accepted; when the exact same email is inserted twice, **Then** the unique constraint rejects it.
- **Given** a user row, **When** it is deleted, **Then** its refresh tokens cascade; given a replaced token, **When** the replacement is deleted, **Then** `replaced_by_id` becomes NULL.
- **Given** the migration has already run, **When** `db:migrate` runs again, **Then** it reports no pending migrations.
- **Given** `db:revert`, **Then** the auth tables and enums are removed without dropping the PostGIS extension.

## Blockers
- None.

## Open questions
- None.

## Planning decisions
**Q1:** Which database tables should the foundation migrations create now?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | All five tables now, in two migrations | ✅ | ✅ |
| B | Auth tables only; feature tables later | | |
| C | One migration for all five tables | | |
| D | Not decided yet | | |

**Outcome:** Approved: option A chosen. This task owns the first migration; [TASK-008](TASK-008-add-asset-database-migration.md) owns the second.

## Spec changes
None.

## Implementation record

- **Started:** 2026-12-10
- **Finished:** 2026-12-11
- **Result:** Done

### Files
| Path | Change | Purpose |
|---|---|---|
| apps/api/src/database/migrations/1720000000000-initial-auth-schema.ts | Created | `up`/`down` for extensions, enums, `users`, `refresh_tokens`, indexes (How steps 1–5) |
| apps/api/src/database/migrations/initial-auth-schema.test.ts | Created | SQL-structure test capturing the executed queries (How step 8) |
| apps/api/src/database/data-source.ts | Updated | Load the repository-root `.env` from both `src` and `dist` (How step 6) |
| apps/api/package.json | Updated | `db:migrate`, `db:revert`, `db:show` scripts; `synchronize: false` kept (How step 7) |

### Verification
Verified against a fresh `postgis/postgis:17-3.7` container (user `geoassets`, db `geoassets`, exposed on a temporary port) with `DATABASE_*` overrides, then the container was removed.

| # | Acceptance criterion | Check | Result |
|---|---|---|---|
| 1 | On an empty PostGIS DB, migrations create `users`, `refresh_tokens`, `user_role`, `user_status` with the listed columns, defaults, and indexes | `db:migrate` succeeded; catalog check: extensions `postgis 3.7.0` + `pg_trgm 1.6`; enums `system_admin,viewer` / `active,deactivated`; `users.email` = `text NOT NULL COLLATE "C"`; defaults `status='active'`, `language='ar'`, `created_at`/`updated_at` = `now()`; indexes `idx_users_status`, `idx_refresh_tokens_user_id/_family_id/_expires_at`, unique `users_email_key` and `refresh_tokens_token_hash_key` | Pass |
| 2 | Different-case emails are both accepted; the exact duplicate is rejected | Inserted `Case@Test.com` and `case@test.com` (both present); the exact duplicate raised `23505` | Pass |
| 3 | Deleting a user cascades its refresh tokens; deleting a replaced token sets `replaced_by_id` to NULL | Deleted the user → token count 0; inserted `T2.replaced_by_id = T1`, deleted `T1` → `T2.replaced_by_id` is `NULL`; FK definitions confirm `ON DELETE CASCADE` and `ON DELETE SET NULL` | Pass |
| 4 | Re-running `db:migrate` reports no pending migrations | `db:migrate` printed `No migrations are pending` | Pass |
| 5 | `db:revert` removes the auth tables and enums without dropping PostGIS | `db:revert` dropped `refresh_tokens`, `users`, `user_status`, `user_role`, `pg_trgm`; post-check: only `postgis` remains, `migrations` empty | Pass |

Also: `npm run typecheck --workspace @geo/api`, `npm run test --workspace @geo/api` (2 files / 4 tests), `npm run build --workspace @geo/api`, and `npm run lint --workspace @geo/api` all passed.

### Deviations
- The How said to resolve `../../../.env` from `import.meta.dirname`, but that lands on `apps/.env`. The data source resolves `../../../../.env` (four levels) so both `src/database` and `dist/database` reach the repository root `.env`. The code comment records this.

### Follow-ups
- The `geoassets-task005-db` throwaway container (db `geoassets_check`, port 55432) was removed; the task was independently re-verified on 2026-12-11 with the same migration and revert checks.
- Docker Desktop was started on this machine for the live check and left running.
- [TASK-009](TASK-009-add-api-test-database.md) adds the shared test-DB/CI path; the SQL unit test stays as the fast check.
