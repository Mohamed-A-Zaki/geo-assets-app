# TDR-001: Use a Turborepo monorepo with npm Workspaces

- **Status:** Approved
- **Date:** 2026-12-10
- **Related:** [PRD-001](../prds/PRD-001-user-roles-and-access-scope.md), [PRD-002](../prds/PRD-002-tenant-data-isolation.md)

## Context
One codebase must hold a React web app, a NestJS API, and shared packages (design system, shared types, config). The spec fixes TypeScript everywhere and asks for a single monorepo with consistent dev/build/test tasks, and it fixes npm as the package manager. This decision records how the repository and task runner are organized.

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Manage the project as a single Turborepo monorepo using npm Workspaces (`apps/*`, `packages/*`). Node.js runs the NestJS app and the build tooling. TypeScript is used in every app and package with `strict` enabled. The root `package.json` holds the workspaces, a pinned npm version in `packageManager`, and Turborepo scripts (`dev`, `build`, `lint`, `typecheck`, `test`, `test:coverage`). Keep one `package-lock.json` and use `npm ci` in CI.

## Options considered
### Option A: Turborepo + npm Workspaces (chosen)
- Pros: one repo, shared config and types, a cached task graph, one lockfile; matches the spec and the npm choice.
- Cons: tooling setup overhead; workspaces hoisting can complicate some packages; needs discipline to keep packages decoupled.
### Option B: Separate repositories per app
- Pros: independent releases and access control.
- Cons: duplicated config, harder shared types, more CI. Why not: the spec explicitly asks for a single monorepo.
### Option C: pnpm or Yarn workspaces
- Pros: faster installs (pnpm) or familiar tooling.
- Cons: the spec fixes npm; mixing would add a second lockfile. Why not: conflicts with the stated package-manager decision.

## Consequences
- Positive: shared TypeScript types/config, one install, cached builds.
- Negative / trade-offs we accept: Turborepo and workspace wiring to maintain; hoisting can surprise some tooling.
- Follow-ups: pin Node versions, add shared ESLint/Prettier config.

## Verification
`npm install` at the root installs all workspaces; `npm run build`, `npm run lint`, `npm run typecheck`, and `npm test` run through Turborepo without errors.

## Revisit when
Build times need remote caching, the apps must split into separate repositories, or npm Workspaces block a needed package.
