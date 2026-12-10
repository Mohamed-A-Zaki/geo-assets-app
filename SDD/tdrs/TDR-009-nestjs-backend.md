# TDR-009: Build the API with NestJS

- **Status:** Approved
- **Date:** 2026-12-10
- **Related:** [PRD-001](../prds/PRD-001-user-roles-and-permissions.md), [PRD-004](../prds/PRD-004-responsive-web-capacity.md), [TDR-003](TDR-003-separate-spa-rest-api.md)

## Context
The API must enforce roles, validate input, structure domain code, and expose a documented REST contract. The current code already uses NestJS with TypeScript.

## Options offered and your choice
**Assumption:** NestJS is part of the reused current stack. Assumed default, confirmed by the user in the summary.

## Decision
Use NestJS with TypeScript. Organize the API by domain modules (auth, users, categories, assets, dashboard) with controllers, services, DTOs, guards, and a global validation pipe and exception filter.

## Options considered
### Option A: NestJS (chosen)
- Pros: built-in modules, DI, guards, validation, and OpenAPI; existing code.
- Cons: more structure and boilerplate than a minimal framework.
### Option B: Express
- Pros: minimal and flexible.
- Cons: no built-in structure, guards, or validation; more custom code.
### Option C: Fastify
- Pros: high performance.
- Cons: rewrites the existing API and loses NestJS conventions.

## Consequences
- Positive: consistent module structure and reusable guards.
- Negative / trade-offs we accept: framework conventions must be followed.
- Follow-ups: [TDR-010](TDR-010-rest-contract-envelope.md) defines the REST contract and [TDR-019](TDR-019-nestjs-guards-roles.md) defines authorization.

## Verification
The API builds with `npm run build --workspace apps/api` and starts locally, exposing the domain modules.

## Revisit when
A hard performance or runtime constraint requires a different server framework.
