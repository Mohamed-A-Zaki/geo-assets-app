# TASK-018: Build the sign-in page

- **Status:** Done
- **Date:** 2026-12-10
- **Feature:** [FEAT-001](../features/FEAT-001-authentication-and-roles.md)
- **Kind:** Build
- **Depends on:** [TASK-017](TASK-017-add-web-auth-session-client-and-route-guard.md)
- **Blocked by:** None
- **Sources:** [PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md), [PRD-004](../prds/PRD-004-responsive-web-capacity.md), [PRD-005](../prds/PRD-005-email-password-sign-in-out.md), [TDR-004](../tdrs/TDR-004-react-vite-spa.md), [TDR-006](../tdrs/TDR-006-tanstack-query-zustand.md), [TDR-010](../tdrs/TDR-010-rest-contract-envelope.md), [TDR-017](../tdrs/TDR-017-access-refresh-jwt-cookies.md), [TDR-024](../tdrs/TDR-024-frontend-testing.md), [ARCH-015](../ARCHITECTURE.md#arch-015), [ARCH-034](../ARCHITECTURE.md#arch-034)
- **Touches:** apps/web/src/features/auth/pages/sign-in-page.tsx, apps/web/src/features/auth/components/sign-in-form.tsx, apps/web/src/features/auth/routes.tsx, apps/web/src/features/auth/index.ts, apps/web/src/app/router.tsx, apps/web/src/shared/i18n/locales/ar.json, apps/web/src/shared/i18n/locales/en.json, apps/web/src/features/auth/__tests__/sign-in.test.tsx
- **Thread:** None
- **Issue:** [#57](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/57)

## What
Build the email/password sign-in page, wire it as a public route, and protect the application routes behind `RequireAuth`.

**Out of scope:** Registration, password recovery, and MFA (all out of scope for [FEAT-001](../features/FEAT-001-authentication-and-roles.md)); the account menu and sign-out ([TASK-019](TASK-019-add-user-menu-and-sign-out.md)); and account language handling ([TASK-021](TASK-021-persist-account-language-preference.md)).

## Why
[PRD-005](../prds/PRD-005-email-password-sign-in-out.md) requires sign-in with an email/password form that accepts a valid account and shows an error for invalid credentials, and [PRD-001](../prds/PRD-001-user-roles-and-permissions.md) requires unauthenticated users to reach the sign-in page. [PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md) makes sign-in the first screen and requires it in Arabic by default with English available.

## How
1. Create `components/sign-in-form.tsx` with an email field, a password field, and a submit button built from the design-system components; keep required-field checks so empty input cannot submit, and read the API validation/credential error from the [TDR-010](../tdrs/TDR-010-rest-contract-envelope.md) envelope into an alert ([ARCH-034](../ARCHITECTURE.md#arch-034)).
2. Show one generic "invalid email or password" message for any rejected sign-in so an anonymous caller cannot learn whether an email exists ([PRD-005](../prds/PRD-005-email-password-sign-in-out.md)); disable the submit button while the request is pending.
3. Create `pages/sign-in-page.tsx`: a centered card with the application name, the form, and the language controls from [TASK-002](TASK-002-add-i18n-and-rtl-foundation.md); use logical properties so the layout mirrors in RTL ([PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md)).
4. Call the `signIn` action from [TASK-017](TASK-017-add-web-auth-session-client-and-route-guard.md); on success navigate to the attempted path stored by `RequireAuth`, otherwise to `/`; on failure keep the user on the page with the alert ([TDR-006](../tdrs/TDR-006-tanstack-query-zustand.md)).
5. Create `features/auth/routes.tsx` with the public `/sign-in` route and, when already authenticated, redirect `/sign-in` to `/`; in `app/router.tsx` add the sign-in route and wrap the protected application routes with `RequireAuth` ([TDR-004](../tdrs/TDR-004-react-vite-spa.md), [ARCH-015](../ARCHITECTURE.md#arch-015)).
6. Add Arabic and English strings for all labels, button, and errors to `locales/ar.json` and `locales/en.json` using translation keys; Arabic is shown by default ([PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md)).
7. Add RTL rendering tests: labels in Arabic and English, empty-field submit blocked, generic error on invalid credentials, successful sign-in navigation, and an authenticated visit to `/sign-in` redirected home; run `npm run typecheck`, `npm run lint`, and `npm test -w @geo/web` ([TDR-024](../tdrs/TDR-024-frontend-testing.md)).

## Acceptance criteria
- **Given** a valid email and password, **When** the form is submitted, **Then** the user is signed in and lands on the requested page or home ([PRD-005](../prds/PRD-005-email-password-sign-in-out.md)).
- **Given** an invalid email or password, **When** the form is submitted, **Then** a generic error is shown, the user stays on the page, and no valid account exists ([PRD-005](../prds/PRD-005-email-password-sign-in-out.md)).
- **Given** an empty email or password, **Then** submission is blocked with a visible field error ([PRD-005](../prds/PRD-005-email-password-sign-in-out.md)).
- **Given** the Arabic locale, **Then** the page renders in Arabic, right-to-left, with the same layout mirrored for English ([PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md)).
- **Given** an already authenticated user, **When** they open `/sign-in`, **Then** they are redirected to the application home.
- **Given** an anonymous user opening a protected route, **Then** they can reach `/sign-in` and return to it after signing in ([PRD-001](../prds/PRD-001-user-roles-and-permissions.md)).

## Blockers
- [TASK-017](TASK-017-add-web-auth-session-client-and-route-guard.md) must be Done.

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
| apps/web/src/features/auth/components/sign-in-form.tsx | Created | Localized email/password form, inline required checks, generic credential error, and pending state |
| apps/web/src/features/auth/pages/sign-in-page.tsx | Created | Centered sign-in card, application title, language switch, and post-sign-in redirect |
| apps/web/src/features/auth/routes.tsx | Created | Public `/sign-in` route that redirects authenticated users home |
| apps/web/src/features/auth/index.ts | Updated | Export `SignInPage` and `signInRoute` from the auth feature |
| apps/web/src/app/router.tsx | Updated | Mount the public sign-in route and wrap app routes with `RequireAuth` |
| apps/web/src/shared/i18n/locales/ar.json | Updated | Arabic sign-in labels, validation, and error strings |
| apps/web/src/shared/i18n/locales/en.json | Updated | English sign-in labels, validation, and error strings |
| apps/web/src/features/auth/__tests__/sign-in.test.tsx | Created | Arabic/English rendering, validation, invalid credentials, redirect, and protected-route tests |

### Verification
Ran `npm run typecheck` (root, 4/4 tasks), `npm run lint` (root, 5/5 tasks), `npm test -w @geo/web` (9 files / 43 tests), and `npm run build -w @geo/web` (passed; Vite reported the existing chunk-size warning).

| # | Acceptance criterion | Check | Result |
|---|---|---|---|
| 1 | Given a valid email and password, when the form is submitted, then the user is signed in and lands on the requested page or home | `sign-in.test.tsx > navigates to the attempted path after a successful sign-in` and `sends an anonymous protected route to sign-in and returns home after sign-in` | Pass |
| 2 | Given an invalid email or password, when the form is submitted, then a generic error is shown and the user stays on the page | `sign-in.test.tsx > shows a generic error and stays on the page for invalid credentials` | Pass |
| 3 | Given an empty email or password, then submission is blocked with a visible field error | `sign-in.test.tsx > blocks an empty submission with visible field errors` | Pass |
| 4 | Given the Arabic locale, then the page renders in Arabic, right-to-left, with the same layout mirrored for English | `sign-in.test.tsx > renders Arabic by default and switches the labels and direction to English`; the root `lang`/`dir` wiring is covered by the existing provider test | Pass |
| 5 | Given an already authenticated user, when they open `/sign-in`, then they are redirected to the application home | `sign-in.test.tsx > redirects an authenticated user from /sign-in to home` | Pass |
| 6 | Given an anonymous user opening a protected route, then they can reach `/sign-in` and return to it after signing in | `sign-in.test.tsx > sends an anonymous protected route to sign-in and returns home after signing in` | Pass |

### Deviations
- The feature test builds a local route tree with `RequireAuth` and `signInRoute` instead of importing `app/router`, because feature modules must not depend on the app layer. The real router wiring is covered by typecheck and the production build.
- The test asserts the Arabic/English locale and `i18n.dir()`; applying the document `lang`/`dir` attributes remains the existing `AppProviders` responsibility, covered by its provider test.

### Follow-ups
- [TASK-019](TASK-019-add-user-menu-and-sign-out.md) is now Ready; the application routes are mounted behind `RequireAuth`.
- [TASK-020](TASK-020-build-account-management-page.md), [TASK-021](TASK-021-persist-account-language-preference.md), and the asset tasks remain blocked by their other dependencies.
