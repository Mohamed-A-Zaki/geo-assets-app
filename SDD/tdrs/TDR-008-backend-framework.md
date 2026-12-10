# TDR-008: Build the backend with NestJS 12.x and TypeScript (ESM)

- **Status:** Approved
- **Date:** 2026-12-10
- **Related:** [TDR-001](TDR-001-monorepo-and-tooling.md), [PRD-001](../prds/PRD-001-user-roles-and-access-scope.md), [PRD-002](../prds/PRD-002-tenant-data-isolation.md)

## Context
The API must enforce authentication, roles, and tenant isolation on the server, using feature modules with clear controllers, services, DTOs, and entities. The spec fixes NestJS 12.x with TypeScript, and recommends ESM. This decision records the backend framework, language, and module format.

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Use NestJS 12.x (`12.6.3` is the verified published version at spec time; install the latest stable `12.x` patch, keeping all `@nestjs/*` packages on the same major) with TypeScript in ESM mode, in `apps/api`. Organize the app as feature modules (`auth`, `users`, `organizations`, `categories`, `assets`, `platform`) with separate controllers, services, DTOs, and entities, plus `common` for guards, decorators, filters, and interceptors.

## Options considered
### Option A: NestJS 12.x + TypeScript, ESM (chosen)
- Pros: structured modules, built-in DI, guards, pipes, and testing utilities; ESM matches Node's direction and the Nest 12 CLI default; matches the spec.
- Cons: ESM can complicate some CommonJS dependencies; Nest 12 is a recent major.
### Option B: Express/Fastify with plain TypeScript
- Pros: minimal framework, full control.
- Cons: guards, DI, and testing structure must be built by hand. Why not: the spec fixes NestJS.
### Option C: NestJS with CommonJS
- Pros: broad compatibility with older tooling.
- Cons: goes against the recommended ESM path and the Vitest default. Why not: the spec recommends ESM.

## Consequences
- Positive: clear module boundaries, built-in validation/guards, strong testing utilities.
- Negative / trade-offs we accept: Nest 12 major-version discipline; ESM interop care.
- Follow-ups: feature-module layout, global validation pipe, exception filter for the API envelope.

## Verification
`npm run dev -w apps/api` starts the API; `npm run build -w apps/api` compiles; a feature module boots with dependency injection and TypeScript `strict`.

## Revisit when
Nest 12 ESM interop blocks a required dependency, or a newer Nest major becomes the stable target.
