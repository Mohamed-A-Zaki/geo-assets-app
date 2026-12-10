# TDR-010: Define a versioned REST contract with a data/error envelope

- **Status:** Approved
- **Date:** 2026-12-10
- **Related:** [PRD-022](../prds/PRD-022-search-and-filter.md), [PRD-024](../prds/PRD-024-dashboard-indicators.md), [TDR-003](TDR-003-separate-spa-rest-api.md)

## Context
The SPA depends on a stable API for assets, categories, users, dashboard totals, and authentication. A consistent envelope and error shape keeps client handling simple and lets the OpenAPI contract describe every response.

## Options offered and your choice
**Assumption:** A versioned REST API with a data/error envelope is the convention of the reused stack. Assumed default, confirmed by the user in the summary.

## Decision
Expose REST endpoints under `/api/v1`. Successful responses return `{ "data": ... }`. Errors return a stable HTTP status and `{ "error": { "code": "<stable_code>", "message": "...", "details": ... } }`. List endpoints follow server-side pagination in [TDR-016](TDR-016-server-side-pagination.md). The OpenAPI document is generated from the code ([TDR-012](TDR-012-openapi-swagger.md)).

## Options considered
### Option A: Versioned REST with data/error envelope (chosen)
- Pros: uniform client handling; stable error codes; easy to document.
- Cons: one extra nesting level in responses.
### Option B: Raw resources with RFC 7807 problem+json
- Pros: standard error format.
- Cons: less uniform success shape and more mapping on the client.
### Option C: GraphQL
- Pros: flexible queries.
- Cons: overkill for a small, fixed API and a bigger client setup.

## Consequences
- Positive: predictable responses and error handling.
- Negative / trade-offs we accept: every endpoint must follow the envelope.
- Follow-ups: [TDR-011](TDR-011-class-validator.md) validation and [TDR-016](TDR-016-server-side-pagination.md) pagination.

## Verification
The generated OpenAPI document matches the implemented responses, and the SPA handles the documented error codes.

## Revisit when
An external consumer needs a different contract or the API is split into services.
