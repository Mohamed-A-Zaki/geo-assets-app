# TDR-006: Use TanStack Query and Zustand for frontend state and data

- **Status:** Approved
- **Date:** 2026-12-10
- **Related:** [PRD-004](../prds/PRD-004-responsive-web-capacity.md), [TDR-004](TDR-004-react-vite-spa.md)

## Context
The SPA has two kinds of state: server data (assets, categories, users, dashboard totals) that must stay fresh, and small client state (session, language, UI filters). Mixing them in one store causes stale data and boilerplate.

## Options offered and your choice
**Assumption:** TanStack Query + Zustand is part of the reused current stack. Assumed default, confirmed by the user in the summary.

## Decision
Use TanStack Query for all server data (fetching, caching, invalidation) and Zustand for small global client state such as the current session and language preference. Forms use Mantine Form ([TDR-007](TDR-007-mantine-form-notifications.md)).

## Options considered
### Option A: TanStack Query + Zustand (chosen)
- Pros: purpose-built server cache; minimal global store; existing code.
- Cons: two libraries to learn.
### Option B: Redux Toolkit + RTK Query
- Pros: one ecosystem; strong devtools.
- Cons: more boilerplate than the app needs.
### Option C: React Context + fetch
- Pros: no dependencies.
- Cons: manual caching, invalidation, and race handling.

## Consequences
- Positive: predictable cache invalidation after mutations.
- Negative / trade-offs we accept: query keys must be consistent across features.
- Follow-ups: none.

## Verification
Creating or editing an asset, category, or user refreshes the affected list, map, and dashboard without a full page reload.

## Revisit when
Client state grows complex enough to justify a single store or a different data layer.
