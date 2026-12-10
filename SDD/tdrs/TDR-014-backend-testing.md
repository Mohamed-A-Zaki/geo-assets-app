# TDR-014: Test the backend with the NestJS test runner, Vitest, and Supertest

- **Status:** Approved
- **Date:** 2026-12-10
- **Related:** [TDR-008](TDR-008-backend-framework.md), [PRD-001](../prds/PRD-001-user-roles-and-access-scope.md), [PRD-002](../prds/PRD-002-tenant-data-isolation.md)

## Context
The backend must prove authentication, authorization, tenant isolation, constraints, and PostGIS queries on a real test database, not only with mocks. The spec recommends the NestJS 12 ESM default runner (Vitest) and Supertest for HTTP tests. This decision records the backend testing tools and scope.

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Use the NestJS 12 default test setup (Vitest, as generated for ESM projects) with `@nestjs/testing` (`Test`, `TestingModule`) for unit and integration tests, and Supertest for HTTP API end-to-end tests. Integration and tenant-isolation/constraint tests run against a dedicated test database with PostGIS enabled; mocking the database is not sufficient for isolation or composite-constraint tests.

## Options considered
### Option A: NestJS test runner (Vitest) + @nestjs/testing + Supertest (chosen)
- Pros: matches the ESM Nest 12 default, DI-friendly modules, real HTTP testing; matches the spec.
- Cons: needs a provisioned PostGIS test database; two levels of test setup.
### Option B: Jest + @nestjs/testing + Supertest
- Pros: long-standing Nest default for CommonJS.
- Cons: mismatched with the ESM/Vitest recommendation. Why not: the spec recommends ESM with Vitest.
### Option C: Unit tests with mocked repositories only
- Pros: fastest.
- Cons: cannot prove tenant isolation or DB constraints. Why not: the spec requires integration tests on a real test database.

## Consequences
- Positive: realistic coverage of auth, isolation, and spatial queries.
- Negative / trade-offs we accept: slower integration tests and test-database provisioning.
- Follow-ups: separate test database, PostGIS in test env, deterministic fixtures.

## Verification
`test` runs unit/integration tests; `test:e2e` (API) runs Supertest tests; tenant-isolation and constraint tests run against a real PostGIS test database.

## Revisit when
Test runtime becomes a bottleneck, or the Nest test runner changes its default.
