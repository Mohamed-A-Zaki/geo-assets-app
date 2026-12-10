# TDR-018: Hash passwords with Argon2id

- **Status:** Approved
- **Date:** 2026-12-10
- **Related:** [PRD-005](../prds/PRD-005-email-password-sign-in-out.md), [PRD-008](../prds/PRD-008-password-minimum-length.md), [TDR-017](TDR-017-access-refresh-jwt-cookies.md)

## Context
Accounts sign in with email and password, and passwords must be at least 8 characters ([PRD-008](../prds/PRD-008-password-minimum-length.md)). Stored credentials must resist offline cracking if the database leaks.

## Options offered and your choice
**Assumption:** Argon2id is the password-hashing choice for the reused stack. Assumed default, confirmed by the user in the summary.

## Decision
Hash passwords with Argon2id using the `argon2` package and the OWASP baseline parameters (memory 19 MiB, iterations 2, parallelism 1), tuned upward if hardware allows. Store only the hash; never log or return passwords.

## Options considered
### Option A: Argon2id (chosen)
- Pros: memory-hard; current best practice; tunable cost.
- Cons: more memory per hash than bcrypt.
### Option B: bcrypt
- Pros: widely used and simple.
- Cons: lower resistance to GPU attacks at common cost settings.
### Option C: scrypt
- Pros: memory-hard.
- Cons: less standardized parameter guidance than Argon2id.

## Consequences
- Positive: strong resistance to offline cracking.
- Negative / trade-offs we accept: hashing uses more memory and CPU per sign-in.
- Follow-ups: rehash on sign-in if parameters are raised later.

## Verification
Stored values are Argon2id hashes, correct passwords verify, wrong passwords fail, and hashing time stays acceptable at the target user count.

## Revisit when
Hardware changes enough to require new parameters, or OWASP guidance changes.
