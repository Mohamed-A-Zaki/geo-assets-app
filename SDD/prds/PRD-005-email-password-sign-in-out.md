# PRD-005: Sign in with email and password, sign out to end the session

- **Status:** Approved
- **Date:** 2026-12-10
- **Feature:** [FEAT-001](../features/FEAT-001-authentication-and-roles.md)
- **Related:** [PRD-001](PRD-001-user-roles-and-permissions.md), [PRD-006](PRD-006-system-admin-manages-accounts.md), [PRD-007](PRD-007-account-email-uniqueness.md), [PRD-008](PRD-008-password-minimum-length.md)

## Context
Every screen except sign-in needs an identified user to apply the role rules.

## Options offered and your choice
**Question:** What is the approved sign-in method?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Email and password | ✅ | ✅ |
| B | Username and password | | |
| C | Not decided yet | | |

**Outcome:** Approved: option A chosen.

## Decision
A user signs in with their email address and password. A successful sign-in opens the system; a failed sign-in shows an error without revealing whether the email exists. Signing out ends the session, after which protected pages require signing in again.

## Consequences
Accounts are identified by email (see [PRD-007](PRD-007-account-email-uniqueness.md)). The session mechanism is a technical decision made later.

## Acceptance criteria
- **Given** an active account, **When** the correct email and password are entered, **Then** the user enters the system.
- **Given** an active account, **When** a wrong password is entered, **Then** sign-in fails with an error and no session is created.
- **Given** a signed-in user, **When** they sign out and then request a protected page, **Then** they must sign in again.
