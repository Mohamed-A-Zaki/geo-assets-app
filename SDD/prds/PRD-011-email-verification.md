# PRD-011: The MVP requires no email verification at registration

- **Status:** Approved
- **Date:** 2026-12-10
- **Feature:** [FEAT-001](../features/FEAT-001-organizations-and-registration.md)
- **Related:** [PRD-004](PRD-004-atomic-organization-registration.md)

## Context
The spec keeps advanced email workflows out of the MVP and does not list email verification as a registration step. This record makes that explicit so the registration result and the first login are unambiguous.

## Options offered and your choice
**Question:** Is email verification required at registration in the MVP?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | None in MVP | ✅ | ✅ |
| B | Verify before first login | | |
| C | Not decided yet | | |

**Outcome:** Approved: option A chosen.

## Decision
The MVP has no email verification. After a successful registration, the Organization Admin can log in immediately without verifying the email address. Registration does not require or send a verification step.

## Consequences
- A typo in the admin email does not block the account in the MVP.
- Adding verification later requires a new decision that supersedes this one.
- Email sending is not part of the MVP registration flow.

## Acceptance criteria
- **Given** a successful registration, **When** the admin logs in before performing any email action, **Then** the login succeeds.
- **Given** a newly registered account, **When** its state is inspected, **Then** it is not held in a "pending email verification" state.
- **Given** the registration flow, **When** it completes, **Then** no verification step is required before the admin can use the account.
