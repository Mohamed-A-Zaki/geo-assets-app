# PRD-011: Category names are unique and case-sensitive

- **Status:** Approved
- **Date:** 2026-12-10
- **Feature:** [FEAT-002](../features/FEAT-002-asset-categories.md)
- **Related:** [PRD-010](PRD-010-category-fields.md)

## Context
Duplicate category names make classification confusing.

## Options offered and your choice
**Question:** Must a category name be unique?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Unique and case-insensitive | ✅ | |
| B | Unique and case-sensitive | | ✅ |
| C | Duplicate names allowed | | |
| D | Not decided yet | | |

**Outcome:** Approved: option B chosen.

## Decision
A category name must be unique across the system, compared with case sensitivity: names that differ only by letter case are allowed.

## Consequences
Creating or renaming a category to an existing exact name is rejected.

## Acceptance criteria
- **Given** an existing category, **When** a System Admin saves another category with exactly the same name, **Then** it is rejected.
- **Given** an existing category, **When** a System Admin saves a name differing only in letter case, **Then** it is accepted.
- **Given** an existing category, **When** it is renamed to its own current name, **Then** the save is accepted.
