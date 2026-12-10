# PRD-010: Registration passwords must be at least 8 characters with all character classes

- **Status:** Approved
- **Date:** 2026-12-10
- **Feature:** [FEAT-001](../features/FEAT-001-organizations-and-registration.md)
- **Related:** [PRD-013](PRD-013-password-storage-security.md)

## Context
The spec requires hashed passwords but does not state a strength rule. This record fixes the rule applied when an Organization Admin sets a password at registration, so it can be validated consistently.

## Options offered and your choice
**Question:** What password strength is required when an Organization Admin registers?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Minimum 8 characters | ✅ | |
| B | Min 8 + complexity classes | | ✅ |
| C | Minimum 12 characters | | |
| D | Not decided yet | | |

**Outcome:** Approved: option B chosen.

## Decision
At registration, the admin password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one digit, and one symbol. A password that does not meet all of these conditions is rejected and no organization or user is created.

## Consequences
- The strength rule is enforced by the system on registration (and wherever a password is set).
- The rule is length plus the four character classes; it is not a fixed length of 12.
- Storage and hashing of the password are covered by [PRD-013](PRD-013-password-storage-security.md).

## Acceptance criteria
- **Given** a password "Abcdef1!" (8 characters, uppercase, lowercase, digit, symbol), **When** registration is submitted, **Then** it is accepted.
- **Given** a password missing uppercase, lowercase, digit, or symbol, or shorter than 8 characters (for example "abcdefg1!", "ABCDEFG1!", "Abcdefgh!", "Abcdefg1", or "Abc1!"), **When** registration is submitted, **Then** it is rejected with a clear message.
- **Given** a password of exactly 8 characters that meets all four classes, **Then** it is accepted; **Given** 7 characters, **Then** it is rejected.
