# PRD-012: An Organization Admin can edit their organization's name and contact email

- **Status:** Superseded by [PRD-014](PRD-014-organization-profile-editing-in-feat-002.md)
- **Date:** 2026-12-10
- **Feature:** [FEAT-001](../features/FEAT-001-organizations-and-registration.md)
- **Related:** [PRD-006](PRD-006-organization-profile-fields.md), [PRD-007](PRD-007-organization-name-uniqueness.md), [PRD-008](PRD-008-organization-contact-email.md)

## Context
The spec lists "can the organization edit its basic data after registration" as a deferred decision. This record settles it for the MVP profile defined in [PRD-006](PRD-006-organization-profile-fields.md).

## Options offered and your choice
**Question:** Can an Organization Admin edit the organization's basic data after registration?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Allow editing name + email | ✅ | ✅ |
| B | No editing in MVP | | |
| C | Not decided yet | | |

**Outcome:** Approved: option A chosen.

## Decision
An Organization Admin can edit their own organization's name and contact email after registration, subject to the uniqueness rules in [PRD-007](PRD-007-organization-name-uniqueness.md) and [PRD-008](PRD-008-organization-contact-email.md). They cannot edit another organization's profile, and no other organization fields are editable in the MVP because none exist (see [PRD-006](PRD-006-organization-profile-fields.md)).

## Consequences
- Editing re-checks uniqueness on every save.
- The Platform Admin can view but not edit organization profiles (see [PRD-002](PRD-002-tenant-data-isolation.md)).
- The audience and permissions of the edit action follow the two-role model (see [PRD-001](PRD-001-user-roles-and-access-scope.md)).

## Acceptance criteria
- **Given** an Organization Admin of organization A, **When** they change A's name to a unique value, **Then** the change is saved and shown.
- **Given** an Organization Admin of organization A, **When** they set the name or contact email to a value used by another organization, **Then** the change is rejected.
- **Given** an Organization Admin of organization A, **When** they attempt to edit organization B's profile, **Then** access is denied.
