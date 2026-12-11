# TASK-009: Add a dedicated API test database

- **Status:** Done
- **Date:** 2026-12-10
- **Feature:** None (project-wide)
- **Kind:** Build
- **Depends on:** [TASK-008](TASK-008-add-asset-database-migration.md)
- **Blocked by:** None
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

## Implementation record

- **Started:** 2026-12-11
- **Finished:** 2026-12-11
- **Result:** Done

### Files
| Path | Change | Purpose |
|---|---|---|
| apps/api/test/setup/test-config.ts | Created | Loads the root `.env`, pins `DATABASE_NAME` to the test database, and builds `DataSource` options pointed at it |
| apps/api/test/setup/setup-env.ts | Created | Vitest `setupFiles` entry that runs `loadTestEnvironment()` before test modules import the app |
| apps/api/test/setup/global-setup.ts | Created | Creates `geoassets_test` when missing, runs migrations, and closes the data source |
| apps/api/test/setup/database.ts | Created | Exports the lazily initialized worker data source and `resetTestDatabase()` |
| apps/api/test/database.e2e.test.ts | Created | Asserts the connection database, the five tables, and that reset empties them |
| apps/api/vitest.config.ts | Updated | Adds `globalSetup`, `setupFiles`, `fileParallelism: false`, and 30s timeouts |

### Verification
Verified against a temporary `postgis/postgis:17-3.7` container on port 55435 (user `geoassets`, dev database `geoassets`, with a sentinel `dev_probe` row).

| # | Acceptance criterion | Check | Result |
|---|---|---|---|
| 1 | `test:e2e` creates `geoassets_test` if missing, runs all migrations, and the database test passes | First run created the database and applied `InitialAuthSchema1720000000000` + `AssetSchema1720000001000`; 5 files / 14 tests passed | Pass |
| 2 | An existing `geoassets_test` skips creation and reports no pending migrations | Second run passed and the `migrations` table still held exactly 2 rows | Pass |
| 3 | `resetTestDatabase()` empties `categories`/`asset_number_counters` and clears any created assets/users/tokens | Test inserts a category and a counter, resets, then asserts all five tables have `count = 0` | Pass |
| 4 | A stopped database fails with a message naming the host/port and the `docker compose up -d db` remedy | With the container stopped, the suite failed with `Cannot reach the PostgreSQL test server at localhost:55435. Start it with: docker compose up -d db` | Pass |
| 5 | The suite never writes to the development `geoassets` database | After both runs, `geoassets` still had `dev_probe = 1` row and no `categories` table; only `geoassets_test` was migrated | Pass |

Typecheck, lint, and build for `@geo/api` passed. The container and temporary scripts were removed afterwards.

### Deviations
- The test data source overrides the migrations glob to `migrations/[0-9]*{.ts,.js}`: the source folder also contains `*.test.ts`, which TypeORM's default `migrations/*{.ts,.js}` glob imported as migrations. `database-options.ts` was left unchanged (outside this task's Touches); production `dist` has no test files, so it is unaffected there.
- Because the setup is registered on the shared `vitest.config.ts`, `npm test` also runs the global setup and now needs the PostGIS server; `test:e2e` is the documented path.

### Follow-ups
- Split the e2e global setup into its own config if unit tests must run without a database.
- Consider excluding `*.test.ts` from the `createDatabaseOptions` migrations glob so in-process `AppModule` tests can also run migrations safely.
