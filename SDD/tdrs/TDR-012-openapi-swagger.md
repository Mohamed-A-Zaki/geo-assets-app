# TDR-012: Document the REST API with OpenAPI and Swagger

- **Status:** Approved
- **Date:** 2026-12-10
- **Related:** [PRD-004](../prds/PRD-004-responsive-web-capacity.md), [TDR-010](TDR-010-rest-contract-envelope.md)

## Context
The SPA and the API are developed together, and the contract must stay visible. The project needs a machine-readable description and an interactive page for development and review.

## Options offered and your choice
**Question:** Do we document the REST API?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | OpenAPI via Swagger | ✅ | ✅ |
| B | No API documentation in the MVP | | |
| C | Not decided yet | | |

**Outcome:** Approved: option A chosen.

## Decision
Use `@nestjs/swagger` to generate an OpenAPI 3 document from the DTOs and controllers. Serve the interactive page at `/api/docs` outside production, and keep the generated contract in the repository for review.

## Options considered
### Option A: OpenAPI + Swagger (chosen)
- Pros: generated from code; interactive; standard format.
- Cons: DTO decorators must include documentation metadata.
### Option B: No API documentation
- Pros: less work.
- Cons: the contract drifts and onboarding slows down.
### Option C: Not decided yet
- Pros: none now.
- Cons: leaves the API contract undefined.

## Consequences
- Positive: a single source of truth for the API contract.
- Negative / trade-offs we accept: documentation decorators add noise to DTOs.
- Follow-ups: the contract is checked in CI where practical.

## Verification
`/api/docs` renders every endpoint with request and response schemas, and the generated document matches the implemented routes.

## Revisit when
The API becomes public or is split into services that need separate contracts.
