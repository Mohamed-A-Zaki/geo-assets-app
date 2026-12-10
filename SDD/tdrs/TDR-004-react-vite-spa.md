# TDR-004: Build the frontend as a React + Vite SPA with React Router

- **Status:** Approved
- **Date:** 2026-12-10
- **Related:** [PRD-004](../prds/PRD-004-responsive-web-capacity.md), [TDR-003](TDR-003-separate-spa-rest-api.md)

## Context
The frontend is a logged-in, bilingual, map-centric application with no public SEO pages. The current code already uses React, Vite, TypeScript, and React Router, and the target scale is small.

## Options offered and your choice
**Assumption:** React + Vite + React Router is part of the reused current stack. Assumed default, confirmed by the user in the summary.

## Decision
Use React 18 with Vite and TypeScript, and React Router for client-side routing. Routes are guarded by the authenticated session and role.

## Options considered
### Option A: React + Vite + React Router (chosen)
- Pros: fast dev server; existing code; simple SPA deployment on Vercel.
- Cons: no built-in server rendering.
### Option B: Next.js
- Pros: SSR and file-based routing.
- Cons: rewrites the app and adds a server runtime not needed here.
### Option C: Vue or Angular
- Pros: viable alternatives.
- Cons: discards the existing React code and team familiarity.

## Consequences
- Positive: fast builds and a static SPA deliverable.
- Negative / trade-offs we accept: route-level code splitting is manual.
- Follow-ups: UI library in [TDR-005](TDR-005-mantine-tailwind-ui.md) and data fetching in [TDR-006](TDR-006-tanstack-query-zustand.md).

## Verification
`npm run build --workspace apps/web` produces a static bundle that runs behind the Vercel rewrite and serves all routes.

## Revisit when
Public, SEO-indexed pages or server rendering become a requirement.
