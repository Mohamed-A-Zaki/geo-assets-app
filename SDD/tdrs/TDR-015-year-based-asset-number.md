# TDR-015: Generate asset numbers as a year-based sequence (AST-YYYY-NNNNNN)

- **Status:** Approved
- **Date:** 2026-12-10
- **Related:** [PRD-014](../prds/PRD-014-auto-generated-asset-number.md), [TDR-013](TDR-013-postgresql-postgis.md), [TDR-014](TDR-014-typeorm-migrations.md)

## Context
The system must generate a unique, human-readable asset number automatically and the user must not edit it. The number should make the creation year obvious while staying short.

## Options offered and your choice
**Question:** What is the format of the automatically generated asset number?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Sequential AST-000001 | ✅ | |
| B | Year-based sequence AST-2026-000001 | | ✅ |
| C | UUID only | | |
| D | Not decided yet | | |

**Outcome:** Approved: option B chosen.

## Decision
Generate the asset number as `AST-<creation year>-<six-digit sequence>`, for example `AST-2026-000001`. The sequence is per year and is allocated by the database. A unique constraint enforces it, and the value is immutable after creation.

## Options considered
### Option A: Sequential AST-000001 (recommended, not chosen)
- Pros: shortest and simplest.
- Cons: does not show the year and grows long over time.
### Option B: Year-based sequence (chosen)
- Pros: readable, shows the year, resets each year.
- Cons: needs a per-year sequence and year-boundary handling.
### Option C: UUID only
- Pros: globally unique without coordination.
- Cons: not human-readable for field staff.
### Option D: Not decided yet
- Pros: none now.
- Cons: blocks asset creation.

## Consequences
- Positive: readable identifiers with an obvious year.
- Negative / trade-offs we accept: the sequence logic must be transactional to avoid gaps or duplicates.
- Follow-ups: add a unique index on the asset number ([TDR-014](TDR-014-typeorm-migrations.md)).

## Verification
Creating assets in the same year yields increasing numbers, the first is `AST-<year>-000001`, duplicates are rejected, and the number cannot be edited.

## Revisit when
Numbering must include a category prefix or span multiple independent agencies.
