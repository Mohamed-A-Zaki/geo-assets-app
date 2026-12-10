# TDR-002: Build the frontend with React, Vite, and TypeScript

- **Status:** Approved
- **Date:** 2026-12-10
- **Related:** [TDR-001](TDR-001-monorepo-and-tooling.md)

## Context
The product is a data-dense admin application with client-side navigation and an interactive map. The spec fixes a React single-page app built with Vite and written in TypeScript, inside the monorepo. This decision records the frontend framework and build tool.

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
The web app is a React single-page application built with Vite and written in TypeScript, created in `apps/web` of the monorepo. Routing is client-side. The build output is static assets.

## Options considered
### Option A: React + Vite + TypeScript (chosen)
- Pros: fast dev server and build, small config, strong TypeScript support; matches the spec and the team's stack.
- Cons: client-side rendering only; SEO of a private admin app is not a concern.
### Option B: Next.js (React with SSR)
- Pros: server rendering and file-based routing built in.
- Cons: server rendering is unneeded for an authenticated admin app and adds a runtime to host. Why not: the spec fixes Vite and an SPA.
### Option C: Vue or Angular
- Pros: mature frameworks with strong tooling.
- Cons: different ecosystem than the spec. Why not: the spec fixes React.

## Consequences
- Positive: simple static deployment of the web app, fast builds, strong typing.
- Negative / trade-offs we accept: no server-side rendering; initial load is a JS bundle.
- Follow-ups: provider composition (Mantine, Query, direction), bundle-size awareness.

## Verification
`npm run dev -w apps/web` serves the app; `npm run build -w apps/web` produces static assets; TypeScript type-checks with `strict`.

## Revisit when
SEO or server rendering becomes a requirement, or the SPA bundle grows beyond acceptable load times.
