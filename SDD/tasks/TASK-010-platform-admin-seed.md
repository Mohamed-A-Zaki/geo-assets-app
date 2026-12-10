# TASK-010: Seed the Platform Admin account securely outside registration

- **Status:** Done
- **Date:** 2026-12-10
- **Feature:** [FEAT-001](../features/FEAT-001-organizations-and-registration.md)
- **Kind:** Build
- **Depends on:** [TASK-009](TASK-009-organizations-users-schema.md)
- **Blocked by:** None
- **Sources:** [PRD-003](../prds/PRD-003-platform-admin-provisioning.md), [PRD-001](../prds/PRD-001-user-roles-and-access-scope.md), [TDR-016](../tdrs/TDR-016-password-hashing.md), [ARCH-012](../ARCHITECTURE.md#arch-012), [DB-003](../DATABASE.md#db-003), [DB-010](../DATABASE.md#db-010)
- **Touches:** `apps/api/src/database/seeds/platform-admin.seed.ts`, `package.json`
- **Thread:** None
- **Issue:** [#22](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/22)

## What
Add an idempotent seed script that creates the single Platform Admin from environment variables with an Argon2id hashed password.

**Out of scope:** public registration ([TASK-011](TASK-011-registration-endpoint.md)); login ([FEAT-002](../features/FEAT-002-authentication-and-roles.md)).

## Why
[PRD-003](../prds/PRD-003-platform-admin-provisioning.md) forbids creating Platform Admin accounts through public registration and requires secure operational provisioning, and [PRD-001](../prds/PRD-001-user-roles-and-access-scope.md) fixes the `PLATFORM_ADMIN` role. [TDR-016](../tdrs/TDR-016-password-hashing.md) requires Argon2id.

## How
1. Create `apps/api/src/database/seeds/platform-admin.seed.ts` reading `PLATFORM_ADMIN_EMAIL`, `PLATFORM_ADMIN_PASSWORD`, and `PLATFORM_ADMIN_NAME` from the environment.
2. Validate the password against [PRD-010](../prds/PRD-010-password-strength.md) and hash it with Argon2id ([TDR-016](../tdrs/TDR-016-password-hashing.md)); never log the password or hash.
3. Make the seed idempotent: skip when a `PLATFORM_ADMIN` with that email already exists.
4. Add an npm script `db:seed:platform-admin` and document it in the README.
5. Run it twice against the [TASK-005](TASK-005-local-infrastructure.md) database and confirm a single account.

## Acceptance criteria
- **Given** valid seed environment variables, **When** the script runs, **Then** exactly one `PLATFORM_ADMIN` exists with an Argon2id `password_hash`.
- **Given** the seed already ran, **When** it runs again, **Then** it makes no duplicate and exits successfully.
- **Given** the required variables are missing, **When** it runs, **Then** it fails without creating a default-credential account.

## Blockers
- None.

## Open questions
- None.

## Planning decisions
Fully determined by the Approved specs listed in Sources; no options were offered.

## Spec changes
None.

## Implementation record

- **Started:** 2026-12-10
- **Finished:** 2026-12-10
- **Result:** Done (idempotent Platform Admin seed with Argon2id hashing, password-strength validation, and safe environment handling verified against PostGIS)

### Files
| Path | Change | Purpose |
|---|---|---|
| `apps/api/src/database/seeds/platform-admin.seed.ts` | Created | Reads the seed environment variables, validates the password, hashes it with Argon2id, and inserts one organization-less `PLATFORM_ADMIN`; skips an existing account with the same email. |
| `apps/api/package.json` | Modified | Added `argon2` and the `db:seed:platform-admin` script (builds the API, then runs the compiled seed with the root `.env` when present). |
| `package.json` | Modified | Added the root `db:seed:platform-admin` script that delegates to `@geo/api`. |
| `README.md` | Modified | Documented the required environment variables, password rule, and seed command under “Platform Admin seed”. |
| `.env.example` | Modified | Added placeholder `PLATFORM_ADMIN_*` variables for local provisioning. |

### Verification
| # | Acceptance criterion | Check | Result |
|---|---|---|---|
| 1 | Given valid seed environment variables, When the script runs, Then exactly one `PLATFORM_ADMIN` exists with an Argon2id `password_hash` | Ran `npm run db:seed:platform-admin` with all three variables. psql showed one row with role `PLATFORM_ADMIN`, `organization_id` NULL, `password_hash` beginning `$argon2id$`, and `platform_admin_count = 1`; `argon2.verify` returned `true` for the seed password. | Pass |
| 2 | Given the seed already ran, When it runs again, Then it makes no duplicate and exits successfully | Ran the same command a second time; it logged “already exists; skipped” and exited 0. A third run with the email in uppercase also skipped it. | Pass |
| 3 | Given the required variables are missing, When it runs, Then it fails without creating a default-credential account | With no `PLATFORM_ADMIN_*` variables set, the script exited 1 with “Missing required environment variable: PLATFORM_ADMIN_NAME” before opening a connection. A weak password also exited 1 with the password-rule message and no row. | Pass |

Additional checks: the seed never prints the password or hash; only the email and created/skipped result are logged. The temporary verification account was deleted afterward, leaving `platform_admin_count = 0` so no test credential remains in the database.

Commands run: `npm install argon2 -w @geo/api`, `npm run db:seed:platform-admin` (missing variables, weak password, first valid run, second valid run, uppercase-email run), `npm run build`, `npm run typecheck`, `npm run lint`, psql row/count checks, and an `argon2.verify` check. All expected results passed.

### Deviations
- The API script builds before running, and uses `node --env-file-if-exists=../../.env` so a local run from the workspace picks up the repository-root `.env` (host database port 5433) while Docker runs keep their injected environment.
- The idempotency check is case-insensitive, matching the database's user-email uniqueness rule; the inserted email is normalized to lowercase.
- Argon2id uses explicit OWASP parameters (`memoryCost` 19456 KiB, `timeCost` 2, `parallelism` 1); the parameters are stored in the hash by `argon2`.

### Follow-ups
- Reuse the password-strength rule from this seed in [TASK-011](TASK-011-registration-endpoint.md) so registration and provisioning cannot diverge.
- Playwright UI/report output (`apps/web/playwright-report`, `apps/web/test-results`) is generated and gitignored but still scanned by ESLint; add those paths to the ESLint ignores in a Fix task so root `lint` stays clean after running the E2E UI.
