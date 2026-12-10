# PRD-005: Each organization has exactly one Organization Admin

- **Status:** Approved
- **Date:** 2026-12-10
- **Feature:** [FEAT-001](../features/FEAT-001-organizations-and-registration.md)
- **Related:** [PRD-004](PRD-004-atomic-organization-registration.md), [PRD-009](PRD-009-user-email-uniqueness.md)

## Context
The MVP deliberately limits each organization to a single administrator and defers multiple admins. This record makes the limit a system rule so it holds even outside the normal registration flow.

## Options offered and your choice
Provided by the user in the business description; no options were offered.

## Decision
Each organization has exactly one `ORGANIZATION_ADMIN` in the MVP. No flow may create a second Organization Admin for the same organization. The limit is enforced by the system, not only hidden in the interface.

## Consequences
- An organization always has exactly one admin after registration.
- Adding more admins later requires a new decision that supersedes this one.
- Because user emails are unique platform-wide (see [PRD-009](PRD-009-user-email-uniqueness.md)), the same person cannot act as admin of two organizations.

## Acceptance criteria
- **Given** an organization that already has its Organization Admin, **When** any attempt is made to add a second Organization Admin to it, **Then** the attempt is rejected.
- **Given** an organization created through registration, **When** it is inspected, **Then** it has exactly one Organization Admin.
- **Given** an admin email already in use, **When** it is submitted as the admin of a new organization, **Then** it is rejected (see [PRD-009](PRD-009-user-email-uniqueness.md)).
