# PRD-009: A deactivated account loses access immediately

- **Status:** Approved
- **Date:** 2026-12-10
- **Feature:** [FEAT-001](../features/FEAT-001-authentication-and-roles.md)
- **Related:** [PRD-006](PRD-006-system-admin-manages-accounts.md)

## Context
Deactivation is the only way to remove a user's access, because accounts are not deleted.

## Options offered and your choice
**Question:** What happens immediately after an account is deactivated?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Cannot sign in and any active session ends | ✅ | ✅ |
| B | Cannot sign in but an active session continues until it expires | | |
| C | Not decided yet | | |

**Outcome:** Approved: option A chosen.

## Decision
A deactivated account cannot sign in, and any session it already has ends immediately. Reactivating the account restores its ability to sign in.

## Consequences
Authorization checks must read the account status, not only the role. Deactivation is not deletion, so the account remains.

## Acceptance criteria
- **Given** a deactivated account, **When** the user tries to sign in, **Then** sign-in is refused.
- **Given** a signed-in user, **When** a System Admin deactivates the account, **Then** the user's next protected request is rejected and access is not restored until reactivation.
- **Given** a reactivated account, **When** the user signs in, **Then** access is restored.
