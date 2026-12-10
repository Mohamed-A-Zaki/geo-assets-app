# TASK-011: Implement atomic organization registration with one admin

- **Status:** Ready
- **Date:** 2026-12-10
- **Feature:** [FEAT-001](../features/FEAT-001-organizations-and-registration.md)
- **Kind:** Build
- **Depends on:** [TASK-002](TASK-002-shared-types-package.md), [TASK-006](TASK-006-api-bootstrap.md), [TASK-009](TASK-009-organizations-users-schema.md)
- **Blocked by:** None
- **Sources:** [PRD-002](../prds/PRD-002-tenant-data-isolation.md), [PRD-004](../prds/PRD-004-atomic-organization-registration.md), [PRD-005](../prds/PRD-005-single-organization-admin.md), [PRD-007](../prds/PRD-007-organization-name-uniqueness.md), [PRD-008](../prds/PRD-008-organization-contact-email.md), [PRD-009](../prds/PRD-009-user-email-uniqueness.md), [PRD-010](../prds/PRD-010-password-strength.md), [PRD-011](../prds/PRD-011-email-verification.md), [PRD-013](../prds/PRD-013-password-storage-security.md), [TDR-008](../tdrs/TDR-008-backend-framework.md), [TDR-013](../tdrs/TDR-013-backend-validation.md), [TDR-016](../tdrs/TDR-016-password-hashing.md), [TDR-018](../tdrs/TDR-018-api-response-format.md), [ARCH-011](../ARCHITECTURE.md#arch-011), [ARCH-012](../ARCHITECTURE.md#arch-012), [ARCH-013](../ARCHITECTURE.md#arch-013), [DB-002](../DATABASE.md#db-002), [DB-003](../DATABASE.md#db-003), [DB-010](../DATABASE.md#db-010)
- **Touches:** `apps/api/src/modules/organizations/`, `apps/api/src/modules/users/`
- **Thread:** None
- **Issue:** [#23](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/23)

## What
Implement the public registration endpoint that creates an organization and its single Organization Admin in one transaction.

**Out of scope:** login/authentication ([FEAT-002](../features/FEAT-002-authentication-and-roles.md)); post-registration profile editing ([PRD-014](../prds/PRD-014-organization-profile-editing-in-feat-002.md), [FEAT-002](../features/FEAT-002-authentication-and-roles.md)); the web page ([TASK-012](TASK-012-registration-page.md)).

## Why
[PRD-004](../prds/PRD-004-atomic-organization-registration.md) requires all-or-nothing creation, [PRD-005](../prds/PRD-005-single-organization-admin.md) one admin, and [PRD-007](../prds/PRD-007-organization-name-uniqueness.md)/[PRD-008](../prds/PRD-008-organization-contact-email.md)/[PRD-009](../prds/PRD-009-user-email-uniqueness.md) case-insensitive uniqueness, while [PRD-010](../prds/PRD-010-password-strength.md)/[PRD-013](../prds/PRD-013-password-storage-security.md) fix password rules and storage. [TDR-013](../tdrs/TDR-013-backend-validation.md), [TDR-016](../tdrs/TDR-016-password-hashing.md), and [TDR-018](../tdrs/TDR-018-api-response-format.md) fix validation, hashing, and the envelope.

## How
1. Create the `organizations` NestJS module (controller, service, DTOs) in `apps/api/src/modules/organizations/` and the `users` service it needs in `apps/api/src/modules/users/` ([ARCH-012](../ARCHITECTURE.md#arch-012)).
2. Define a registration DTO with organization name/contact email, admin name/email, and password; apply [TDR-013](../tdrs/TDR-013-backend-validation.md) decorators for required fields, email format, and the [PRD-010](../prds/PRD-010-password-strength.md) rules.
3. Reject duplicates case-insensitively for all three unique values, returning the error envelope with field errors.
4. Hash the password with Argon2id and never return or log it ([PRD-013](../prds/PRD-013-password-storage-security.md)).
5. Run creation inside one transaction: insert the organization, then its `ORGANIZATION_ADMIN`; roll back everything on any failure ([PRD-004](../prds/PRD-004-atomic-organization-registration.md)).
6. Expose `POST /organizations/register`, return the created summary in the success envelope, and document it in Swagger ([TDR-020](../tdrs/TDR-020-api-documentation.md)).
7. Add `*.e2e.test.ts` tests for success, each duplicate, weak password, and forced mid-transaction failure.
8. Do not add an email-verification step ([PRD-011](../prds/PRD-011-email-verification.md)).

## Acceptance criteria
- **Given** unique valid data, **When** `POST /organizations/register` is called, **Then** it returns 201 with the organization and admin summary and no password, and both rows exist.
- **Given** a duplicate organization name, contact email, or user email in any letter case, **When** registration is attempted, **Then** it is rejected with field errors and no rows are created.
- **Given** a failure after the organization insert, **When** the transaction aborts, **Then** neither the organization nor the admin persists (no orphan).

## Blockers
- None.

## Open questions
- None.

## Planning decisions
Fully determined by the Approved specs listed in Sources; no options were offered.

## Spec changes
None.
