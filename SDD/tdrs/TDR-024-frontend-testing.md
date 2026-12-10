# TDR-024: Test the frontend with Vitest, React Testing Library, and Playwright

- **Status:** Approved
- **Date:** 2026-12-10
- **Related:** [PRD-004](../prds/PRD-004-responsive-web-capacity.md), [TDR-004](TDR-004-react-vite-spa.md)

## Context
The UI has authentication flows, role-gated screens, forms, the map, and the dashboard. It needs fast component tests and a few realistic browser tests that cover the main journeys in both languages.

## Options offered and your choice
**Question:** What is the testing stack?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Vitest + React Testing Library + Playwright for the UI, and Vitest + Supertest for the API | ✅ | ✅ |
| B | Jest + Testing Library + Cypress | | |
| C | Not decided yet | | |

**Outcome:** Approved: option A chosen. This TDR covers the frontend part; the backend part is in [TDR-025](TDR-025-backend-testing.md).

## Decision
Use Vitest with React Testing Library for unit and component tests, and Playwright for end-to-end tests of sign-in, role-gated navigation, asset creation, search and filter, map display, and dashboard. Tests run through Turborepo.

## Options considered
### Option A: Vitest + RTL + Playwright (chosen)
- Pros: fast; shares Vite config; strong e2e; existing setup.
- Cons: two test runners (unit and e2e).
### Option B: Jest + Cypress
- Pros: mature ecosystem.
- Cons: slower setup and a separate transform pipeline.
### Option C: Not decided yet
- Pros: none now.
- Cons: no safety net for the UI.

## Consequences
- Positive: fast feedback and realistic journey coverage.
- Negative / trade-offs we accept: e2e tests need a running API and database.
- Follow-ups: seed a dedicated test dataset for Playwright.

## Verification
`npm test` runs unit and component tests, and `npm run e2e` runs the Playwright journeys against a seeded environment.

## Revisit when
Visual regression or cross-browser matrices become requirements.
