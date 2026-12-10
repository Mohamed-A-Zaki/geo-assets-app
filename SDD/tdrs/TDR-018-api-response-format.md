# TDR-018: Use a consistent JSON envelope for success and error responses

- **Status:** Approved
- **Date:** 2026-12-10
- **Related:** [TDR-009](TDR-009-api-style.md), [PRD-002](../prds/PRD-002-tenant-data-isolation.md), [PRD-004](../prds/PRD-004-atomic-organization-registration.md)

## Context
The spec requires a unified success and error response shape and clear Arabic messages, and the frontend must handle results uniformly across all endpoints. The exact shape was open. This decision records the response contract.

## Options offered and your choice
**Question:** What shape should API success and error responses use?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Consistent JSON envelope | ✅ | ✅ |
| B | Raw body + error object | | |
| C | RFC 7807 Problem Details | | |
| D | Not decided yet | | |

**Outcome:** Approved: option A chosen.

## Decision
Every endpoint returns one JSON envelope shape:
- Success: `{ "data": <payload> }` (with pagination metadata alongside `data` for lists, e.g. `{ "data": [...], "meta": { ... } }`).
- Error: `{ "error": { "code": <string>, "message": <string>, "details": <optional> } }`.

HTTP status codes still carry the outcome class. Error messages are user-facing Arabic; `code` is a stable machine-readable identifier. A global exception filter formats errors into this envelope.

## Options considered
### Option A: Consistent JSON envelope (chosen)
- Pros: uniform client handling, a single place for errors, easy to add metadata; matches the spec's "unified responses" requirement.
- Cons: wraps every payload; slightly more nesting for clients.
### Option B: Raw resource body + error object
- Pros: less nesting on success.
- Cons: clients branch on shape; success/failure handling is less uniform. Why not: weaker uniformity across many endpoints.
### Option C: RFC 7807 Problem Details
- Pros: a recognized standard error format.
- Cons: only standardizes errors, not success; more ceremony for an internal SPA. Why not: the team wanted one envelope for both success and error.

## Consequences
- Positive: one client interceptor handles all responses and errors; stable error codes.
- Negative / trade-offs we accept: payloads are wrapped; the filter must cover validation and unexpected errors.
- Follow-ups: define the error-code list and pagination metadata shape.

## Verification
A successful request returns `{ "data": ... }`; a validation failure returns `{ "error": { "code", "message", "details" } }` with the right status; the frontend reads both shapes through one client.

## Revisit when
A public API consumer requires a standard error format, or the envelope proves too rigid for streaming/large payloads.
