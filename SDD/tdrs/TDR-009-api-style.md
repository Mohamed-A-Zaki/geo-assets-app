# TDR-009: Expose a REST API

- **Status:** Approved
- **Date:** 2026-12-10
- **Related:** [TDR-008](TDR-008-backend-framework.md), [PRD-001](../prds/PRD-001-user-roles-and-access-scope.md), [PRD-002](../prds/PRD-002-tenant-data-isolation.md)

## Context
The React app consumes the NestJS API over HTTP for auth, categories, assets, dashboards, and platform views. The spec fixes a REST API. The exact versioning scheme is left to implementation and is deferred here.

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Expose a REST API over HTTP/JSON. Endpoints are grouped by resource (`/auth`, `/categories`, `/assets`, `/organization`, `/platform`) and use standard HTTP methods (`GET`, `POST`, `PATCH`, `DELETE`). List endpoints support pagination, search, and filters where relevant. For the MVP the endpoints are unversioned (as the spec shows); API versioning is a deferred decision.

## Options considered
### Option A: REST (chosen)
- Pros: simple, cacheable, well understood, maps cleanly to resources and NestJS controllers; matches the spec.
- Cons: over/under-fetching on some screens; no single typed query language.
### Option B: GraphQL
- Pros: precise data fetching, one schema.
- Cons: more setup and caching complexity. Why not: the spec fixes REST and the data needs are simple.
### Option C: gRPC / RPC
- Pros: efficient typed contracts.
- Cons: poor fit for a browser SPA. Why not: the spec fixes REST.

## Consequences
- Positive: straightforward client integration and controller structure.
- Negative / trade-offs we accept: multiple round-trips on aggregated screens; versioning still open.
- Follow-ups: pagination/search conventions, uniform response envelope ([TDR-018](TDR-018-api-response-format.md)).

## Verification
Each resource exposes REST endpoints with standard methods and status codes; list endpoints paginate; the React client calls them through one API client.

## Revisit when
Aggregated screens need many chained calls, or breaking changes require a versioning scheme.
