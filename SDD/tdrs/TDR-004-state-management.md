# TDR-004: Use TanStack Query for server state and Zustand for client state

- **Status:** Approved
- **Date:** 2026-12-10
- **Related:** [TDR-002](TDR-002-frontend-framework-and-build.md), [PRD-001](../prds/PRD-001-user-roles-and-access-scope.md), [PRD-002](../prds/PRD-002-tenant-data-isolation.md)

## Context
The app mixes data that comes from the API (assets, categories, dashboards) with local UI state (sidebar state, temporary filters, selected asset, map tool state). Mixing the two causes duplicated sources of truth. The spec fixes TanStack Query for server state and Zustand for client-side global state, keeping them separate. This decision records the state strategy.

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Use TanStack Query for all server state: fetching, caching, refetching, and mutations for API data. Use Zustand for client-side global UI state only (sidebar, temporary filters, selected asset, map UI state). Do not store a parallel copy of API data in Zustand; server data stays under TanStack Query as the single source of truth.

## Options considered
### Option A: TanStack Query + Zustand (chosen)
- Pros: clear split of server vs client state, caching and refetch built in, minimal client store; matches the spec.
- Cons: two libraries to learn; query keys and invalidation need discipline.
### Option B: Redux Toolkit (with RTK Query)
- Pros: one framework for both state types, strong dev tools.
- Cons: heavier boilerplate for an MVP. Why not: the spec fixes TanStack Query + Zustand.
### Option C: Context + plain hooks only
- Pros: no extra dependencies.
- Cons: manual caching, refetching, and invalidation become error-prone. Why not: poor fit for data-dense API screens.

## Consequences
- Positive: predictable caching and refetching, a small UI store, fewer duplicated states.
- Negative / trade-offs we accept: query-key conventions and invalidation must be designed carefully.
- Follow-ups: define query-key conventions and mutation invalidation rules.

## Verification
API-backed screens read data through TanStack Query; UI-only state lives in Zustand; no server data is mirrored into Zustand.

## Revisit when
State management needs outgrow this split, or TanStack Query/Zustand major versions change the integration.
