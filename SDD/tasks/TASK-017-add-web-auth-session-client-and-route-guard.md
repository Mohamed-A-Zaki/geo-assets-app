# TASK-017: Add the web auth session client and route guard

- **Status:** Done
- **Date:** 2026-12-10
- **Feature:** [FEAT-001](../features/FEAT-001-authentication-and-roles.md)
- **Kind:** Build
- **Depends on:** [TASK-013](TASK-013-add-session-endpoints-with-jwt-cookies.md), [TASK-011](TASK-011-add-shared-auth-and-account-types.md), [TASK-001](TASK-001-migrate-design-system-tokens-and-theme.md), [TASK-002](TASK-002-add-i18n-and-rtl-foundation.md), [TASK-007](TASK-007-wire-language-direction-and-theme-persistence.md)
- **Blocked by:** None
- **Sources:** [PRD-001](../prds/PRD-001-user-roles-and-permissions.md), [PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md), [PRD-005](../prds/PRD-005-email-password-sign-in-out.md), [PRD-009](../prds/PRD-009-deactivated-account-loses-access.md), [TDR-004](../tdrs/TDR-004-react-vite-spa.md), [TDR-006](../tdrs/TDR-006-tanstack-query-zustand.md), [TDR-010](../tdrs/TDR-010-rest-contract-envelope.md), [TDR-017](../tdrs/TDR-017-access-refresh-jwt-cookies.md), [TDR-019](../tdrs/TDR-019-nestjs-guards-roles.md), [TDR-024](../tdrs/TDR-024-frontend-testing.md), [DB-018](../DATABASE.md#db-018), [ARCH-010](../ARCHITECTURE.md#arch-010), [ARCH-015](../ARCHITECTURE.md#arch-015), [ARCH-026](../ARCHITECTURE.md#arch-026), [ARCH-032](../ARCHITECTURE.md#arch-032), [ARCH-034](../ARCHITECTURE.md#arch-034), [ARCH-037](../ARCHITECTURE.md#arch-037)
- **Touches:** apps/web/src/features/auth/api/auth-api.ts, apps/web/src/features/auth/api/use-session.ts, apps/web/src/features/auth/components/require-auth.tsx, apps/web/src/features/auth/index.ts, apps/web/src/shared/stores/auth-store.ts, apps/web/src/shared/api/http-client.ts
- **Thread:** None
- **Issue:** [#56](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/56)

## What
Provide the web auth API calls, session store, credentials/CSRF-aware HTTP client, and a route guard that sends unauthenticated users to sign-in.

**Out of scope:** The sign-in page and its route ([TASK-018](TASK-018-build-sign-in-page.md)); the account menu ([TASK-019](TASK-019-add-user-menu-and-sign-out.md)); account management ([TASK-020](TASK-020-build-account-management-page.md)); and applying/persisting the account language ([TASK-021](TASK-021-persist-account-language-preference.md)).

## Why
[PRD-001](../prds/PRD-001-user-roles-and-permissions.md) requires an unauthenticated request for a protected page to be sent to sign-in, and [PRD-005](../prds/PRD-005-email-password-sign-in-out.md) and [PRD-009](../prds/PRD-009-deactivated-account-loses-access.md) define the session behavior. [TDR-017](../tdrs/TDR-017-access-refresh-jwt-cookies.md) stores tokens in cookies that the browser sends automatically, so the client must include credentials and the `X-Requested-With` header. [TDR-006](../tdrs/TDR-006-tanstack-query-zustand.md) and [ARCH-037](../ARCHITECTURE.md#arch-037) make the session client-side state in `shared/stores`, and [ARCH-015](../ARCHITECTURE.md#arch-015) governs the auth feature anatomy.

## How
1. Update `apps/web/src/shared/api/http-client.ts` to send `credentials: 'include'` on every request and to add `X-Requested-With: XMLHttpRequest` on unsafe methods (`POST`, `PUT`, `PATCH`, `DELETE`) as [TDR-017](../tdrs/TDR-017-access-refresh-jwt-cookies.md) requires. Add a method that returns the full envelope so the account list can read `meta` (for [TASK-020](TASK-020-build-account-management-page.md)); keep the existing `data`-only methods for compatibility.
2. Create `apps/web/src/features/auth/api/auth-api.ts` with `signIn`, `refresh`, `signOut`, `getMe`, and `updateLanguage` calls against the [TDR-010](../tdrs/TDR-010-rest-contract-envelope.md) routes (`/auth/sign-in`, `/auth/refresh`, `/auth/sign-out`, `/auth/me`) with [TASK-013](TASK-013-add-session-endpoints-with-jwt-cookies.md); type them with the `AuthUser`, `SignInRequest`, and `UpdateLanguageRequest` types from `@geo/shared-types`.
3. Create `apps/web/src/shared/stores/auth-store.ts` (Zustand per [ARCH-037](../ARCHITECTURE.md#arch-037)) with `user`, a `status` of `loading` / `authenticated` / `anonymous`, and actions `setUser`, `clear`, and `loadSession`.
4. Create `apps/web/src/features/auth/api/use-session.ts`: on mount call `getMe`; on a 401 call `refresh` once and retry `getMe`; on success set the user, on failure clear the session. Expose `signIn` and `signOut` actions that update the store.
5. Create `apps/web/src/features/auth/components/require-auth.tsx`: while loading render a loading state; when anonymous redirect to `/sign-in` with the attempted path; when authenticated render the protected `Outlet` via `react-router-dom` ([TDR-004](../tdrs/TDR-004-react-vite-spa.md)).
6. Export `useSession`, `signIn`, `signOut`, `RequireAuth`, and the auth route helpers from `apps/web/src/features/auth/index.ts` ([ARCH-010](../ARCHITECTURE.md#arch-010)).
7. Add Vitest/RTL tests: the HTTP client sends credentials and the CSRF header on unsafe methods; the store transitions loading → authenticated/anonymous; `RequireAuth` redirects an anonymous user to `/sign-in` and renders an authenticated child. Run `npm run typecheck`, `npm run lint`, and `npm test -w @geo/web` ([TDR-024](../tdrs/TDR-024-frontend-testing.md)).

## Acceptance criteria
- **Given** an app load with a valid refresh cookie, **When** `GET /auth/me` returns 401 and refresh succeeds, **Then** the session store holds the user and the protected route renders without a full reload.
- **Given** an anonymous visitor, **When** they open a protected route, **Then** they are redirected to `/sign-in` and no protected content is shown ([PRD-001](../prds/PRD-001-user-roles-and-permissions.md)).
- **Given** a successful sign-in call, **Then** the store moves to `authenticated` with the returned `AuthUser`, and a failed sign-in leaves it `anonymous` with the API error available to the form.
- **Given** any request the client sends, **Then** it includes credentials, and unsafe methods carry `X-Requested-With: XMLHttpRequest` ([TDR-017](../tdrs/TDR-017-access-refresh-jwt-cookies.md)).
- **Given** sign-out, **Then** the store clears and the user is treated as anonymous.
- **Given** a paginated response, **When** the envelope method reads it, **Then** both `data` and `meta` are available.

## Blockers
- [TASK-013](TASK-013-add-session-endpoints-with-jwt-cookies.md), [TASK-011](TASK-011-add-shared-auth-and-account-types.md), [TASK-001](TASK-001-migrate-design-system-tokens-and-theme.md), [TASK-002](TASK-002-add-i18n-and-rtl-foundation.md), and [TASK-007](TASK-007-wire-language-direction-and-theme-persistence.md) must be Done.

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
| apps/web/src/shared/api/http-client.ts | Updated | Send credentials, add the CSRF header on unsafe methods, expose the full envelope, and add PATCH |
| apps/web/src/features/auth/api/auth-api.ts | Created | Sign-in, refresh, sign-out, current-user, and language calls |
| apps/web/src/features/auth/api/use-session.ts | Created | Load the session with one refresh retry and expose sign-in/sign-out actions |
| apps/web/src/shared/stores/auth-store.ts | Created | Zustand session state and loading transitions |
| apps/web/src/features/auth/components/require-auth.tsx | Created | Loading state, sign-in redirect, protected outlet, and route helpers |
| apps/web/src/features/auth/index.ts | Created | Public auth feature exports |
| apps/web/src/shared/stores/auth-store.test.ts | Created | Store transition tests |
| apps/web/src/shared/api/http-client.test.ts | Updated | Credentials, CSRF, PATCH, envelope, and error tests |
| apps/web/src/features/auth/__tests__/auth-session.test.tsx | Created | RequireAuth, refresh, sign-in, sign-out, and redirect tests |
| apps/web/src/features/auth/__tests__/auth-api.test.ts | Created | Auth route and method tests |

### Verification
Ran `npm run typecheck` (root, 4/4 tasks), `npm run lint` (root, 5/5 tasks), `npm test -w @geo/web` (8 files / 37 tests), and `npm run build -w @geo/web` (passed; Vite reported the existing chunk-size warning).

| # | Acceptance criterion | Check | Result |
|---|---|---|---|
| 1 | Given an app load with a valid refresh cookie, when `GET /auth/me` returns 401 and refresh succeeds, then the store holds the user and the protected route renders | `auth-session.test.tsx > refreshes once and renders the protected route after a 401 from GET /auth/me` | Pass |
| 2 | Given an anonymous visitor, when they open a protected route, then they are redirected to `/sign-in` with no protected content | `auth-session.test.tsx > redirects an anonymous visitor to sign-in with the attempted path` | Pass |
| 3 | Given a successful sign-in, the store is authenticated with the returned user; a failed sign-in leaves it anonymous with the error available | `auth-session.test.tsx > authenticates after a successful sign-in` and `stays anonymous and exposes the error after a failed sign-in` | Pass |
| 4 | Given any request, it includes credentials; unsafe methods carry `X-Requested-With: XMLHttpRequest` | `http-client.test.ts > sends credentials on every request and the CSRF header on unsafe methods` | Pass |
| 5 | Given sign-out, the store clears and the visitor is anonymous | `auth-session.test.tsx > clears the session after a successful sign-out` and `auth-store.test.ts > clears the user and treats the visitor as anonymous` | Pass |
| 6 | Given a paginated response, the envelope method exposes both data and meta | `http-client.test.ts > returns data and meta from a paginated envelope` | Pass |

### Deviations
- TASK-017 was recorded as Blocked even though all dependencies were Done. Per the user's choice, it was marked Ready, claimed, then started.
- Added a `patch` convenience method to the shared HTTP client because `updateLanguage` needs `PATCH /auth/me`.
- `loadSession` accepts a loader function so the shared store stays independent of feature modules while still owning the loading/authenticated/anonymous transition.

### Follow-ups
- [TASK-018](TASK-018-build-sign-in-page.md) and [TASK-019](TASK-019-add-user-menu-and-sign-out.md) are now Ready; the protected routes are not mounted in `app/router.tsx` until [TASK-018](TASK-018-build-sign-in-page.md).
- Page-level loading and error presentation for session loading remain owned by the routed screens.
