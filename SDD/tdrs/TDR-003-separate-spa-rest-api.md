# TDR-003: Separate SPA frontend and REST API backend (modular monolith)

- **Status:** Approved
- **Date:** 2026-12-10
- **Related:** [PRD-001](../prds/PRD-001-user-roles-and-permissions.md), [PRD-004](../prds/PRD-004-responsive-web-capacity.md)

## Context
The product is a bilingual browser app for two roles with a map and a dashboard, sized for 50 users and 10,000 assets. The client needs a rich interactive UI, and the server must enforce roles and data rules. A modular monolith keeps deployment simple while separating the client and server concerns.

## Options offered and your choice
**Question:** What is the overall architecture of the application?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Separate SPA + REST API (modular monolith) | ✅ | ✅ |
| B | Single full-stack framework | | |
| C | Not decided yet | | |

**Outcome:** Approved: option A chosen.

## Decision
Build a React single-page app that calls a NestJS REST API. The API is a modular monolith organized by domain modules. Both are built from the same monorepo.

## Options considered
### Option A: Separate SPA + REST API (chosen)
- Pros: clear client/server boundary; server-side authorization; independent builds.
- Cons: two build targets and an API contract to maintain.
### Option B: Single full-stack framework
- Pros: one runtime and one codebase.
- Cons: couples rendering and API concerns; less fit with the existing NestJS code.
### Option C: Microservices
- Pros: independent scaling per service.
- Cons: operational overhead far beyond the target scale.

## Consequences
- Positive: the API can enforce every role and data rule.
- Negative / trade-offs we accept: the SPA and API must stay in sync through the OpenAPI contract ([TDR-012](TDR-012-openapi-swagger.md)).
- Follow-ups: [TDR-004](TDR-004-react-vite-spa.md) and [TDR-009](TDR-009-nestjs-backend.md) define each side.

## Verification
The SPA loads data only through the REST API, and no server secrets or privileged logic ship in the client bundle.

## Revisit when
A server-rendered public site or independently scaled services are required.
