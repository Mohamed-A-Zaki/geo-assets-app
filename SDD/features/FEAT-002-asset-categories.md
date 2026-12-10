# FEAT-002: Asset Categories

- **Status:** Designing
- **Date:** 2026-12-10
- **Epic:** None
- **Depends on:** [FEAT-001](FEAT-001-authentication-and-roles.md)
- **Issue:** [#36](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/36)

## Summary
Lets the System Admin maintain the category list used to classify assets, such as street lights, trees, and guide signs. Viewers can see the categories but cannot change them.

## In scope
- Create, edit, and delete categories with a name and an optional description.
- Unique category names.
- Guard against deleting a category that still classifies assets.

## Out of scope
- Category hierarchy or nested categories.
- Per-category custom fields, icons, or colors.
- Bulk category operations.
