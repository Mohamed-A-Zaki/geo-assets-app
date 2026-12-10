# PRD-006: System Admin manages user accounts without deleting them

- **Status:** Approved
- **Date:** 2026-12-10
- **Feature:** [FEAT-001](../features/FEAT-001-authentication-and-roles.md)
- **Related:** [PRD-001](PRD-001-user-roles-and-permissions.md), [PRD-005](PRD-005-email-password-sign-in-out.md), [PRD-007](PRD-007-account-email-uniqueness.md), [PRD-009](PRD-009-deactivated-account-loses-access.md)

## Context
The business says the System Admin runs the system. Viewer accounts must come from somewhere, and the business does not describe public registration.

## Options offered and your choice
**Question (Q1):** How are user accounts created?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | The System Admin creates and manages accounts inside the system | ✅ | ✅ |
| B | Accounts are pre-provisioned outside the application (seed/configuration) for the MVP | | |
| C | Not decided yet | | |

**Question (Q2):** What is the account lifecycle the System Admin manages?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Create, edit, and deactivate, with no permanent deletion | ✅ | ✅ |
| B | Create, edit, and permanently delete | | |
| C | Not decided yet | | |

**Outcome:** Approved: Q1 option A; Q2 option A.

## Decision
Only a System Admin can manage user accounts. A System Admin can create an account, assign it the System Admin or Viewer role, edit its details or role, and deactivate or reactivate it. Accounts are never permanently deleted, and there is no public registration.

## Consequences
At least one System Admin account must exist when the system is set up. Changing a role takes effect for that account's next authorization. Deactivation is covered by [PRD-009](PRD-009-deactivated-account-loses-access.md).

## Acceptance criteria
- **Given** a System Admin, **When** they create an account with an email, a role, and a password, **Then** the account can sign in with the assigned role.
- **Given** a System Admin, **When** they deactivate an account, **Then** the account is no longer usable for sign-in and can be reactivated later.
- **Given** a Viewer, **When** they open account management, **Then** they cannot view or change any account.
- **Given** any account, **When** a System Admin looks for a delete action, **Then** no permanent deletion is offered.
