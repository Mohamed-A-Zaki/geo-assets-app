# TDR-014: Use TypeORM with versioned migrations

- **Status:** Approved
- **Date:** 2026-12-10
- **Related:** [PRD-007](../prds/PRD-007-account-email-uniqueness.md), [PRD-011](../prds/PRD-011-category-name-uniqueness.md), [PRD-012](../prds/PRD-012-category-deletion-guard.md), [PRD-013](../prds/PRD-013-asset-fields.md), [PRD-015](../prds/PRD-015-asset-statuses.md), [PRD-018](../prds/PRD-018-automatic-registration-date.md), [PRD-019](../prds/PRD-019-permanent-asset-deletion.md), [TDR-013](TDR-013-postgresql-postgis.md)

## Context
The schema covers accounts, categories, assets, and their relations and constraints. Changes must be reproducible across local, preview, and production environments, and the current code already uses TypeORM.

## Options offered and your choice
**Assumption:** TypeORM with migrations is part of the reused current stack. Assumed default, confirmed by the user in the summary.

## Decision
Use TypeORM with explicit, versioned migrations. Define entities in code, keep `synchronize: false` outside local throwaway databases, and run migrations as a deploy step. Foreign keys and unique constraints enforce the PRD rules where possible.

## Options considered
### Option A: TypeORM + migrations (chosen)
- Pros: existing code; entities and migrations in TypeScript.
- Cons: verbose migrations; discipline required to avoid drift.
### Option B: Prisma
- Pros: strong type safety and tooling.
- Cons: replaces the existing data layer.
### Option C: Raw SQL
- Pros: full control.
- Cons: no entity mapping; more manual work.

## Consequences
- Positive: reproducible schema changes and reviewable migrations.
- Negative / trade-offs we accept: every schema change needs a migration.
- Follow-ups: [TDR-013](TDR-013-postgresql-postgis.md) defines the database and [TDR-021](TDR-021-managed-postgresql-pooling.md) the hosting.

## Verification
Running migrations on an empty database recreates the full schema, and the schema matches the entities with no drift.

## Revisit when
TypeORM blocks a required database feature or a different migration workflow proves safer.
