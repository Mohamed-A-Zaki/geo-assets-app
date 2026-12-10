# TDR-016: Hash passwords with Argon2id

- **Status:** Approved
- **Date:** 2026-12-10
- **Related:** [TDR-015](TDR-015-authentication.md), [PRD-010](../prds/PRD-010-password-strength.md), [PRD-013](../prds/PRD-013-password-storage-security.md)

## Context
The product rule ([PRD-013](../prds/PRD-013-password-storage-security.md)) requires passwords to be stored only as a one-way hash and never returned. The spec leaves the algorithm open, suggesting Argon2 or bcrypt. This decision picks the algorithm used when storing and verifying passwords.

## Options offered and your choice
**Question:** Which password hashing algorithm should the backend use?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Argon2id | ✅ | ✅ |
| B | bcrypt | | |
| C | Not decided yet | | |

**Outcome:** Approved: option A chosen.

## Decision
Hash passwords with Argon2id, using parameters tuned to current memory-hard guidance and stored together with each hash (so parameters can evolve). Verify logins by comparing against the stored hash. Never store or return the plaintext password or the hash.

## Options considered
### Option A: Argon2id (chosen)
- Pros: memory-hard, resistant to GPU/ASIC attacks, current OWASP recommendation; configurable memory/time/parallelism.
- Cons: requires a native/peer dependency (`argon2`); more memory per hash than bcrypt.
### Option B: bcrypt
- Pros: mature, simple, widely available in Node.
- Cons: not memory-hard; caps input length. Why not: Argon2id is the stronger, current recommendation.

## Consequences
- Positive: strong resistance to offline cracking; tunable cost as hardware improves.
- Negative / trade-offs we accept: a native dependency and higher memory use per hash; parameter tuning to maintain.
- Follow-ups: define hash parameters; plan rehash-on-login if parameters change.

## Verification
A registered password is stored as an Argon2id hash (not plaintext); login succeeds with the correct password and fails otherwise; no response or log contains the password or hash.

## Revisit when
Argon2's Node binding becomes unmaintained, or OWASP guidance changes the recommended algorithm.
