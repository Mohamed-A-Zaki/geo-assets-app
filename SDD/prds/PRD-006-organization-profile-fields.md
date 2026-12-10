# PRD-006: An organization profile has only a name and a contact email in the MVP

- **Status:** Approved
- **Date:** 2026-12-10
- **Feature:** [FEAT-001](../features/FEAT-001-organizations-and-registration.md)
- **Related:** [PRD-007](PRD-007-organization-name-uniqueness.md), [PRD-008](PRD-008-organization-contact-email.md), [PRD-014](PRD-014-organization-profile-editing-in-feat-002.md)

## Context
The spec's organization table defines a name and an email and leaves additional fields (address, phone, logo, and similar) as a deferred decision. This record fixes the MVP profile so later steps do not invent extra fields.

## Options offered and your choice
**Question:** Which fields does an organization have in the MVP?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Name + email only | ✅ | ✅ |
| B | Add address and phone | | |
| C | Not decided yet | | |

**Outcome:** Approved: option A chosen.

## Decision
An organization's profile in the MVP consists of exactly two fields: the organization name and the organization contact email. Address, phone, logo, and any other organization attributes are out of scope for the MVP.

## Consequences
- Registration collects only the organization name and contact email (plus the admin's own details).
- The organization profile view and edit form cover name and contact email only.
- Adding more organization fields later requires a new decision that supersedes this one.

## Acceptance criteria
- **Given** a new organization, **When** it is created, **Then** it has a name and a contact email and requires no address, phone, or logo.
- **Given** an organization profile view, **When** it is displayed, **Then** it shows the organization name and contact email only.
- **Given** an attempt to set an organization address, phone, or logo, **Then** that field is not part of the MVP profile and is not stored as an organization attribute.
