# PRD-010: A category has a name and an optional description

- **Status:** Approved
- **Date:** 2026-12-10
- **Feature:** [FEAT-002](../features/FEAT-002-asset-categories.md)
- **Related:** [PRD-011](PRD-011-category-name-uniqueness.md), [PRD-012](PRD-012-category-deletion-guard.md), [PRD-013](PRD-013-asset-fields.md)

## Context
Assets are grouped into categories such as street lights, trees, and guide signs. The business lists example categories but not their fields.

## Options offered and your choice
**Question:** What are the fields of an asset category?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Name only | ✅ | |
| B | Name and an optional description | | ✅ |
| C | Not decided yet | | |

**Outcome:** Approved: option B chosen.

## Decision
A category has a required name and an optional free-text description. The description may be empty.

## Consequences
The category form and list show both fields. The description is for the user only and is not used in rules.

## Acceptance criteria
- **Given** a System Admin, **When** they create a category with only a name, **Then** it is saved with an empty description.
- **Given** a System Admin, **When** they create a category with a name and a description, **Then** both are saved and shown.
- **Given** an empty name, **When** the category is submitted, **Then** it is rejected.
