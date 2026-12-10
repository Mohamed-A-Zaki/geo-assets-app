# PRD-014: Organization profile editing is delivered with authentication in FEAT-002

- **Status:** Approved
- **Date:** 2026-12-10
- **Feature:** [FEAT-002](../features/FEAT-002-authentication-and-roles.md)
- **Related:** [PRD-006](PRD-006-organization-profile-fields.md), [PRD-007](PRD-007-organization-name-uniqueness.md), [PRD-008](PRD-008-organization-contact-email.md), [PRD-012](PRD-012-organization-profile-editing.md) (superseded)

## Context
The original decision ([PRD-012](PRD-012-organization-profile-editing.md)) let an Organization Admin edit their organization's name and contact email after registration. That action needs an authenticated organization context, which does not exist until [FEAT-002](../features/FEAT-002-authentication-and-roles.md) (authentication) is built. This record keeps the same behavior but delivers it in [FEAT-002](../features/FEAT-002-authentication-and-roles.md), so [FEAT-001](../features/FEAT-001-organizations-and-registration.md) (registration) can complete without depending on login.

## Options offered and your choice
Provided by the user during [FEAT-001](../features/FEAT-001-organizations-and-registration.md) task planning; no options were offered for the behavior itself. The delivery change to [FEAT-002](../features/FEAT-002-authentication-and-roles.md) was confirmed as a planning decision.

## Decision
An Organization Admin can edit their own organization's name and contact email after registration, subject to the uniqueness rules in [PRD-007](PRD-007-organization-name-uniqueness.md) and [PRD-008](PRD-008-organization-contact-email.md). They cannot edit another organization's profile, and no other organization fields are editable in the MVP ([PRD-006](PRD-006-organization-profile-fields.md)). This behavior is delivered in **[FEAT-002](../features/FEAT-002-authentication-and-roles.md)**, where login and the authenticated organization context exist; it supersedes [PRD-012](PRD-012-organization-profile-editing.md) in delivery timing only, not in behavior.

## Consequences
- [FEAT-001](../features/FEAT-001-organizations-and-registration.md) delivers registration and the organization profile fields; [FEAT-002](../features/FEAT-002-authentication-and-roles.md) delivers editing.
- Editing re-checks uniqueness on every save ([PRD-007](PRD-007-organization-name-uniqueness.md), [PRD-008](PRD-008-organization-contact-email.md)).
- The Platform Admin can view but not edit organization profiles ([PRD-002](PRD-002-tenant-data-isolation.md)).
- [FEAT-002](../features/FEAT-002-authentication-and-roles.md) depends on [FEAT-001](../features/FEAT-001-organizations-and-registration.md) for the accounts created at registration.

## Acceptance criteria
- **Given** an authenticated Organization Admin of organization A, **When** they change A's name or contact email to a unique value, **Then** the change is saved and shown.
- **Given** an authenticated Organization Admin of organization A, **When** they set the name or contact email to a value used by another organization, **Then** the change is rejected.
- **Given** an authenticated Organization Admin of organization A, **When** they attempt to edit organization B's profile, **Then** access is denied.
