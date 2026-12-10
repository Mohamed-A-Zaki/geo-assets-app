# TDR-025: Test the API with Vitest and Supertest

- **Status:** Approved
- **Date:** 2026-12-10
- **Related:** [PRD-001](../prds/PRD-001-user-roles-and-permissions.md), [PRD-004](../prds/PRD-004-responsive-web-capacity.md), [TDR-009](TDR-009-nestjs-backend.md), [TDR-024](TDR-024-frontend-testing.md)

## Context
The API holds the authoritative rules: authentication, role enforcement, validation, asset numbering, proximity, and permanent deletion. These must be tested against a real database with PostGIS, not mocks.

## Options offered and your choice
**Assumption:** The backend half of the testing question in [TDR-024](TDR-024-frontend-testing.md): Vitest + Supertest. Assumed default, confirmed by the user in the summary.

## Decision
Use Vitest with Supertest for API integration tests against a dedicated PostgreSQL + PostGIS test database, plus unit tests for services. Cover 401, 403, validation errors, successful CRUD, pagination, proximity at the 50 m boundary, asset-number uniqueness, and permanent deletion.

## Options considered
### Option A: Vitest + Supertest (chosen)
- Pros: same runner as the frontend; real HTTP tests; existing setup.
- Cons: needs a test database and cleanup.
### Option B: Jest + Supertest
- Pros: mature.
- Cons: a second runner and transform configuration.
### Option C: Manual testing
- Pros: no setup.
- Cons: no regression safety for critical rules.

## Consequences
- Positive: critical server rules are verified automatically.
- Negative / trade-offs we accept: integration tests are slower than unit tests.
- Follow-ups: isolate test data per run and reset between tests.

## Verification
`npm test --workspace apps/api` passes against the test database and covers the critical rules listed above.

## Revisit when
The API grows enough to need contract tests or a separate test environment.
