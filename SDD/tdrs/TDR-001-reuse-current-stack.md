# TDR-001: Reuse the current stack for the new business

- **Status:** Approved
- **Date:** 2026-12-10
- **Related:** [PRD-002](../prds/PRD-002-single-agency-data-visibility.md), [PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md), [PRD-004](../prds/PRD-004-responsive-web-capacity.md)

## Context
The project already contains a working TypeScript monorepo (Turborepo, React/Vite, Mantine/Tailwind, NestJS, TypeORM, PostgreSQL/PostGIS, Leaflet). The business changed to a single agency with 50 users and 10,000 assets, and the old business modules were removed. Reusing the proven stack avoids a rewrite and keeps the existing tooling, while the authentication mechanism must change to an access token plus a refresh token.

## Options offered and your choice
**Question:** Do we adopt the current stack for the new business?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Reuse the current stack | ✅ | |
| B | Partial change: same stack, authentication with an access token and a refresh token | | ✅ |
| C | Not decided yet | | |

**Outcome:** Approved: option B chosen. The current stack is reused, and authentication uses an access token plus a refresh token.

## Decision
Reuse the current stack: Turborepo, React + Vite, Mantine + Tailwind CSS, NestJS, TypeORM, PostgreSQL + PostGIS, and Leaflet. The only change is the authentication mechanism, which uses an access token and a refresh token ([TDR-017](TDR-017-access-refresh-jwt-cookies.md)).

## Options considered
### Option A: Reuse the current stack unchanged
- Pros: no rewrite; existing tooling, dependencies, and patterns.
- Cons: the old session approach does not match the requested token-based authentication.
### Option B: Reuse with token-based authentication (chosen)
- Pros: keeps the proven stack and adds the requested access/refresh token model.
- Cons: the authentication layer and its tests are reworked.
### Option C: Rebuild the stack
- Pros: a clean slate.
- Cons: high cost and risk for no product benefit.

## Consequences
- Positive: faster delivery; existing conventions and dependencies.
- Negative / trade-offs we accept: the auth module is rewritten, and stack versions stay as currently pinned.
- Follow-ups: [TDR-002](TDR-002-monorepo-npm-workspaces-turborepo.md) to [TDR-026](TDR-026-leaflet-osm.md) record the individual choices.

## Verification
`npm run typecheck` and `npm test` pass on the reused stack, and a sign-in, refresh, and sign-out flow works end to end.

## Revisit when
The stack blocks a hard requirement, or a core dependency reaches end of life.
