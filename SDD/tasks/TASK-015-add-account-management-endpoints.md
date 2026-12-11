# TASK-015: Add account management endpoints

- **Status:** Done
- **Date:** 2026-12-10
- **Feature:** [FEAT-001](../features/FEAT-001-authentication-and-roles.md)
- **Kind:** Build
- **Depends on:** [TASK-014](TASK-014-add-jwt-auth-and-roles-guards.md), [TASK-011](TASK-011-add-shared-auth-and-account-types.md), [TASK-009](TASK-009-add-api-test-database.md)
- **Blocked by:** None
- **Sources:** [PRD-001](../prds/PRD-001-user-roles-and-permissions.md), [PRD-002](../prds/PRD-002-single-agency-data-visibility.md), [PRD-006](../prds/PRD-006-system-admin-manages-accounts.md), [PRD-007](../prds/PRD-007-account-email-uniqueness.md), [PRD-008](../prds/PRD-008-password-minimum-length.md), [PRD-009](../prds/PRD-009-deactivated-account-loses-access.md), [TDR-010](../tdrs/TDR-010-rest-contract-envelope.md), [TDR-011](../tdrs/TDR-011-class-validator.md), [TDR-016](../tdrs/TDR-016-server-side-pagination.md), [TDR-017](../tdrs/TDR-017-access-refresh-jwt-cookies.md), [TDR-018](../tdrs/TDR-018-argon2id-password-hashing.md), [TDR-019](../tdrs/TDR-019-nestjs-guards-roles.md), [TDR-025](../tdrs/TDR-025-backend-testing.md), [DB-003](../DATABASE.md#db-003), [DB-005](../DATABASE.md#db-005), [DB-015](../DATABASE.md#db-015), [DB-017](../DATABASE.md#db-017), [ARCH-021](../ARCHITECTURE.md#arch-021), [ARCH-031](../ARCHITECTURE.md#arch-031), [ARCH-034](../ARCHITECTURE.md#arch-034)
- **Touches:** apps/api/src/modules/auth/users.controller.ts, apps/api/src/modules/auth/users.service.ts, apps/api/src/modules/auth/dto/create-account.dto.ts, apps/api/src/modules/auth/dto/update-account.dto.ts, apps/api/src/modules/auth/dto/update-account-status.dto.ts, apps/api/src/modules/auth/dto/list-accounts.query.ts, apps/api/src/modules/auth/user.repository.ts, apps/api/src/modules/auth/refresh-token.repository.ts, apps/api/src/modules/auth/auth.module.ts, apps/api/test/accounts.e2e-spec.ts
- **Thread:** None
- **Issue:** [#54](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/54)

## What
Implement the System Admin-only account endpoints that list, create, edit, deactivate, and reactivate accounts without deleting them.

**Out of scope:** The account-management web page ([TASK-020](TASK-020-build-account-management-page.md)); current-user language preference ([TASK-013](TASK-013-add-session-endpoints-with-jwt-cookies.md)); permanent deletion and password changes (see "Planning decisions"); and the seed ([TASK-016](TASK-016-add-first-admin-seed.md)).

## Why
[PRD-006](../prds/PRD-006-system-admin-manages-accounts.md) gives only a System Admin the right to create, edit, deactivate, and reactivate accounts and forbids permanent deletion. [PRD-007](../prds/PRD-007-account-email-uniqueness.md) and [DB-003](../DATABASE.md#db-003) require a case-sensitive unique email, [PRD-008](../prds/PRD-008-password-minimum-length.md) requires an 8-character minimum at creation, and [PRD-009](../prds/PRD-009-deactivated-account-loses-access.md) requires deactivation to revoke access. [ARCH-031](../ARCHITECTURE.md#arch-031) places account routes at `/api/v1/users`.

## How
1. Create DTOs: `create-account.dto.ts` (`email` with `@IsEmail` and the [DB-017](../DATABASE.md#db-017) length bound, `role` an [DB-005](../DATABASE.md#db-005) enum value, `password` with `@MinLength(8)` per [PRD-008](../prds/PRD-008-password-minimum-length.md)); `update-account.dto.ts` (`email?`, `role?` only); `update-account-status.dto.ts` (`status` in `active`/`deactivated`); and `list-accounts.query.ts` (`page` default 1, `limit` default 20 maximum 100, optional `status`) matching [TDR-016](../tdrs/TDR-016-server-side-pagination.md). Add class-validator and Swagger metadata ([TDR-011](../tdrs/TDR-011-class-validator.md)).
2. Implement `users.service.ts`: `list` returns `Paginated<AccountSummary>` with the `page`/`limit`/`total`/`totalPages` meta ([TDR-016](../tdrs/TDR-016-server-side-pagination.md)); `getById`; `create` hashes the password with Argon2id ([TDR-018](../tdrs/TDR-018-argon2id-password-hashing.md)) and maps a unique violation on `users_email_key` to a stable error code in the [TDR-010](../tdrs/TDR-010-rest-contract-envelope.md) envelope; `update` changes email and/or role; `setStatus` changes `active`/`deactivated` and, on deactivation, revokes all refresh tokens for that account ([TDR-017](../tdrs/TDR-017-access-refresh-jwt-cookies.md), [DB-015](../DATABASE.md#db-015)). Never return `password_hash` ([ARCH-021](../ARCHITECTURE.md#arch-021)).
3. Extend `refresh-token.repository.ts` with `revokeAllForUser(userId, at)` and `user.repository.ts` with the list/total query used by `list`.
4. Create `users.controller.ts` under the `/users` resource path from [ARCH-031](../ARCHITECTURE.md#arch-031): `GET /users` (list), `GET /users/:id`, `POST /users` (create), `PATCH /users/:id` (email/role), and `PATCH /users/:id/status` (deactivate/reactivate). Decorate every route with `@Roles('system_admin')` ([TDR-019](../tdrs/TDR-019-nestjs-guards-roles.md)); provide no delete route ([PRD-006](../prds/PRD-006-system-admin-manages-accounts.md)).
5. Register the controller, service, and DTOs in `auth.module.ts` and export the service through `index.ts` only if another module needs it ([ARCH-012](../ARCHITECTURE.md#arch-012)).
6. Add Supertest integration tests against the test database ([TASK-009](TASK-009-add-api-test-database.md)) for list pagination, create with 7/8-character passwords, exact-duplicate and different-case emails, edit role, deactivate/reactivate with refresh revocation, Viewer 403, and the absence of a delete route; run `npm run typecheck` and `npm run test:e2e -w @geo/api`.

## Acceptance criteria
- **Given** a System Admin, **When** an account is created with an email, a role, and a password of at least 8 characters, **Then** it can sign in with the assigned role ([PRD-006](../prds/PRD-006-system-admin-manages-accounts.md)).
- **Given** a System Admin creating an account, **When** the password has 7 characters, **Then** the request is rejected with a validation error; an 8-character password is accepted ([PRD-008](../prds/PRD-008-password-minimum-length.md)).
- **Given** an existing account, **When** another account is created with exactly the same email, **Then** it is rejected; when the same letters differ only by case, **Then** it is accepted ([PRD-007](../prds/PRD-007-account-email-uniqueness.md), [DB-003](../DATABASE.md#db-003)).
- **Given** `GET /api/v1/users?page=1&limit=20`, **When** a System Admin calls it, **Then** the response is `{ "data": [...], "meta": { "page": 1, "limit": 20, "total": ..., "totalPages": ... } }` ([TDR-016](../tdrs/TDR-016-server-side-pagination.md)).
- **Given** a System Admin, **When** an account is deactivated, **Then** its sign-in is refused, its refresh tokens are revoked, and no delete route exists; reactivation restores sign-in ([PRD-006](../prds/PRD-006-system-admin-manages-accounts.md), [PRD-009](../prds/PRD-009-deactivated-account-loses-access.md)).
- **Given** a Viewer, **When** any `/api/v1/users` route is called, **Then** the API returns 403 ([PRD-001](../prds/PRD-001-user-roles-and-permissions.md)).
- **Given** an account edit, **When** the payload contains a password field, **Then** it is rejected as a non-whitelisted field and the password is never changed ([TDR-011](../tdrs/TDR-011-class-validator.md), see Planning decisions).

## Blockers
- [TASK-014](TASK-014-add-jwt-auth-and-roles-guards.md), [TASK-011](TASK-011-add-shared-auth-and-account-types.md), and [TASK-009](TASK-009-add-api-test-database.md) must be Done.

## Open questions
- None.

## Planning decisions
**Q1:** Should editing an account allow the System Admin to set a new password (validated at ≥ 8 characters)?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Optional new password on edit | ✅ | |
| B | No password change on edit | | ✅ |
| C | Not decided yet | | |

**Outcome:** Approved: option B chosen. The update DTO accepts only `email` and `role`; a password field is rejected by the whitelist. Password length ([PRD-008](../prds/PRD-008-password-minimum-length.md)) is enforced when an account is created. Password reset by an administrator and self-service reset remain out of scope.

## Spec changes
None.

## Implementation record

- **Started:** 2026-12-11
- **Finished:** 2026-12-11
- **Result:** Done

### Files
| Path | Change | Purpose |
|---|---|---|
| apps/api/src/modules/auth/dto/create-account.dto.ts | Created | `email`, `role`, and `password` with validation and Swagger metadata |
| apps/api/src/modules/auth/dto/update-account.dto.ts | Created | Optional `email` and `role` only |
| apps/api/src/modules/auth/dto/update-account-status.dto.ts | Created | `status` restricted to `active`/`deactivated` |
| apps/api/src/modules/auth/dto/list-accounts.query.ts | Created | `page`/`limit` defaults and bounds plus the optional `status` filter |
| apps/api/src/modules/auth/users.service.ts | Created | List, get, create with Argon2id, update, set status, and refresh revocation |
| apps/api/src/modules/auth/users.controller.ts | Created | `/users` routes, all guarded by `@Roles('system_admin')`, no delete |
| apps/api/src/modules/auth/refresh-token.repository.ts | Updated | `revokeAllForUser(userId, at)` revokes the account's active tokens |
| apps/api/src/modules/auth/auth.module.ts | Updated | Registers `UsersController` and `UsersService` |
| apps/api/test/accounts.e2e.test.ts | Created | Supertest coverage for every acceptance criterion |

### Verification
Ran `npm run test:e2e -w @geo/api` against a throwaway `postgis/postgis:17-3.7` container (port 55433, test DB `geoassets_test`): 8 files / 37 tests passed. Root `npm run typecheck`, `npm run lint -w @geo/api`, and `npm run build -w @geo/api` passed. A live `dist/main.js` boot confirmed `POST /api/v1/auth/sign-in` 200, `GET /api/v1/auth/me` 200, `GET /api/v1/users?page=1&limit=5` 200 with the pagination meta, and `POST /api/v1/users` 201 with no `passwordHash` in the response.

| # | Acceptance criterion | Check | Result |
|---|---|---|---|
| 1 | A created account can sign in with the assigned role | `creates an account that signs in with its role and enforces the password length` | Pass |
| 2 | A 7-character password is rejected; an 8-character password is accepted | `creates an account that signs in with its role and enforces the password length` | Pass |
| 3 | An exact duplicate email is rejected and a different-case email is accepted | `rejects an exact duplicate email but accepts the same letters in a different case` | Pass |
| 4 | `GET /api/v1/users?page=1&limit=20` returns `data` plus `meta` with `page`, `limit`, `total`, `totalPages` | `lists accounts with pagination metadata` | Pass |
| 5 | Deactivation refuses sign-in, revokes refresh tokens, and no delete route exists; reactivation restores sign-in | `deactivates and reactivates an account, revoking its refresh tokens` and `offers no delete route` | Pass |
| 6 | A Viewer receives 403 on every `/api/v1/users` route | `forbids a viewer on every account route` | Pass |
| 7 | A `password` field on edit is rejected and the password never changes | `rejects a password field on edit and never changes the password` | Pass |

### Deviations
- The test file is `apps/api/test/accounts.e2e.test.ts` (the task wrote `accounts.e2e-spec.ts`) because the [TASK-009](TASK-009-add-api-test-database.md) Vitest include is `test/**/*.e2e.test.ts`.
- `GET`/`PATCH /users/:id` validate the id with `ParseUUIDPipe({ version: '7' })` (not named in the How), matching the application-generated UUID v7 keys; the tests seed v7 ids with `generateUuidV7` so they exercise the real format.
- `revokeAllForUser` only updates tokens whose `revokedAt` is null, preserving the history of already-revoked tokens.
- `totalPages` is `Math.ceil(total / limit)` (0 for an empty result).
- The password field has no maximum length because no spec sets one; only the 8-character minimum from [PRD-008](../prds/PRD-008-password-minimum-length.md) is enforced.
- `UsersService` is not exported from `modules/auth/index.ts` because no other module needs it yet.

### Follow-ups
- [TASK-016](TASK-016-add-first-admin-seed.md) seeds the first System Admin.
- [TASK-020](TASK-020-build-account-management-page.md) consumes these endpoints from the web app.
- The e2e suites repeat the Nest bootstrap boilerplate; a shared test-app helper could remove it in a future Refactor task.

