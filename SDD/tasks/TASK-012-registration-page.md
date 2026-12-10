# TASK-012: Build the organization registration page

- **Status:** Ready
- **Date:** 2026-12-10
- **Feature:** [FEAT-001](../features/FEAT-001-organizations-and-registration.md)
- **Kind:** Build
- **Depends on:** [TASK-004](TASK-004-design-system-base-components.md), [TASK-007](TASK-007-web-bootstrap.md), [TASK-008](TASK-008-testing-setup.md), [TASK-011](TASK-011-registration-endpoint.md)
- **Blocked by:** None
- **Sources:** [PRD-004](../prds/PRD-004-atomic-organization-registration.md), [PRD-006](../prds/PRD-006-organization-profile-fields.md), [PRD-007](../prds/PRD-007-organization-name-uniqueness.md), [PRD-008](../prds/PRD-008-organization-contact-email.md), [PRD-009](../prds/PRD-009-user-email-uniqueness.md), [PRD-010](../prds/PRD-010-password-strength.md), [TDR-004](../tdrs/TDR-004-state-management.md), [TDR-005](../tdrs/TDR-005-forms-notifications-routing.md), [ARCH-005](../ARCHITECTURE.md#arch-005), [ARCH-009](../ARCHITECTURE.md#arch-009)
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
4. Compose `registration-page.tsx` from the design-system components ([TASK-004](TASK-004-design-system-base-components.md)); prevent double submit while pending.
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
