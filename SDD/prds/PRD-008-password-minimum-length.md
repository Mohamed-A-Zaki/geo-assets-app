# PRD-008: Passwords must be at least 8 characters

- **Status:** Approved
- **Date:** 2026-12-10
- **Feature:** [FEAT-001](../features/FEAT-001-authentication-and-roles.md)
- **Related:** [PRD-005](PRD-005-email-password-sign-in-out.md), [PRD-006](PRD-006-system-admin-manages-accounts.md)

## Context
Accounts protect agency data, so a minimal password strength rule is needed.

## Options offered and your choice
Assumed default, confirmed by the user in the summary: passwords must be at least 8 characters.

## Decision
A password must contain at least 8 characters. The system rejects a new or changed password shorter than 8 characters. Additional composition rules are not required.

## Consequences
Account creation rejects short passwords. Hashing and storage are technical decisions made later.

## Acceptance criteria
- **Given** a System Admin creating an account, **When** the password has 7 characters, **Then** the account is rejected with a validation error.
- **Given** a password with 8 characters, **When** the account is created, **Then** it is accepted.
- **Given** an empty password, **When** the account is created, **Then** it is rejected.
