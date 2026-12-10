# TASK-011: Implement atomic organization registration with one admin

- **Status:** Done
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

## Implementation record

- **Started:** 2026-12-10
- **Finished:** 2026-12-10
- **Result:** Done (atomic organization + Organization Admin registration with validation, Argon2id hashing, case-insensitive duplicate handling, and rollback verified)

### Files
| Path | Change | Purpose |
|---|---|---|
| `apps/api/src/modules/organizations/organizations.module.ts` | Created | Wires the organizations controller/service, the `Organization` repository, and `UsersModule`. |
| `apps/api/src/modules/organizations/organizations.controller.ts` | Created | Exposes `POST /organizations/register` and documents the request, success, validation, and conflict responses in Swagger. |
| `apps/api/src/modules/organizations/organizations.service.ts` | Created | Checks case-insensitive uniqueness, runs the organization + admin inserts in one transaction, maps database conflicts to field errors, and returns safe summaries. |
| `apps/api/src/modules/organizations/dto/register-organization.dto.ts` | Created | Validates organization/admin names and emails, required fields, lengths, email format, and the [PRD-010](../prds/PRD-010-password-strength.md) password rule. |
| `apps/api/src/modules/users/users.module.ts` | Created | Provides the users service and the `User` repository. |
| `apps/api/src/modules/users/users.service.ts` | Created | Finds users by email case-insensitively and creates the Organization Admin with an Argon2id hash inside the caller's transaction. |
| `apps/api/src/app.module.ts` | Modified | Imports `OrganizationsModule` so the route is part of the application. |
| `apps/api/test/test-database.ts` | Created | Creates `geoassets_test`, enables PostGIS, applies the schema migration, and clears test data. |
| `apps/api/test/organizations-registration.e2e.test.ts` | Created | Supertest coverage for success, all three duplicates, weak password, unknown field, and forced mid-transaction failure. |

### Verification
| # | Acceptance criterion | Check | Result |
|---|---|---|---|
| 1 | Given unique valid data, When `POST /organizations/register` is called, Then it returns 201 with the organization and admin summary and no password, and both rows exist | E2E success test returned 201 with `organization` and `admin` summaries and no password/hash; psql/manual HTTP showed the linked `ORGANIZATION_ADMIN` row, and `argon2.verify` confirmed the stored `$argon2id$` hash. | Pass |
| 2 | Given a duplicate organization name, contact email, or user email in any letter case, When registration is attempted, Then it is rejected with field errors and no rows are created | Separate e2e tests reused each unique value with different casing; all returned 409 with `REGISTRATION_CONFLICT` and the matching field in `details`, while organization/user counts stayed at 1. | Pass |
| 3 | Given a failure after the organization insert, When the transaction aborts, Then neither the organization nor the admin persists (no orphan) | The e2e test spied on `UsersService.createOrganizationAdmin` to throw after the organization insert; the request returned 500 and both test-database counts were 0. | Pass |

Additional checks: a weak password returned 400 with a `password` field error and no rows; an unknown field returned 400 and no rows; the test database `geoassets_test` was created by the helper with PostGIS and `uuid-ossp`; Swagger's `/docs-json` listed `/organizations/register` and the `RegisterOrganizationDto` schema. The main `geoassets` database was left with 0 organizations and 0 users after the manual HTTP check.

Commands run: `npm run build -w @geo/api`, `npm run typecheck`, `npm run lint`, `npm test -w @geo/api`, `npm run test:e2e -w @geo/api`, `npm test`, a manual `POST http://localhost:3000/organizations/register`, `/docs-json`, and psql checks. All passed.

### Deviations
- The task's Touches listed only the two module folders, but the endpoint required `apps/api/src/app.module.ts` and e2e tests under `apps/api/test/`; those were added as the minimum wiring and verification.
- [TDR-014](../tdrs/TDR-014-backend-testing.md)'s dedicated test database was missing. Per the user's choice, the e2e helper creates `geoassets_test` on demand, enables PostGIS, applies the migration, and clears its two tables before each test. It never touches `geoassets`.
- Request fields are `organizationName`, `organizationEmail`, `adminName`, `adminEmail`, and `password`; the success body uses the shared `OrganizationSummary`/`UserSummary` shapes, and duplicate errors use HTTP 409 with code `REGISTRATION_CONFLICT` and `details` field errors.
- The local ignored root `.env` was corrected to the running container's host port/password (`5433`/`admin`) so the e2e database connection matches the Docker database.

### Follow-ups
- [TASK-012](TASK-012-registration-page.md) should use the request/response contract above and map `details[].field` onto the matching form input.
- Reuse the password-strength rule between the seed and the registration DTO (for example, a small shared validator) when the users module owns password rules.
- Playwright UI/report output (`apps/web/playwright-report`, `apps/web/test-results`) is generated and gitignored but still scanned by ESLint; add those paths to the ESLint ignores in a Fix task so root `lint` stays clean after running the E2E UI.
