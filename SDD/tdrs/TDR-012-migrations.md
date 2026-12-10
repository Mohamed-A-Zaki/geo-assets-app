# TDR-012: Manage schema changes with TypeORM migrations

- **Status:** Approved
- **Date:** 2026-12-10
- **Related:** [TDR-010](TDR-010-orm.md), [TDR-011](TDR-011-database.md)

## Context
The schema must evolve predictably across development, test, and production, including the PostGIS extension and indexes. The spec requires migrations instead of relying on `synchronize` in production. This decision records the schema-change process.

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Manage all schema changes with TypeORM migrations. `synchronize` is disabled in production (and not relied on in any shared environment). Each migration is versioned, reviewed, and run as a deploy step. Seed data (such as the Platform Admin) is applied by a separate, explicit seed step, not by `synchronize`.

## Options considered
### Option A: TypeORM migrations (chosen)
- Pros: repeatable, reviewable, reversible changes; integrates with TypeORM entities; matches the spec.
- Cons: migrations must be written and reviewed; drift if entities change without a migration.
### Option B: `synchronize: true`
- Pros: effortless schema updates in development.
- Cons: destructive and unsafe in production. Why not: explicitly disallowed by the spec for production.
### Option C: External migration tool (e.g. node-pg-migrate)
- Pros: independent of the ORM.
- Cons: duplicates schema knowledge outside entities. Why not: TypeORM migrations keep schema and entities together.

## Consequences
- Positive: controlled, auditable schema history; safe production changes.
- Negative / trade-offs we accept: every entity change needs a migration; migrations must be tested against PostGIS.
- Follow-ups: define the migrations workflow and the Platform Admin seed step.

## Verification
Running migrations from a clean database produces the full schema (tables, constraints, PostGIS extension, spatial index); app startup does not auto-synchronize in production.

## Revisit when
The migration workflow becomes hard to manage, or a schema-as-code tool proves better for the team.
