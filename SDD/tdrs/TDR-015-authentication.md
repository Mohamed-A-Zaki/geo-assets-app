# TDR-015: Authenticate with JWT access tokens in the Bearer header

- **Status:** Approved
- **Date:** 2026-12-10
- **Related:** [TDR-008](TDR-008-backend-framework.md), [PRD-001](../prds/PRD-001-user-roles-and-access-scope.md), [PRD-003](../prds/PRD-003-platform-admin-provisioning.md), [PRD-011](../prds/PRD-011-email-verification.md)

## Context
Users must log in with email and password, and protected endpoints must derive identity, role, and organization from a trusted source, never from client-supplied values. The spec fixes a JWT access token sent in an `Authorization: Bearer` header, with no refresh-token flow in the MVP. This decision records the authentication mechanism.

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Authenticate with a signed JWT access token. On success, the backend issues a token whose claims include `sub` (user id), `role`, and `organizationId` (absent/null for Platform Admin). The frontend sends it as `Authorization: Bearer <token>`. A Passport JWT strategy validates the signature and expiry and populates the request from the token. There is no refresh token in the MVP; when the token expires, the user logs in again. The JWT secret is read from environment variables/secrets, never committed.

## Options considered
### Option A: JWT access token, Bearer header, no refresh (chosen)
- Pros: stateless, simple, fits a SPA and REST API; matches the spec.
- Cons: no silent renewal; logout is client-side; token lifetime must balance UX and security.
### Option B: Server sessions with cookies
- Pros: easy revocation, httpOnly cookies reduce XSS token theft.
- Cons: server-side session store; CSRF handling; not the spec's Bearer model. Why not: the spec fixes JWT Bearer.
### Option C: JWT access + refresh token rotation
- Pros: long sessions with short-lived access tokens.
- Cons: extra endpoints and storage. Why not: explicitly out of MVP scope.

## Consequences
- Positive: stateless auth, simple clients, clear role/org claims.
- Negative / trade-offs we accept: no silent renewal; client-side logout; token expiry UX.
- Follow-ups: token storage decision ([TDR-017](TDR-017-browser-token-storage.md)), password hashing ([TDR-016](TDR-016-password-hashing.md)).

## Verification
Login returns a JWT; a protected request with a valid Bearer token succeeds; a missing/expired/invalid token is rejected; role and organization are read from the token, not the request body.

## Revisit when
Long sessions or silent renewal become a requirement, or security review calls for refresh tokens/revocation.
