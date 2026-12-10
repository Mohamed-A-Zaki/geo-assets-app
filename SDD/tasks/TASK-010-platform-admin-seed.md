# TASK-010: Seed the Platform Admin account securely outside registration

- **Status:** Ready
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
