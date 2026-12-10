# PRD-008: The organization contact email is required and unique across the platform

- **Status:** Approved
- **Date:** 2026-12-10
- **Feature:** [FEAT-001](../features/FEAT-001-organizations-and-registration.md)
- **Related:** [PRD-006](PRD-006-organization-profile-fields.md), [PRD-014](PRD-014-organization-profile-editing-in-feat-002.md)

## Context
The spec's organization email is a contact address and does not say whether it is required or unique. This record decides both so registration and later edits behave consistently.

## Options offered and your choice
**Question:** Is the organization contact email required, and must it be unique?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Required, may repeat | ✅ | |
| B | Required and unique | | ✅ |
| C | Optional | | |
| D | Not decided yet | | |

**Outcome:** Approved: option B chosen.

## Decision
The organization contact email is required and unique across the whole platform, compared case-insensitively. Registration, and any later change, rejects a contact email already used by another organization.

## Consequences
- Every organization has exactly one contact email.
- A change must re-check uniqueness (see [PRD-014](PRD-014-organization-profile-editing-in-feat-002.md)).
- The contact email is a separate field from a user's login email; this rule governs the organization's contact address only, and a user's login email has its own uniqueness rule (see [PRD-009](PRD-009-user-email-uniqueness.md)).

## Acceptance criteria
- **Given** an existing organization with contact email "a@example.com", **When** another organization uses "A@Example.com", **Then** the registration is rejected.
- **Given** a blank contact email, **When** an organization is registered or its profile is saved, **Then** it is rejected as required.
- **Given** an organization changes its own contact email to its current value, **Then** it is accepted; **Given** it changes to another organization's contact email, **Then** it is rejected.
