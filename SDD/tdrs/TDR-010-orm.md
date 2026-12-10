# TDR-010: Use TypeORM for data access

- **Status:** Approved
- **Date:** 2026-12-10
- **Related:** [TDR-008](TDR-008-backend-framework.md), [TDR-011](TDR-011-database.md), [PRD-002](../prds/PRD-002-tenant-data-isolation.md), [PRD-005](../prds/PRD-005-single-organization-admin.md)

## Context
The backend maps relational tables to code and enforces constraints such as the single Organization Admin per organization and organization-scoped uniqueness. The spec fixes TypeORM as the ORM on PostgreSQL/PostGIS. This decision records the ORM and its entity/constraint approach.

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Use TypeORM to model PostgreSQL tables as entities and to access data. Entities represent `organizations`, `users`, `categories`, and `assets`, with UUID primary keys and explicit relations. Uniqueness and single-admin constraints are expressed in the database (unique constraints, and a partial unique index for one Organization Admin per organization) as well as validated in services. N+1-prone relations are loaded explicitly.

## Options considered
### Option A: TypeORM (chosen)
- Pros: decorator entities, migrations, good NestJS integration, supports custom types/constraints for PostGIS; matches the spec.
- Cons: implicit behaviors and a heavy query builder; must avoid accidental lazy-loading pitfalls.
### Option B: Prisma
- Pros: type-safe client, great DX.
- Cons: PostGIS support needs raw SQL. Why not: the spec fixes TypeORM and PostGIS is central.
### Option C: Knex / raw SQL
- Pros: full SQL control.
- Cons: more manual mapping and no entity modeling. Why not: the spec fixes TypeORM.

## Consequences
- Positive: entities and migrations in one tool, NestJS-native integration.
- Negative / trade-offs we accept: must be explicit about relations and constraints; migrations are mandatory ([TDR-012](TDR-012-migrations.md)).
- Follow-ups: entity definitions and indexes in the Database Design step.

## Verification
Entities map to the tables; a migration creates them with the uniqueness constraints and the partial unique admin index; repository queries return expected data with explicit relations.

## Revisit when
TypeORM blocks a needed PostGIS query pattern, or a stronger type-safe data layer is required.
