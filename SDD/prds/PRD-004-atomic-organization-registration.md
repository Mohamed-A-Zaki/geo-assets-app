# PRD-004: Registration creates the organization and its first admin atomically

- **Status:** Approved
- **Date:** 2026-12-10
- **Feature:** [FEAT-001](../features/FEAT-001-organizations-and-registration.md)
- **Related:** [PRD-005](PRD-005-single-organization-admin.md), [PRD-006](PRD-006-organization-profile-fields.md), [PRD-009](PRD-009-user-email-uniqueness.md), [PRD-011](PRD-011-email-verification.md)

## Context
An organization cannot exist usefully without an administrator, and an administrator cannot be useful without an organization. The spec requires this creation to be a single database transaction so a failure never leaves one without the other. This record defines the inputs and the all-or-nothing outcome.

## Options offered and your choice
Provided by the user in the business description; no options were offered.

## Decision
A public organization registration creates two records as one atomic unit: the organization and its first Organization Admin. The registration inputs are:
- Organization name and organization contact email (see [PRD-006](PRD-006-organization-profile-fields.md), [PRD-008](PRD-008-organization-contact-email.md)).
- Admin name, admin email, and admin password (see [PRD-009](PRD-009-user-email-uniqueness.md), [PRD-010](PRD-010-password-strength.md)).

On success, the first account is linked to the new organization with role `ORGANIZATION_ADMIN` and can log in. On any validation or uniqueness failure, the entire registration is rejected and nothing is created.

## Consequences
- No organization exists without its admin, and no admin exists without its organization.
- Duplicate names or emails reject the whole request rather than creating a partial organization.
- Email verification is not required before login (see [PRD-011](PRD-011-email-verification.md)).

## Acceptance criteria
- **Given** valid and unique inputs, **When** registration is submitted, **Then** exactly one organization and one linked `ORGANIZATION_ADMIN` are created, and that admin can log in.
- **Given** an invalid input or a duplicate organization name, contact email, or admin email, **When** registration is submitted, **Then** it is rejected with a clear message and neither an organization nor a user is created.
- **Given** a failure partway through creation, **When** the registration finishes, **Then** no partial organization or admin remains.
