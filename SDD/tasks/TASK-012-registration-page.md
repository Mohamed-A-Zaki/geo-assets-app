# TASK-012: Build the organization registration page

- **Status:** Done
- **Date:** 2026-12-10
- **Feature:** [FEAT-001](../features/FEAT-001-organizations-and-registration.md)
- **Kind:** Build
- **Depends on:** [TASK-007](TASK-007-web-bootstrap.md), [TASK-008](TASK-008-testing-setup.md), [TASK-011](TASK-011-registration-endpoint.md)
- **Blocked by:** None
- **Sources:** [PRD-004](../prds/PRD-004-atomic-organization-registration.md), [PRD-006](../prds/PRD-006-organization-profile-fields.md), [PRD-007](../prds/PRD-007-organization-name-uniqueness.md), [PRD-008](../prds/PRD-008-organization-contact-email.md), [PRD-009](../prds/PRD-009-user-email-uniqueness.md), [PRD-010](../prds/PRD-010-password-strength.md), [TDR-004](../tdrs/TDR-004-state-management.md), [TDR-005](../tdrs/TDR-005-forms-notifications-routing.md), [TDR-021](../tdrs/TDR-021-design-system-integration.md), [ARCH-005](../ARCHITECTURE.md#arch-005), [ARCH-009](../ARCHITECTURE.md#arch-009)
- **Touches:** `apps/web/src/features/organizations/`, `apps/web/e2e/registration.spec.ts`
- **Thread:** None
- **Issue:** [#24](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/24)

## What
Build the public registration page with validated fields, submission through a custom hook and API service, and clear success/error states.

**Out of scope:** login and authenticated routing ([FEAT-002](../features/FEAT-002-authentication-and-roles.md)); profile editing ([PRD-014](../prds/PRD-014-organization-profile-editing-in-feat-002.md), [FEAT-002](../features/FEAT-002-authentication-and-roles.md)).

## Why
[PRD-004](../prds/PRD-004-atomic-organization-registration.md) through [PRD-010](../prds/PRD-010-password-strength.md) define what the form collects and validates, and [ARCH-005](../ARCHITECTURE.md#arch-005) requires logic in `use-*.ts` hooks with presentational components. [TDR-004](../tdrs/TDR-004-state-management.md) and [TDR-005](../tdrs/TDR-005-forms-notifications-routing.md) fix the mutation and form/notification tools.

## How
1. Create `apps/web/src/features/organizations/` with `registration-page.tsx`, `use-register.ts`, `organizations-service.ts`, and a `registration-form-schema.ts` (or equivalent) mirroring the [PRD-010](../prds/PRD-010-password-strength.md) rules.
2. Implement `organizationsService.register()` using the shared HTTP client to call `POST /organizations/register` ([TASK-011](TASK-011-registration-endpoint.md)).
3. Implement `use-register.ts` as a TanStack Query mutation handling loading, success, and field/general errors ([ARCH-005](../ARCHITECTURE.md#arch-005)).
4. Compose `registration-page.tsx` from `@mantine/core` components directly ([TDR-021](../tdrs/TDR-021-design-system-integration.md), [DS-043](../design-system/README.md#ds-043)); [TASK-003](TASK-003-design-system-foundation.md) replaces the earlier wrapper imports; prevent double submit while pending.
5. On success, show a notification and a link to login (the login page arrives with [FEAT-002](../features/FEAT-002-authentication-and-roles.md)); map API field errors onto the matching inputs ([TDR-005](../tdrs/TDR-005-forms-notifications-routing.md)).
6. Add RTL-aware layout and colocated `*.test.tsx` tests plus a Playwright `registration.spec.ts` for the happy path and a duplicate-email failure.

## Acceptance criteria
- **Given** a valid filled form, **When** the user submits, **Then** it calls the registration endpoint once, then shows a success notification and the login link.
- **Given** a weak/mismatched password, **When** the user submits, **Then** inline field errors appear and no request is sent.
- **Given** the API returns a duplicate-email error, **When** it arrives, **Then** the error is shown on the email field and the entered values are preserved.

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
- **Result:** Done (validated RTL registration form with a TanStack Query mutation, API field-error mapping, duplicate-email preservation, success notification, and login link)

### Files
| Path | Change | Purpose |
|---|---|---|
| `apps/web/src/features/organizations/types/registration.ts` | Created | Form/API types, [PRD-010](../prds/PRD-010-password-strength.md) password rule and messages, and the empty form values. |
| `apps/web/src/features/organizations/types/registration-form-schema.ts` | Created | Mantine form rules for required fields, lengths, emails, password strength, and password confirmation. |
| `apps/web/src/features/organizations/api/organizations-service.ts` | Created | Calls `POST /organizations/register` through the shared HTTP client. |
| `apps/web/src/features/organizations/hooks/use-register.ts` | Created | TanStack Query mutation with field-error mapping, general-error notification, and success notification. |
| `apps/web/src/features/organizations/pages/register-page.tsx` | Created | Presentational RTL form, pending-state double-submit guard, success state, and `/login` link. |
| `apps/web/src/features/organizations/pages/register-page.test.tsx` | Created | Five component tests for validation, duplicate field errors, request count, and success state. |
| `apps/web/src/features/organizations/index.ts` | Created | Public feature barrel exporting `RegisterPage`. |
| `apps/web/src/app/router.tsx` | Modified | Imports `RegisterPage` through the feature barrel. |
| `apps/web/src/test/smoke.test.tsx` | Modified | Wraps the app in `QueryClientProvider` and `MemoryRouter` for the mutation/routing providers. |
| `apps/web/e2e/registration.spec.ts` | Created | Playwright happy-path registration and duplicate-email failure. |
| `packages/design-system/src/components/button.tsx` | Modified | Extends `ButtonProps` with native button props so `onClick` and `type` type-check. |
| `packages/config/eslint/index.mjs` | Modified | Allows imports inside the same feature while still blocking feature-to-feature imports. |
| `apps/web/package.json`, `package-lock.json` | Modified | Adds `@mantine/form` for the form rules and state. |

### Verification
| # | Acceptance criterion | Check | Result |
|---|---|---|---|
| 1 | Given a valid filled form, When the user submits, Then it calls the registration endpoint once, then shows a success notification and the login link | The unit success test asserted exactly one mutation call, the `role="status"` success notification, and the `/login` link. The Playwright happy path submitted the form and reached the same success state. | Pass |
| 2 | Given a weak/mismatched password, When the user submits, Then inline field errors appear and no request is sent | Unit tests used a weak password and a mismatched confirmation; both showed inline errors, and the mutation mock was not called. | Pass |
| 3 | Given the API returns a duplicate-email error, When it arrives, Then the error is shown on the email field and the entered values are preserved | A unit test returned `REGISTRATION_CONFLICT` details for `adminEmail` and asserted the field error plus preserved values. The Playwright duplicate test seeded an existing admin through the API and observed the duplicate error in the form. | Pass |

Additional checks: `npm run typecheck` passed; `npm test` passed with 8 API tests and 6 web tests; `npm run build` passed; `npm run lint` passed; `npm run test:e2e -w @geo/web` passed all 3 tests (smoke + 2 registration). A manual ESLint probe confirmed feature-to-feature imports are rejected while same-feature imports are allowed.

The E2E run created three organizations and three users in the main `geoassets` database; they were removed afterward, leaving 0 organizations and 0 users.

### Deviations
- The planned example name `registration-page.tsx` was implemented as `register-page.tsx`, matching the existing feature page naming; the route and tests use the same component.
- Added a `confirmPassword` field to satisfy the mismatched-password acceptance criterion; it is validated against `password` and is not sent to the API.
- The task Touches did not list `packages/design-system` or `packages/config`; both changes were required to type-check the design-system `Button` and to make the deferred feature-boundary policy actually enforce. The boundary capture now supplies all positional wildcard names, because with only one name the `feature` value was empty and feature-to-feature imports were silently allowed.
- `@mantine/form` was added to the web workspace and installed in the running web container so the dev server could resolve it.

### Follow-ups
- [TASK-003](TASK-003-design-system-foundation.md) migrates this page from the removed design-system wrappers to `@mantine/core` directly; the form behavior and tests stay the same.
- The Playwright registration tests create real rows in the main database and have no automatic cleanup; use an isolated web E2E database or add cleanup before expanding E2E coverage.
- The web build still reports a main chunk over 500 kB; route-level code splitting remains a later performance task.
