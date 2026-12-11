# TASK-016: Add the first-admin seed

- **Status:** Done
- **Date:** 2026-12-10
- **Feature:** [FEAT-001](../features/FEAT-001-authentication-and-roles.md)
- **Kind:** Build
- **Depends on:** [TASK-012](TASK-012-add-auth-entities-and-repositories.md), [TASK-013](TASK-013-add-session-endpoints-with-jwt-cookies.md), [TASK-009](TASK-009-add-api-test-database.md)
- **Blocked by:** None
- **Sources:** [PRD-006](../prds/PRD-006-system-admin-manages-accounts.md), [TDR-014](../tdrs/TDR-014-typeorm-migrations.md), [TDR-018](../tdrs/TDR-018-argon2id-password-hashing.md), [TDR-025](../tdrs/TDR-025-backend-testing.md), [DB-002](../DATABASE.md#db-002), [DB-003](../DATABASE.md#db-003), [DB-005](../DATABASE.md#db-005), [DB-016](../DATABASE.md#db-016), [DB-018](../DATABASE.md#db-018), [ARCH-020](../ARCHITECTURE.md#arch-020), [ARCH-029](../ARCHITECTURE.md#arch-029)
- **Touches:** apps/api/src/database/seeds/seed-first-admin.ts, apps/api/package.json, .env.example
- **Thread:** None
- **Issue:** [#55](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/55)

## What
Add a one-time seed script that creates the first System Admin account from environment variables.

**Out of scope:** The users table migration ([TASK-005](TASK-005-add-authentication-database-migration.md)); account management endpoints ([TASK-015](TASK-015-add-account-management-endpoints.md)); and any account data committed to a migration ([DB-016](../DATABASE.md#db-016)).

## Why
[PRD-006](../prds/PRD-006-system-admin-manages-accounts.md) states that at least one System Admin must exist when the system is set up, and [DB-016](../DATABASE.md#db-016) decides that the first System Admin is created by a one-time setup script reading the email and password from environment variables, with no account data committed in a migration. [ARCH-020](../ARCHITECTURE.md#arch-020) places the seed in `apps/api/src/database/seeds/`.

## How
1. Create `apps/api/src/database/seeds/seed-first-admin.ts` that loads the repository-root `.env`, reads `SEED_ADMIN_EMAIL` and `SEED_ADMIN_PASSWORD` from the environment, and exits with a clear error when either is missing or the password is shorter than 8 characters ([PRD-008](../prds/PRD-008-password-minimum-length.md)).
2. Reuse the compiled TypeORM data source from `apps/api/src/database/data-source.ts` ([TASK-005](TASK-005-add-authentication-database-migration.md)) to insert one `users` row with `role = 'system_admin'`, `status = 'active'`, `language = 'ar'`, an application-generated UUID v7 ([DB-002](../DATABASE.md#db-002)), and an Argon2id password hash ([TDR-018](../tdrs/TDR-018-argon2id-password-hashing.md)).
3. Make the seed idempotent: if a user with the exact `SEED_ADMIN_EMAIL` already exists ([DB-003](../DATABASE.md#db-003)), log that it is skipped and change nothing. Never log the password or the hash.
4. Add a `db:seed` script to `apps/api/package.json` that builds first and runs the compiled seed, matching the `db:migrate` pattern from [TASK-005](TASK-005-add-authentication-database-migration.md), for example `npm run build && node dist/database/seeds/seed-first-admin.js`.
5. Document `SEED_ADMIN_EMAIL` and `SEED_ADMIN_PASSWORD` in `.env.example` as setup-only values with placeholder text; commit no real credentials ([DB-016](../DATABASE.md#db-016)).
6. Verify against the test database ([TASK-009](TASK-009-add-api-test-database.md)) that the first run creates the admin, a second run is a no-op, and the seeded account signs in through `POST /api/v1/auth/sign-in`; run `npm run typecheck` and `npm run db:seed -w @geo/api` twice.

## Acceptance criteria
- **Given** a migrated database and `SEED_ADMIN_EMAIL` plus `SEED_ADMIN_PASSWORD` set, **When** `npm run db:seed -w @geo/api` runs, **Then** exactly one `system_admin` `active` account exists with the given email and an Argon2id hash, never a plaintext password ([DB-016](../DATABASE.md#db-016), [TDR-018](../tdrs/TDR-018-argon2id-password-hashing.md)).
- **Given** the seed has already run, **When** it runs again with the same email, **Then** no duplicate row is created and the existing password and role are unchanged.
- **Given** a missing `SEED_ADMIN_EMAIL` or `SEED_ADMIN_PASSWORD`, **When** the seed runs, **Then** it exits with a clear error and creates no account.
- **Given** the seeded account, **When** it signs in with the configured email and password, **Then** sign-in succeeds with the `system_admin` role.
- **Given** the repository, **When** it is searched, **Then** no real admin email or password is committed and only placeholders exist in `.env.example` ([DB-016](../DATABASE.md#db-016)).

## Blockers
- [TASK-012](TASK-012-add-auth-entities-and-repositories.md), [TASK-013](TASK-013-add-session-endpoints-with-jwt-cookies.md), and [TASK-009](TASK-009-add-api-test-database.md) must be Done.

## Open questions
- None.

## Planning decisions
**Q1:** Which environment variables and command should run the first-admin seed ([DB-016](../DATABASE.md#db-016))?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD`, `npm run db:seed -w @geo/api` | ✅ | ✅ |
| B | `ADMIN_EMAIL` / `ADMIN_PASSWORD`, `npm run db:seed -w @geo/api` | | |
| C | Not decided yet | | |

**Outcome:** Approved: option A chosen.

## Spec changes
None.

## Implementation record

- **Started:** 2026-12-11
- **Finished:** 2026-12-11
- **Result:** Done

### Files
| Path | Change | Purpose |
|---|---|---|
| apps/api/src/database/seeds/seed-first-admin.ts | Created | Reads `SEED_ADMIN_EMAIL`/`SEED_ADMIN_PASSWORD`, validates them, inserts one System Admin with a UUID v7 and Argon2id hash, and skips when the email exists |
| apps/api/package.json | Updated | Added `db:seed`, which builds then runs the compiled seed |
| .env.example | Updated | Documents the setup-only seed variables with placeholder values |

### Verification
| # | Acceptance criterion | Check | Result |
|---|---|---|---|
| 1 | First run creates exactly one active `system_admin` with the email and an Argon2id hash | Ran migrations and `db:seed` on a disposable PostGIS 17 database; one `users` row existed with `role = system_admin`, `status = active`, `language = ar`, a version-7 UUID, and a `$argon2id$v=19$m=19456,t=2,p=1$` hash; the plaintext password did not appear anywhere in the row | Pass |
| 2 | Second run with the same email creates no duplicate and changes nothing | Ran `db:seed` again: logged `Skipped: an account with email admin@example.com already exists.`; user count stayed 1 and the id, hash, role, status, and language were unchanged | Pass |
| 3 | Missing email or password exits with a clear error and creates no account | Ran with each variable unset and with a 5-character password: each printed a specific `[db:seed]` message and exited with code 1; user count stayed 1 | Pass |
| 4 | The seeded account signs in with the `system_admin` role | Booted the compiled Nest app in-process and sent `POST /api/v1/auth/sign-in` with the CSRF header: returned 200 with the seeded user (`role = system_admin`) and set `access_token` and `refresh_token` cookies | Pass |
| 5 | No real admin credentials are committed and `.env.example` holds only placeholders | `.env.example` contains only `admin@example.com` and `change-me-at-least-8-characters`; `.gitignore` ignores `.env` and `.env.*` but keeps `!.env.example` | Pass |

`npm run typecheck -w @geo/api`, `npm run lint -w @geo/api`, and `npm run build -w @geo/api` passed; the build produced `dist/database/seeds/seed-first-admin.js`.

### Deviations
- The seed uses `AppDataSource.query` with raw SQL instead of the `User` entity and the auth module's UUID helper, because the ESLint `boundaries` rule forbids `api-database` from importing `api-module`.
- The seed does not load `.env` itself; `data-source.ts` already loads the repository-root `.env` on import, and dotenv does not override variables supplied inline, so environment overrides win.
- Verification used a disposable `postgis/postgis:17-3.7` container on port 55436 (not the shared 5432) and exercised sign-in through supertest against the compiled app rather than a listening server.

### Follow-ups
- None.
