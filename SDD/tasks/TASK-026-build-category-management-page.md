# TASK-026: Build the category management page

- **Status:** Blocked
- **Date:** 2026-12-10
- **Feature:** [FEAT-002](../features/FEAT-002-asset-categories.md)
- **Kind:** Build
- **Depends on:** [TASK-025](TASK-025-add-web-category-api-and-query-hooks.md), [TASK-019](TASK-019-add-user-menu-and-sign-out.md), [TASK-020](TASK-020-build-account-management-page.md)
- **Blocked by:** [TASK-025](TASK-025-add-web-category-api-and-query-hooks.md), [TASK-019](TASK-019-add-user-menu-and-sign-out.md), [TASK-020](TASK-020-build-account-management-page.md) (Done)
- **Sources:** [PRD-001](../prds/PRD-001-user-roles-and-permissions.md), [PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md), [PRD-004](../prds/PRD-004-responsive-web-capacity.md), [PRD-010](../prds/PRD-010-category-fields.md), [PRD-011](../prds/PRD-011-category-name-uniqueness.md), [PRD-012](../prds/PRD-012-category-deletion-guard.md), [TDR-006](../tdrs/TDR-006-tanstack-query-zustand.md), [TDR-007](../tdrs/TDR-007-mantine-form-notifications.md), [TDR-016](../tdrs/TDR-016-server-side-pagination.md), [TDR-019](../tdrs/TDR-019-nestjs-guards-roles.md), [TDR-024](../tdrs/TDR-024-frontend-testing.md), [DB-004](../DATABASE.md#db-004), [DB-007](../DATABASE.md#db-007), [DB-017](../DATABASE.md#db-017), [DS-018](../design-system/README.md#ds-018), [DS-022](../design-system/README.md#ds-022), [DS-024](../design-system/README.md#ds-024), [ARCH-005](../ARCHITECTURE.md#arch-005), [ARCH-010](../ARCHITECTURE.md#arch-010), [ARCH-015](../ARCHITECTURE.md#arch-015), [ARCH-028](../ARCHITECTURE.md#arch-028), [ARCH-034](../ARCHITECTURE.md#arch-034)
- **Touches:** apps/web/src/features/categories/pages/categories-page.tsx, apps/web/src/features/categories/components/category-form-modal.tsx, apps/web/src/features/categories/components/category-delete-dialog.tsx, apps/web/src/features/categories/routes.tsx, apps/web/src/features/categories/index.ts, apps/web/src/app/router.tsx, apps/web/src/app/app-shell.tsx, apps/web/src/shared/i18n/locales/ar.json, apps/web/src/shared/i18n/locales/en.json, apps/web/src/features/categories/__tests__/categories.test.tsx
- **Thread:** None
- **Issue:** [#65](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/65)

## What
Build the category management screen with a paginated table and create, edit, and delete flows.

**Out of scope:** the category API and query hooks ([TASK-025](TASK-025-add-web-category-api-and-query-hooks.md)); using the category list in the asset form ([FEAT-003](../features/FEAT-003-asset-management.md)); search, filter, or sort controls (not in [FEAT-002](../features/FEAT-002-asset-categories.md)).

## Why
[PRD-010](../prds/PRD-010-category-fields.md) to [PRD-012](../prds/PRD-012-category-deletion-guard.md) define the flow, [PRD-001](../prds/PRD-001-user-roles-and-permissions.md) restricts writes to System Admin, and [PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md)/[PRD-004](../prds/PRD-004-responsive-web-capacity.md) require Arabic/English, RTL, and mobile layouts. [DS-018](../design-system/README.md#ds-018) provides the data-table, form, modal, notification, and pagination components; [ARCH-015](../ARCHITECTURE.md#arch-015) and [ARCH-028](../ARCHITECTURE.md#arch-028) place them in the feature and route tree.

## How
1. Page (`pages/categories-page.tsx`): a Mantine `Table` in a `ScrollArea` with Name, Description, and Actions columns; the server order is newest first; show the total and a `Pagination` control; loading skeleton; empty state; error state with retry. On small screens render cards instead of a horizontally scrolling table ([DS-018](../design-system/README.md#ds-018), [PRD-004](../prds/PRD-004-responsive-web-capacity.md)).
2. Create/edit modal (`components/category-form-modal.tsx`): Mantine `Modal` + `useForm`; create and edit share the form; `name` is required, trimmed, 1-200 characters; `description` is optional and at most 1000; map `VALIDATION_ERROR` details and `CATEGORY_NAME_TAKEN` to inline field errors; show a success notification; close and refresh the list.
3. Delete dialog (`components/category-delete-dialog.tsx`): confirm the permanent delete; on `CATEGORY_IN_USE` show an error that the category still has assets and keep it; never show delete actions to a Viewer.
4. Routes: add `routes.tsx` exporting `/categories`, export it from `index.ts`, and mount it in `app/router.tsx` under the protected `RequireAuth` branch from [TASK-018](TASK-018-build-sign-in-page.md); allow both roles.
5. Navigation: add a Categories `NavLink` in `app/app-shell.tsx` using the existing `nav.categories` key from [TASK-002](TASK-002-add-i18n-and-rtl-foundation.md), visible to both roles, following the nav pattern from [TASK-020](TASK-020-build-account-management-page.md).
6. i18n: add feature keys to `ar.json` and `en.json` (title, add, edit, delete, name, description, empty, delete confirmation, in-use error, saved, deleted, load error, actions, total, and form validation), with Arabic RTL labels from [PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md).
7. Tests (`__tests__/categories.test.tsx`): list and pagination; create; exact duplicate inline error; case-different name accepted; trim; edit; delete; delete-in-use error; Viewer sees the list but no create/edit/delete controls; Arabic and English labels; RTL direction; keyboard focus reaches the form and dialog. Run `npm run typecheck`, `npm run lint`, and `npm test -w @geo/web`.

## Acceptance criteria
- **Given** a System Admin opens `/categories`, **Then** the table lists categories newest first with the total and working pagination ([TDR-016](../tdrs/TDR-016-server-side-pagination.md), Q4).
- **Given** a create with only a name, **Then** the category is saved and the description is empty ([PRD-010](../prds/PRD-010-category-fields.md)).
- **Given** an exact duplicate name, **Then** an inline name error appears; a case-different name succeeds; renaming to the same name succeeds ([PRD-011](../prds/PRD-011-category-name-uniqueness.md), Q3).
- **Given** a delete for an unused category, **Then** it disappears after confirmation; **Given** a category with assets, **Then** an in-use error appears and the row remains ([PRD-012](../prds/PRD-012-category-deletion-guard.md)).
- **Given** a Viewer, **Then** the list is visible and create, edit, and delete controls are absent; the API still returns 403 ([PRD-001](../prds/PRD-001-user-roles-and-permissions.md), [TDR-019](../tdrs/TDR-019-nestjs-guards-roles.md)).
- **Given** Arabic or English, **Then** labels are translated, Arabic renders RTL, and the mobile layout does not scroll the page horizontally ([PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md), [PRD-004](../prds/PRD-004-responsive-web-capacity.md)).
- **Given** the list request fails, **Then** an error state with retry appears ([ARCH-034](../ARCHITECTURE.md#arch-034)).

## Blockers
- [TASK-025](TASK-025-add-web-category-api-and-query-hooks.md), [TASK-019](TASK-019-add-user-menu-and-sign-out.md), and [TASK-020](TASK-020-build-account-management-page.md) must be Done.

## Open questions
- None.

## Planning decisions
**Q2:** Should the category list endpoint be paginated?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Full list, name order | ✅ | |
| B | Paginate like assets | | ✅ |
| C | Not decided yet | | |

**Outcome:** Approved: option B chosen. The page renders server-side pagination with a total and a page control ([TDR-016](../tdrs/TDR-016-server-side-pagination.md)).

**Q3:** How should the category name handle surrounding whitespace?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Trim and reject blank | ✅ | ✅ |
| B | Keep as entered | | |
| C | Trim and allow empty | | |
| D | Not decided yet | | |

**Outcome:** Approved: option A chosen. The form trims the name and shows a required error for blank input.

**Q4:** What order should the category list use?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Name ascending | ✅ | |
| B | Newest first | | ✅ |
| C | Not decided yet | | |

**Outcome:** Approved: option B chosen. The page displays the server's `created_at DESC, id DESC` order and does not re-sort client-side.

## Spec changes
None.
