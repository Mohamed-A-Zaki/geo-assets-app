# TDR-020: Document the REST API with Swagger (OpenAPI)

- **Status:** Approved
- **Date:** 2026-12-10
- **Related:** [TDR-008](TDR-008-backend-framework.md), [TDR-009](TDR-009-api-style.md), [TDR-013](TDR-013-backend-validation.md), [TDR-018](TDR-018-api-response-format.md)

## Context
The React app consumes a NestJS REST API covering auth, organizations, categories, assets, dashboards, and platform views. The exact request and response shapes must be discoverable and stay in sync with the class-validator DTOs and the JSON envelope. The user asked to use Swagger for the backend. This decision records how the API is documented.

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Use **Swagger / OpenAPI 3** for the NestJS API via `@nestjs/swagger`. The OpenAPI document is generated from controller and DTO decorators, kept consistent with the class-validator DTOs ([TDR-013](TDR-013-backend-validation.md)) and the response envelope ([TDR-018](TDR-018-api-response-format.md)), and served as interactive Swagger UI. Swagger UI and the raw OpenAPI document are enabled in development and local environments; in production they are disabled unless explicitly enabled by configuration, and never expose the document without the standard authentication when enabled.

## Options considered
### Option A: Swagger / OpenAPI via `@nestjs/swagger` (chosen)
- Pros: standard, self-describing API; interactive "try it" UI; nests naturally into NestJS controllers and DTOs; one document the frontend and reviewers can rely on.
- Cons: extra decorators to maintain; DTO and documentation can drift if a decorator is forgotten; production exposure must be handled deliberately.
### Option B: Hand-written API reference (Markdown or a static site)
- Pros: no runtime coupling; full editorial control.
- Cons: drifts from code silently; no interactive testing. Why not: the user asked for Swagger, and generated docs stay closer to the code.
### Option C: No API documentation
- Pros: zero effort.
- Cons: consumers must read source; harder onboarding and contract review. Why not: the API is the only frontend/backend contract and should be discoverable.

## Consequences
- Positive: a single generated OpenAPI contract, interactive exploration, and faster frontend/backend integration.
- Negative / trade-offs we accept: documentation decorators on controllers and DTOs; discipline to keep them aligned with validation and the envelope.
- Follow-ups: a setup step that mounts Swagger at a configured route and gates it by environment; documenting the standard success/error envelope.

## Verification
`npm run dev -w apps/api` serves Swagger UI at the configured documentation route; the served document lists the resource endpoints and their DTO-based request/response schemas; production configuration leaves the route disabled by default.

## Revisit when
The API moves to versioned contracts, a first-class client generator replaces hand-written calls, or production documentation needs a different access policy.
