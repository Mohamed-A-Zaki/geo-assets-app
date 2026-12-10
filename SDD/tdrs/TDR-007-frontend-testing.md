# TDR-007: Test the frontend with Vitest, React Testing Library, and Playwright

- **Status:** Approved
- **Date:** 2026-12-10
- **Related:** [TDR-002](TDR-002-frontend-framework-and-build.md), [PRD-001](../prds/PRD-001-user-roles-and-access-scope.md), [PRD-002](../prds/PRD-002-tenant-data-isolation.md)

## Context
The spec requires unit, integration, and browser end-to-end tests for the frontend, covering loading, empty, error, and success states plus RTL and Arabic UI. This decision records the frontend testing tools and their split.

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Use Vitest for unit tests (utilities, hooks, small components), Vitest with React Testing Library (`@testing-library/react`, `@testing-library/dom`, `@testing-library/user-event`, `@testing-library/jest-dom`, `jsdom`) for integration tests of interactions and user flows, and Playwright for browser end-to-end journeys (login through categories/assets and the map). Tests assert user-visible behavior, not internal implementation.

## Options considered
### Option A: Vitest + React Testing Library + Playwright (chosen)
- Pros: fast Vite-native unit/integration tests, behavior-focused assertions, real-browser E2E; matches the spec.
- Cons: two test runners (Vitest and Playwright) to configure.
### Option B: Jest + React Testing Library + Cypress
- Pros: mature ecosystem.
- Cons: slower with Vite and a heavier E2E tool. Why not: the spec fixes Vitest and Playwright.
### Option C: Playwright only
- Pros: one tool, real browser coverage.
- Cons: slow feedback for unit-level logic. Why not: too coarse for component and hook tests.

## Consequences
- Positive: fast component feedback plus reliable end-to-end journeys.
- Negative / trade-offs we accept: maintaining two test setups; E2E needs a seeded backend.
- Follow-ups: test setup file, shared test utilities, deterministic seed data for E2E.

## Verification
`test` runs Vitest unit/integration tests; `test:e2e` runs Playwright journeys; tests cover loading, empty, error, and success states and RTL.

## Revisit when
A runner becomes unmaintained or E2E flakiness/run time becomes a bottleneck.
