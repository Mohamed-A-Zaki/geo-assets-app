# TDR-002: Use a monorepo with npm workspaces and Turborepo

- **Status:** Approved
- **Date:** 2026-12-10
- **Related:** [PRD-004](../prds/PRD-004-responsive-web-capacity.md), [TDR-001](TDR-001-reuse-current-stack.md)

## Context
The app has a web frontend, an API, and shared types. A single repository keeps versions and types aligned for a small team, and the current project already uses npm workspaces with Turborepo. The target is 50 users and 10,000 assets.

## Options offered and your choice
**Assumption:** npm workspaces plus Turborepo is part of the reused current stack. Assumed default, confirmed by the user in the summary.

## Decision
Keep one repository managed by npm workspaces and Turborepo, with `apps/web`, `apps/api`, and shared packages under `packages/`. Turborepo caches build, typecheck, lint, and test tasks.

## Options considered
### Option A: npm workspaces + Turborepo (chosen)
- Pros: existing setup; shared types; cached tasks.
- Cons: root tooling must stay consistent across workspaces.
### Option B: Single package
- Pros: simplest layout.
- Cons: mixes frontend and backend dependencies and builds.
### Option C: pnpm + Nx
- Pros: fast and feature-rich.
- Cons: migration cost with no product benefit now.

## Consequences
- Positive: one install; shared types; consistent scripts.
- Negative / trade-offs we accept: a single lockfile and coordinated upgrades.
- Follow-ups: workspace boundaries are defined in `SDD/ARCHITECTURE.md`.

## Verification
`npm install` at the root links all workspaces, and `npm run typecheck`, `npm test`, and `npm run build` succeed through Turborepo.

## Revisit when
The team grows enough to need independent release cycles per app.
