# PRD-013: Passwords are stored only as a hash and never returned

- **Status:** Approved
- **Date:** 2026-12-10
- **Feature:** [FEAT-001](../features/FEAT-001-organizations-and-registration.md)
- **Related:** [PRD-010](PRD-010-password-strength.md)

## Context
The spec requires the password to be hashed before storage and never stored as plaintext. This record states the security rule that registration must respect; the specific hashing algorithm is a technical decision for a later TDR.

## Options offered and your choice
Provided by the user in the business description; no options were offered.

## Decision
Passwords are never stored in plaintext; only a one-way hash is stored. A password, and its hash, is never returned in any API response or shown anywhere in the interface, and the plaintext password never appears in application logs.

## Consequences
- The exact hashing algorithm and its parameters are chosen later (TDR), not by this product rule.
- Returning user data never includes the password or its hash.
- Registration and login logs must not contain the plaintext password.

## Acceptance criteria
- **Given** a registered account, **When** its stored record is inspected, **Then** it contains a hash and not the plaintext password.
- **Given** any API response that returns user data, **Then** it contains neither the password nor its hash.
- **Given** a registration or login is processed, **Then** the plaintext password does not appear in application logs.
