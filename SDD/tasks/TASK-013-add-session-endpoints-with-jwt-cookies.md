# TASK-013: Add session endpoints with JWT cookies and CSRF protection

- **Status:** Done
- **Date:** 2026-12-10
- **Feature:** [FEAT-001](../features/FEAT-001-authentication-and-roles.md)
- **Kind:** Build
- **Depends on:** [TASK-012](TASK-012-add-auth-entities-and-repositories.md), [TASK-003](TASK-003-centralize-web-api-config.md), [TASK-004](TASK-004-apply-api-v1-prefix-and-swagger-path.md), [TASK-009](TASK-009-add-api-test-database.md), [TASK-011](TASK-011-add-shared-auth-and-account-types.md)
- **Blocked by:** [TASK-012](TASK-012-add-auth-entities-and-repositories.md), [TASK-003](TASK-003-centralize-web-api-config.md), [TASK-004](TASK-004-apply-api-v1-prefix-and-swagger-path.md), [TASK-009](TASK-009-add-api-test-database.md), and [TASK-011](TASK-011-add-shared-auth-and-account-types.md) (Done)
- **Sources:** [PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md), [PRD-005](../prds/PRD-005-email-password-sign-in-out.md), [PRD-009](../prds/PRD-009-deactivated-account-loses-access.md), [TDR-010](../tdrs/TDR-010-rest-contract-envelope.md), [TDR-011](../tdrs/TDR-011-class-validator.md), [TDR-017](../tdrs/TDR-017-access-refresh-jwt-cookies.md), [TDR-018](../tdrs/TDR-018-argon2id-password-hashing.md), [TDR-019](../tdrs/TDR-019-nestjs-guards-roles.md), [TDR-025](../tdrs/TDR-025-backend-testing.md), [DB-003](../DATABASE.md#db-003), [DB-015](../DATABASE.md#db-015), [DB-018](../DATABASE.md#db-018), [ARCH-029](../ARCHITECTURE.md#arch-029), [ARCH-031](../ARCHITECTURE.md#arch-031), [ARCH-034](../ARCHITECTURE.md#arch-034), [ARCH-035](../ARCHITECTURE.md#arch-035)
- **Touches:** apps/api/src/modules/auth/auth.controller.ts, apps/api/src/modules/auth/auth.service.ts, apps/api/src/modules/auth/token.service.ts, apps/api/src/modules/auth/dto/sign-in.dto.ts, apps/api/src/modules/auth/dto/update-language.dto.ts, apps/api/src/modules/auth/auth.module.ts, apps/api/src/modules/auth/index.ts, apps/api/src/config/env.validation.ts, apps/api/src/config/app-config.service.ts, apps/api/src/main.ts, apps/api/test/auth-session.e2e-spec.ts, apps/api/package.json, .env.example
- **Thread:** None
- **Issue:** [#52](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/52)

## What
Implement sign-in, refresh, sign-out, and the current-user endpoints that issue and rotate access/refresh JWT cookies with CSRF protection.

**Out of scope:** Making the JWT guard global and adding `@Roles`/role enforcement for other endpoints ([TASK-014](TASK-014-add-jwt-auth-and-roles-guards.md)); account management endpoints ([TASK-015](TASK-015-add-account-management-endpoints.md)); the seed ([TASK-016](TASK-016-add-first-admin-seed.md)); and the web client ([TASK-017](TASK-017-add-web-auth-session-client-and-route-guard.md)).

## Why
[PRD-005](../prds/PRD-005-email-password-sign-in-out.md) requires email/password sign-in and sign-out, and [PRD-009](../prds/PRD-009-deactivated-account-loses-access.md) requires a deactivated account to be refused. [TDR-017](../tdrs/TDR-017-access-refresh-jwt-cookies.md) fixes the 15-minute access token, 30-day rotating refresh token, httpOnly/Secure/SameSite=Lax cookies, server-side hashed refresh storage, rotation with reuse detection, and the `X-Requested-With` CSRF check. [TDR-018](../tdrs/TDR-018-argon2id-password-hashing.md) sets Argon2id verification. [ARCH-031](../ARCHITECTURE.md#arch-031) places session routes under `/api/v1/auth`.

## How
1. Add `@nestjs/jwt` and `cookie-parser` (and `@types/cookie-parser` as a dev dependency) to `apps/api/package.json`; the user confirmed `@nestjs/jwt` + `cookie-parser` for the [TDR-017](../tdrs/TDR-017-access-refresh-jwt-cookies.md) session.
2. Add required `JWT_ACCESS_SECRET` and `JWT_REFRESH_SECRET` environment variables plus fixed lifetimes (`15m` access, `30d` refresh) to `apps/api/src/config/env.validation.ts` and `AppConfigService`, and document them in `.env.example`. Do not invent new lifetimes; use the [TDR-017](../tdrs/TDR-017-access-refresh-jwt-cookies.md) values.
3. Register `app.use(cookieParser())` in `apps/api/src/main.ts` and add a middleware for unsafe methods (`POST`, `PUT`, `PATCH`, `DELETE`) that rejects requests without the `X-Requested-With: XMLHttpRequest` header with the [TDR-010](../tdrs/TDR-010-rest-contract-envelope.md) error envelope; the global `/api/v1` prefix is provided by [TASK-004](TASK-004-apply-api-v1-prefix-and-swagger-path.md).
4. Create `apps/api/src/modules/auth/token.service.ts` that issues a signed access JWT (`sub`, `role`) valid for 15 minutes and a signed refresh JWT valid for 30 days, sets both as `httpOnly`, `Secure`, `SameSite=Lax` cookies (access cookie path `/api/v1`, refresh cookie path `/api/v1/auth/refresh`), and clears them on sign-out. Verify access tokens in a helper used by the guard.
5. Store refresh tokens server-side as a SHA-256 hash in `refresh_tokens.token_hash` with `family_id`, `expires_at`, and `revoked_at`; on refresh verify the hash, reject expired/revoked tokens, and on reuse of a revoked token revoke the whole family ([DB-015](../DATABASE.md#db-015)). Rotate: revoke the used token, set `replaced_by_id`, and issue a new token in the same family.
6. Create `apps/api/src/modules/auth/dto/sign-in.dto.ts` (`email` with `@IsEmail` and the [DB-017](../DATABASE.md#db-017) length bound, `password` with `@MinLength(8)` per [PRD-008](../prds/PRD-008-password-minimum-length.md)) and `apps/api/src/modules/auth/dto/update-language.dto.ts` (`language` in `ar`/`en` per [DB-018](../DATABASE.md#db-018)).
7. Implement `auth.service.ts`: `signIn` looks up the exact email ([DB-003](../DATABASE.md#db-003)) with its password hash, verifies with Argon2id, rejects a deactivated account ([PRD-009](../prds/PRD-009-deactivated-account-loses-access.md)), returns a generic 401 for a wrong email or password ([PRD-005](../prds/PRD-005-email-password-sign-in-out.md)), and issues the cookie pair; `refresh`, `signOut`, `getCurrentUser`, and `updateLanguage` implement the remaining behavior.
8. Add `auth.controller.ts` routes under the resource path from [ARCH-031](../ARCHITECTURE.md#arch-031): `POST /auth/sign-in`, `POST /auth/refresh`, `POST /auth/sign-out`, `GET /auth/me`, and `PATCH /auth/me`. Guard `GET/PATCH /auth/me` with a JWT authentication guard that verifies the access cookie and loads the active user; [TASK-014](TASK-014-add-jwt-auth-and-roles-guards.md) makes this guard global.
9. Extend `auth.module.ts` with the controller, service, token service, and `JwtModule`; export only what other modules need through `index.ts` ([ARCH-012](../ARCHITECTURE.md#arch-012)).
10. Add Supertest integration tests against the test database ([TASK-009](TASK-009-add-api-test-database.md)) for sign-in success/401, deactivated 401, refresh rotation and reuse rejection, sign-out clearing, `/auth/me`, language update, and the CSRF header rejection; run `npm run typecheck` and `npm run test:e2e -w @geo/api`.

## Acceptance criteria
- **Given** an active account, **When** the correct email and password are posted to `POST /api/v1/auth/sign-in` with `X-Requested-With: XMLHttpRequest`, **Then** the response is `{ "data": <user> }` and both cookies are `httpOnly`, `Secure`, and `SameSite=Lax`, with the access cookie path `/api/v1` and the refresh cookie path `/api/v1/auth/refresh` ([TDR-017](../tdrs/TDR-017-access-refresh-jwt-cookies.md)).
- **Given** a wrong password or an unknown email, **When** sign-in is attempted, **Then** the same generic 401 error is returned and no session cookie is set ([PRD-005](../prds/PRD-005-email-password-sign-in-out.md)).
- **Given** a deactivated account, **When** sign-in is attempted, **Then** it is refused with 401 ([PRD-009](../prds/PRD-009-deactivated-account-loses-access.md)).
- **Given** a valid refresh cookie, **When** `POST /api/v1/auth/refresh` is called, **Then** the old refresh token is revoked and replaced, a new access and refresh cookie pair is issued, and reusing the old refresh token returns 401 and revokes the family ([DB-015](../DATABASE.md#db-015)).
- **Given** a signed-in user, **When** `POST /api/v1/auth/sign-out` is called, **Then** the refresh token is revoked and both cookies are cleared.
- **Given** an authenticated access cookie, **When** `GET /api/v1/auth/me` is called, **Then** the current user is returned without the password hash ([ARCH-021](../ARCHITECTURE.md#arch-021)).
- **Given** a valid session, **When** `PATCH /api/v1/auth/me` sends `{ "language": "en" }`, **Then** the account language is updated and returned; an unsupported value returns 400 ([DB-018](../DATABASE.md#db-018)).
- **Given** a state-changing request without `X-Requested-With: XMLHttpRequest`, **When** it is sent, **Then** it is rejected before reaching the handler ([TDR-017](../tdrs/TDR-017-access-refresh-jwt-cookies.md)).

## Blockers
- [TASK-012](TASK-012-add-auth-entities-and-repositories.md), [TASK-003](TASK-003-centralize-web-api-config.md), [TASK-004](TASK-004-apply-api-v1-prefix-and-swagger-path.md), [TASK-009](TASK-009-add-api-test-database.md), and [TASK-011](TASK-011-add-shared-auth-and-account-types.md) must be Done.

## Open questions
- None.

## Planning decisions
**Q1:** Which libraries should implement the JWT-in-cookie session decided in [TDR-017](../tdrs/TDR-017-access-refresh-jwt-cookies.md)?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | `@nestjs/jwt` + `cookie-parser` | ✅ | ✅ |
| B | `jsonwebtoken` + manual cookie handling | | |
| C | Not decided yet | | |

**Outcome:** Approved: option A chosen.

**Q2:** Where should the signed-in user's own language preference be updated in the API?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | `PATCH /api/v1/auth/me` | ✅ | ✅ |
| B | `PATCH /api/v1/users/me` | | |
| C | Not decided yet | | |

**Outcome:** Approved: option A chosen, alongside `GET /api/v1/auth/me` ([ARCH-031](../ARCHITECTURE.md#arch-031)).

## Spec changes
None.

## Implementation record

- **Started:** 2026-12-11
- **Finished:** 2026-12-11
- **Result:** Done

### Files
| Path | Change | Purpose |
|---|---|---|
| apps/api/package.json | Updated | Added `@nestjs/jwt`, `cookie-parser`, and `@types/cookie-parser` |
| apps/api/src/config/env.validation.ts | Updated | Require `JWT_ACCESS_SECRET` and `JWT_REFRESH_SECRET` (32+ characters) |
| apps/api/src/config/app-config.service.ts | Updated | Expose both JWT secrets |
| apps/api/src/main.ts | Updated | Register `cookie-parser` and the CSRF header middleware |
| apps/api/src/common/middleware/csrf.middleware.ts | Created | Reusable `X-Requested-With` check shared by the app and tests |
| apps/api/src/modules/auth/token.service.ts | Created | Sign/verify access and refresh JWTs, hash refresh tokens, set/clear cookies |
| apps/api/src/modules/auth/auth.service.ts | Created | Sign-in, refresh rotation/reuse handling, sign-out, current user, language update |
| apps/api/src/modules/auth/auth.controller.ts | Created | `POST /auth/sign-in`, `/auth/refresh`, `/auth/sign-out`, `GET/PATCH /auth/me` |
| apps/api/src/modules/auth/dto/sign-in.dto.ts | Created | Email + password validation |
| apps/api/src/modules/auth/dto/update-language.dto.ts | Created | `ar`/`en` language validation |
| apps/api/src/modules/auth/guards/jwt-auth.guard.ts | Created | Verifies the access cookie, loads the active account, attaches the user |
| apps/api/src/modules/auth/auth.module.ts | Updated | Controller, services, guard, `JwtModule`, config module |
| apps/api/src/modules/auth/index.ts | Updated | Export the service, guard, token service, and cookie names |
| apps/api/test/auth-session.e2e.test.ts | Created | Supertest coverage of every acceptance criterion |
| .env.example | Updated | Document the two JWT secrets |

### Verification
Ran `npm run test:e2e -w @geo/api` against a throwaway `postgis/postgis:17-3.7` container (port 55433, test DB `geoassets_test`): 6 files / 23 tests passed. `npm run typecheck` (root, 4/4), `npm run lint -w @geo/api`, and `npm run build -w @geo/api` passed.

| # | Acceptance criterion | Check | Result |
|---|---|---|---|
| 1 | Sign-in returns `{ data: user }` and both cookies are httpOnly/Secure/SameSite=Lax with the [TDR-017](../tdrs/TDR-017-access-refresh-jwt-cookies.md) paths | `signs in with httpOnly secure SameSite=Lax cookies scoped by path` | Pass |
| 2 | Wrong password and unknown email return the same generic 401 and no session cookie | `returns the same generic 401 for a wrong password and an unknown email` | Pass |
| 3 | A deactivated account is refused with 401 | `refuses a deactivated account` | Pass |
| 4 | Refresh rotates the token, revokes the old one, and reuse returns 401 and revokes the family | `rotates the refresh token and rejects reuse by revoking the family` | Pass |
| 5 | Sign-out revokes the refresh token and clears both cookies | `revokes the refresh token and clears both cookies on sign-out` | Pass |
| 6 | `GET /auth/me` returns the current user without the password hash | `returns the current user from the access cookie...` | Pass |
| 7 | `PATCH /auth/me` updates the language; an unsupported value returns 400 | `updates the account language and rejects an unsupported value` | Pass |
| 8 | Unsafe requests without `X-Requested-With` are rejected before the handler | `rejects unsafe requests without the X-Requested-With header` | Pass |

### Deviations
- The test file is `apps/api/test/auth-session.e2e.test.ts` (the task wrote `auth-session.e2e-spec.ts`), because the [TASK-009](TASK-009-add-api-test-database.md) Vitest include is `test/**/*.e2e.test.ts`.
- The CSRF check lives in `src/common/middleware/csrf.middleware.ts` instead of inline in `main.ts`, so the app and the integration test apply the same middleware.
- The integration test builds a testing module from `AuthModule` + `createTestDataSourceOptions` rather than `AppModule`, because the app's migration glob includes `*.test.ts` under Vitest (the [TASK-009](TASK-009-add-api-test-database.md) follow-up). The middleware, prefix, validation pipe, and exception filter are applied exactly as in `main.ts`.

### Follow-ups
- [TASK-014](TASK-014-add-jwt-auth-and-roles-guards.md) registers the guard globally and adds `@Public()`/`@Roles()`.
- Consider a conditional `revoked_at IS NULL` update when rotating refresh tokens to make concurrent refreshes race-safe.
- Consider restricting `createDatabaseOptions` migrations to numbered files so in-process `AppModule` tests can migrate without the `*.test.ts` glob problem.

