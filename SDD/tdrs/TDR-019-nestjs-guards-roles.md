# TDR-019: Enforce roles with NestJS guards and a roles decorator

- **Status:** Approved
- **Date:** 2026-12-10
- **Related:** [PRD-001](../prds/PRD-001-user-roles-and-permissions.md), [PRD-009](../prds/PRD-009-deactivated-account-loses-access.md), [TDR-009](TDR-009-nestjs-backend.md), [TDR-017](TDR-017-access-refresh-jwt-cookies.md)

## Context
There are exactly two roles: System Admin (manages accounts, categories, and assets) and Viewer (read-only). The server must enforce both roles, and a deactivated account must be rejected immediately.

## Options offered and your choice
**Assumption:** NestJS guards with a role decorator are the authorization approach of the reused stack. Assumed default, confirmed by the user in the summary.

## Decision
Put the user id and role in the access token. Apply a global JWT authentication guard, a `@Roles()` decorator, and a roles guard on controllers and handlers. The guard checks the account is active on every request. Viewer access is limited to read endpoints; all mutations require System Admin.

## Options considered
### Option A: NestJS guards + roles decorator (chosen)
- Pros: native to the framework; declarative; existing code.
- Cons: role checks are coarse-grained.
### Option B: Policy engine (CASL)
- Pros: fine-grained rules.
- Cons: overkill for two fixed roles.
### Option C: Client-side only
- Pros: simple.
- Cons: insecure; anyone could call the API.

## Consequences
- Positive: every endpoint is protected consistently.
- Negative / trade-offs we accept: the token must be refreshed to reflect a role change.
- Follow-ups: deactivation also revokes the refresh token ([TDR-017](TDR-017-access-refresh-jwt-cookies.md)).

## Verification
A Viewer receives 403 on every mutation, a System Admin succeeds, and a deactivated account is rejected on its next request.

## Revisit when
Roles gain per-category or per-location scopes.
