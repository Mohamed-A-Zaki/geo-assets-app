# TASK-009: Add a dedicated API test database

- **Status:** Blocked
- **Date:** 2026-12-10
- **Feature:** None (project-wide)
- **Kind:** Build
- **Depends on:** [TASK-008](TASK-008-add-asset-database-migration.md)
- **Blocked by:** [TASK-008](TASK-008-add-asset-database-migration.md)
- **Sources:** [TDR-024](../tdrs/TDR-024-frontend-testing.md), [TDR-013](../tdrs/TDR-013-postgresql-postgis.md), [TDR-014](../tdrs/TDR-014-typeorm-migrations.md), [DB-001](../DATABASE.md#db-001), [ARCH-019](../ARCHITECTURE.md#arch-019)
- **Touches:** apps/api/test/, apps/api/vitest.config.ts
- **Thread:** None
- **Issue:** [#48](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/48)

## What
Create an isolated `geoassets_test` database that API integration tests use and reset between tests.

**Out of scope:** Feature integration tests (their feature tasks), production database provisioning, and CI database services (CI is deferred).

## Why
[TDR-024](../tdrs/TDR-024-frontend-testing.md) requires real PostgreSQL integration tests, and the current API test runs only a module smoke test with no database. Running feature tests against the development database would corrupt local data and make results order-dependent, so the tests need a dedicated database that is migrated and truncated.

## How
1. Add `apps/api/test/setup/setup-env.ts`: load the repository-root `.env`, set `NODE_ENV=test`, and set `DATABASE_NAME=geoassets_test` (allow `TEST_DATABASE_NAME` to override). Register it as a Vitest `setupFiles` entry so it runs before any test module imports the data source.
2. Add `apps/api/test/setup/global-setup.ts`: load the root `.env`, connect with `pg` to the maintenance `postgres` database, and create `geoassets_test` when missing (`SELECT 1 FROM pg_database WHERE datname = $1`, then `CREATE DATABASE "geoassets_test"`). Throw a clear error that names the host/port and suggests `docker compose up -d db` when the server is unreachable or the role lacks `CREATEDB`.
3. In the same global setup, build a `DataSource` with `createDatabaseOptions` pointed at `geoassets_test` and run `migrationsRun: true` (or `dataSource.runMigrations()`); close it in the returned teardown. Do not reuse the app's `AppDataSource` singleton because its name is read from the environment at import time.
4. Add `apps/api/test/setup/database.ts` exporting `resetTestDatabase()` that runs `TRUNCATE TABLE assets, categories, refresh_tokens, users, asset_number_counters RESTART IDENTITY CASCADE` against the test data source. Export a lazily initialized test `DataSource` for feature tests to reuse.
5. Update `apps/api/vitest.config.ts`: add `globalSetup`, `setupFiles`, `fileParallelism: false`, and a test timeout that covers migrations. Keep the existing include patterns.
6. Add `apps/api/test/database.e2e.test.ts` that asserts the connection database is `geoassets_test`, the five tables exist, and `resetTestDatabase()` clears inserted rows from `categories` and `asset_number_counters`.
7. Run `npm run test:e2e -w @geo/api` with the PostGIS container up; verify the test also fails with the documented message when the database is stopped, then restore it.

## Acceptance criteria
- **Given** the PostGIS container and root `.env`, **When** `npm run test:e2e -w @geo/api` runs, **Then** `geoassets_test` is created if missing, all migrations run, and the database test passes.
- **Given** an existing `geoassets_test`, **When** the suite starts again, **Then** creation is skipped and migrations report no pending work.
- **Given** rows in `categories` and `asset_number_counters`, **When** `resetTestDatabase()` runs, **Then** both tables are empty and any test-created assets/users/refresh tokens are also cleared.
- **Given** the database is stopped, **When** the suite starts, **Then** it fails with a message naming the host/port and the `docker compose up -d db` remedy instead of a timeout or an opaque driver error.
- **Given** the test suite, **Then** it never writes to the development `geoassets` database.

## Blockers
- [TASK-008](TASK-008-add-asset-database-migration.md) must be Done (the second migration must exist before the test database is migrated).

## Open questions
- None.

## Planning decisions
**Q1:** Which database should API integration tests use?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Dedicated `geoassets_test` database on the same PostGIS container | ✅ | ✅ |
| B | The development `geoassets` database | | |
| C | Testcontainers-managed PostgreSQL | | |
| D | Not decided yet | | |

**Outcome:** Approved: option A chosen. Tests create the database from the maintenance connection, migrate it, and truncate between tests.

## Spec changes
None.
