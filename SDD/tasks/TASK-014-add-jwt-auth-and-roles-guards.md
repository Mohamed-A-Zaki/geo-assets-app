# TASK-014: Add the global JWT guard and roles decorator

- **Status:** Done
- **Date:** 2026-12-10
- **Feature:** [FEAT-001](../features/FEAT-001-authentication-and-roles.md)
- **Kind:** Build
- **Depends on:** [TASK-013](TASK-013-add-session-endpoints-with-jwt-cookies.md)
- **Blocked by:** [TASK-013](TASK-013-add-session-endpoints-with-jwt-cookies.md) (Done)
- **Sources:** [PRD-001](../prds/PRD-001-user-roles-and-permissions.md), [PRD-002](../prds/PRD-002-single-agency-data-visibility.md), [PRD-009](../prds/PRD-009-deactivated-account-loses-access.md), [TDR-017](../tdrs/TDR-017-access-refresh-jwt-cookies.md), [TDR-019](../tdrs/TDR-019-nestjs-guards-roles.md), [TDR-025](../tdrs/TDR-025-backend-testing.md), [DB-005](../DATABASE.md#db-005), [ARCH-012](../ARCHITECTURE.md#arch-012), [ARCH-034](../ARCHITECTURE.md#arch-034), [ARCH-035](../ARCHITECTURE.md#arch-035)
- **Touches:** apps/api/src/modules/auth/guards/jwt-auth.guard.ts, apps/api/src/modules/auth/guards/roles.guard.ts, apps/api/src/modules/auth/decorators/roles.decorator.ts, apps/api/src/modules/auth/decorators/public.decorator.ts, apps/api/src/modules/auth/auth.module.ts, apps/api/src/modules/auth/index.ts, apps/api/src/app.module.ts, apps/api/test/auth-authorization.e2e-spec.ts
- **Thread:** None
- **Issue:** [#53](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/53)

## What
Make JWT authentication a global guard, add a `@Roles()` decorator with a roles guard, and reject a deactivated account on every request.

**Out of scope:** Session issuance and current-user endpoints ([TASK-013](TASK-013-add-session-endpoints-with-jwt-cookies.md)); account management endpoints ([TASK-015](TASK-015-add-account-management-endpoints.md)); and the web route guard ([TASK-017](TASK-017-add-web-auth-session-client-and-route-guard.md)).

## Why
[PRD-001](../prds/PRD-001-user-roles-and-permissions.md) requires exactly two roles and server-side authorization for every protected action, and [PRD-009](../prds/PRD-009-deactivated-account-loses-access.md) requires a deactivated account to lose access immediately. [TDR-019](../tdrs/TDR-019-nestjs-guards-roles.md) chose a global JWT authentication guard plus a `@Roles()` decorator and roles guard that checks the account is active on every request, and [ARCH-035](../ARCHITECTURE.md#arch-035) places guards and decorators in `modules/auth`.

## How
1. Finalize `apps/api/src/modules/auth/guards/jwt-auth.guard.ts`: read the access cookie, verify it with the [TDR-017](../tdrs/TDR-017-access-refresh-jwt-cookies.md) token service, load the account by the token `sub`, reject when the account is missing or `deactivated` ([PRD-009](../prds/PRD-009-deactivated-account-loses-access.md)), and attach the active user (`id`, `role`, `status`) to the request.
2. Add `apps/api/src/modules/auth/decorators/public.decorator.ts` (`@Public()`) for the sign-in, refresh, and health routes; make the global guard default-deny, so any route without `@Public` requires a valid access cookie.
3. Add `apps/api/src/modules/auth/decorators/roles.decorator.ts` (`@Roles(...roles: UserRole[])`) and `apps/api/src/modules/auth/guards/roles.guard.ts` that compares the authenticated account role with the metadata and returns 403 when it does not match. Routes without `@Roles` require authentication only; controllers declare `@Roles('system_admin')` on mutations ([TDR-019](../tdrs/TDR-019-nestjs-guards-roles.md)).
4. Register both guards globally with `APP_GUARD` providers (JWT guard first, roles guard second) in `auth.module.ts`; keep them exported through `index.ts` for later feature modules ([ARCH-012](../ARCHITECTURE.md#arch-012), [ARCH-035](../ARCHITECTURE.md#arch-035)).
5. Mark the sign-in, refresh, and health handlers `@Public`; keep sign-out and `/auth/me` authenticated.
6. Return 401 for a missing/invalid/deactivated token and 403 for an insufficient role, using the [TDR-010](../tdrs/TDR-010-rest-contract-envelope.md) error envelope ([ARCH-034](../ARCHITECTURE.md#arch-034)).
7. Add Supertest integration tests for unauthenticated 401, Viewer mutation 403, System Admin success, and a deactivated account rejected even with an unexpired access token; run `npm run typecheck` and `npm run test:e2e -w @geo/api`.

## Acceptance criteria
- **Given** no access cookie, **When** a protected route is requested, **Then** the API returns 401 with the error envelope ([PRD-001](../prds/PRD-001-user-roles-and-permissions.md)).
- **Given** a Viewer access token, **When** a route decorated `@Roles('system_admin')` is requested, **Then** the API returns 403; a read route without that decorator succeeds for the Viewer ([PRD-001](../prds/PRD-001-user-roles-and-permissions.md)).
- **Given** a System Admin access token, **When** a `@Roles('system_admin')` route is requested, **Then** it is allowed.
- **Given** a deactivated account holding an unexpired access token, **When** it requests any protected route, **Then** the request is rejected without database-side session state ([PRD-009](../prds/PRD-009-deactivated-account-loses-access.md)).
- **Given** the sign-in, refresh, and health routes, **When** they are called without an access cookie, **Then** they are reachable because they are `@Public`.

## Blockers
- [TASK-013](TASK-013-add-session-endpoints-with-jwt-cookies.md) must be Done.

## Open questions
- None.

## Planning decisions
Fully determined by the Approved specs listed in Sources; no options were offered.

## Spec changes
None.

## Implementation record

- **Started:** 2026-12-11
- **Finished:** 2026-12-11
- **Result:** Done

### Files
| Path | Change | Purpose |
|---|---|---|
| apps/api/src/common/decorators/public.decorator.ts | Created | Shared `@Public()` metadata so `common` routes can opt out without depending on a feature module |
| apps/api/src/modules/auth/decorators/public.decorator.ts | Created | Re-exports the shared `@Public()` for the auth module API |
| apps/api/src/modules/auth/decorators/roles.decorator.ts | Created | `@Roles(...roles)` metadata |
| apps/api/src/modules/auth/guards/jwt-auth.guard.ts | Updated | Honors `@Public()` and remains the default-deny access check |
| apps/api/src/modules/auth/guards/roles.guard.ts | Created | Enforces `@Roles()` and returns 403 with the error envelope |
| apps/api/src/modules/auth/auth.module.ts | Updated | Registers both guards globally via `APP_GUARD` |
| apps/api/src/modules/auth/auth.controller.ts | Updated | Marks sign-in and refresh `@Public()`; drops the now-redundant per-route guard |
| apps/api/src/common/health/health.controller.ts | Updated | Marks health `@Public()` |
| apps/api/src/modules/auth/index.ts | Updated | Exports the decorators and both guards |
| apps/api/test/auth-authorization.e2e.test.ts | Created | Supertest authorization coverage with a probe controller |

### Verification
Ran `npm run test:e2e -w @geo/api` against a throwaway `postgis/postgis:17-3.7` container (port 55433, test DB `geoassets_test`): 7 files / 29 tests passed. `npm run typecheck`, `npm run lint -w @geo/api`, and `npm run build -w @geo/api` passed. A live `dist/main.js` boot returned `GET /api/v1/health` 200, `GET /api/v1/auth/me` 401 without a cookie, and `POST /api/v1/auth/sign-in` 403 without `X-Requested-With`.

| # | Acceptance criterion | Check | Result |
|---|---|---|---|
| 1 | No access cookie on a protected route returns 401 with the envelope | `rejects an unauthenticated protected route with 401` | Pass |
| 2 | A Viewer gets 403 on `@Roles('system_admin')` and succeeds on a route without it | `allows a viewer to read but not to call @Roles(system_admin)` | Pass |
| 3 | A System Admin is allowed on a `@Roles('system_admin')` route | `allows a system admin to call @Roles(system_admin)` | Pass |
| 4 | A deactivated account with an unexpired access token is rejected | `rejects a deactivated account that still holds an unexpired access token` | Pass |
| 5 | Sign-in, refresh, and health are reachable without an access cookie | `lets @Public routes through without an access cookie` | Pass |

### Deviations
- The test file is `apps/api/test/auth-authorization.e2e.test.ts` (the task wrote `auth-authorization.e2e-spec.ts`) because the [TASK-009](TASK-009-add-api-test-database.md) Vitest include is `test/**/*.e2e.test.ts`.
- Files under `test/` are transformed without `experimentalDecorators`, so the probe controller's route decorators are applied as function calls in the test instead of `@` syntax; the guards themselves are exercised through real HTTP requests.
- The `@Public()` implementation lives in `common/decorators` and `modules/auth/decorators/public.decorator.ts` re-exports it, because the ESLint boundary forbids `api-common` from importing `api-module` (the health controller needs the decorator). `modules/auth/index.ts` still exposes it.
- `apps/api/src/app.module.ts` needed no edit: the global guards are registered in `AuthModule`, which `AppModule` imports.
- Removed the per-route `@UseGuards(JwtAuthGuard)` from the session controller; the global guard now protects it, avoiding a duplicate database lookup.

### Follow-ups
- [TASK-015](TASK-015-add-account-management-endpoints.md) decorates account mutations with `@Roles('system_admin')`.
- [TASK-024](TASK-024-add-category-crud-endpoints.md) and [TASK-027](TASK-027-build-asset-api-and-image-storage.md) do the same for category and asset writes.

