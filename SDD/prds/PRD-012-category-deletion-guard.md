# PRD-012: A category can be deleted only when it has no assets

- **Status:** Approved
- **Date:** 2026-12-10
- **Feature:** [FEAT-002](../features/FEAT-002-asset-categories.md)
- **Related:** [PRD-010](PRD-010-category-fields.md), [PRD-013](PRD-013-asset-fields.md)

## Context
Deleting a category that still classifies assets would leave assets without a valid category.

## Options offered and your choice
**Question:** What happens when deleting a category that has assets?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Deletion is blocked until its assets are moved or deleted | ✅ | ✅ |
| B | Its assets are moved to another chosen category | | |
| C | The category and its assets are deleted together | | |
| D | Not decided yet | | |

**Outcome:** Approved: option A chosen.

## Decision
A category can be permanently deleted only when no asset references it. If any asset uses the category, deletion is refused with an error and the category and its assets remain unchanged.

## Consequences
To delete a category, the System Admin must first edit each asset to another category or delete those assets.

## Acceptance criteria
- **Given** a category with no assets, **When** a System Admin deletes it, **Then** it is removed.
- **Given** a category used by at least one asset, **When** a System Admin tries to delete it, **Then** the deletion is refused and the category and its assets remain.
- **Given** the last asset of a category is moved or deleted, **When** the System Admin deletes the category, **Then** it is removed.
