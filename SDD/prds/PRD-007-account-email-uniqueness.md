# PRD-007: Account email is unique and case-sensitive

- **Status:** Approved
- **Date:** 2026-12-10
- **Feature:** [FEAT-001](../features/FEAT-001-authentication-and-roles.md)
- **Related:** [PRD-005](PRD-005-email-password-sign-in-out.md), [PRD-006](PRD-006-system-admin-manages-accounts.md)

## Context
Sign-in uses the email address, so two accounts cannot share one.

## Options offered and your choice
**Question:** Is the account email unique across the system?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Unique and case-insensitive | ✅ | |
| B | Unique and case-sensitive | | ✅ |
| C | Duplicates allowed (makes sign-in ambiguous) | | |
| D | Not decided yet | | |

**Outcome:** Approved: option B chosen.

## Decision
An account email is unique across the system, compared with case sensitivity: the same address in a different letter case is treated as a different value and is allowed.

## Consequences
Sign-in matches the stored email exactly, including letter case. The account form must compare emails as written.

## Acceptance criteria
- **Given** an existing account, **When** a System Admin creates another account with exactly the same email, **Then** it is rejected.
- **Given** an existing account, **When** a System Admin creates another account with the same letters in a different case, **Then** it is accepted.
- **Given** a user, **When** they sign in with different letter case than the stored email, **Then** sign-in does not match that account.
