# Product decisions (PRDs)

One decision per file. `Feature: None (project-wide)` marks rules that apply everywhere. The feature map is in [`features/README.md`](../features/README.md).

## Index

| ID | Decision | Feature | Status | Summary |
|---|---|---|---|---|
| [PRD-001](PRD-001-user-roles-and-permissions.md) | Two roles with fixed permissions | None (project-wide) | Approved | System Admin manages; Viewer is read-only; the server enforces both. |
| [PRD-002](PRD-002-single-agency-data-visibility.md) | All signed-in users see all agency data | None (project-wide) | Approved | One agency, no organization or per-user scoping. |
| [PRD-003](PRD-003-arabic-default-bilingual-interface.md) | Arabic-default bilingual interface | None (project-wide) | Approved | Arabic default with an English switch, remembered per user. |
| [PRD-004](PRD-004-responsive-web-capacity.md) | Responsive web app sized for 50 users and 10,000 assets | None (project-wide) | Approved | Browser-based on desktop and mobile, simple, at the target volume. |
| [PRD-005](PRD-005-email-password-sign-in-out.md) | Sign in with email and password, sign out to end the session | [FEAT-001](../features/FEAT-001-authentication-and-roles.md) | Approved | Email and password sign-in; sign-out ends the session. |
| [PRD-006](PRD-006-system-admin-manages-accounts.md) | System Admin manages user accounts without deleting them | [FEAT-001](../features/FEAT-001-authentication-and-roles.md) | Approved | Create, edit, deactivate, and reactivate; no public registration. |
| [PRD-007](PRD-007-account-email-uniqueness.md) | Account email is unique and case-sensitive | [FEAT-001](../features/FEAT-001-authentication-and-roles.md) | Approved | Exact-case uniqueness across accounts. |
| [PRD-008](PRD-008-password-minimum-length.md) | Passwords must be at least 8 characters | [FEAT-001](../features/FEAT-001-authentication-and-roles.md) | Approved | Minimum length of 8; no extra composition rules. |
| [PRD-009](PRD-009-deactivated-account-loses-access.md) | A deactivated account loses access immediately | [FEAT-001](../features/FEAT-001-authentication-and-roles.md) | Approved | No sign-in and active session ends; reactivation restores access. |
| [PRD-010](PRD-010-category-fields.md) | A category has a name and an optional description | [FEAT-002](../features/FEAT-002-asset-categories.md) | Approved | Required name, optional free-text description. |
| [PRD-011](PRD-011-category-name-uniqueness.md) | Category names are unique and case-sensitive | [FEAT-002](../features/FEAT-002-asset-categories.md) | Approved | Exact-name uniqueness; letter case can differ. |
| [PRD-012](PRD-012-category-deletion-guard.md) | A category can be deleted only when it has no assets | [FEAT-002](../features/FEAT-002-asset-categories.md) | Approved | Deletion blocked while any asset uses the category. |
| [PRD-013](PRD-013-asset-fields.md) | Asset fields and which are required | [FEAT-003](../features/FEAT-003-asset-management.md) | Approved | Fixed field set with required name, category, status, and location. |
| [PRD-014](PRD-014-auto-generated-asset-number.md) | The system generates a unique asset number | [FEAT-003](../features/FEAT-003-asset-management.md) | Approved | Automatic, unique, not editable; format decided later. |
| [PRD-015](PRD-015-asset-statuses.md) | Asset status is one of three values | [FEAT-003](../features/FEAT-003-asset-management.md) | Approved | Good, Needs Maintenance, Out of Service. |
| [PRD-016](PRD-016-required-asset-location.md) | Every asset must have a geographic location | [FEAT-003](../features/FEAT-003-asset-management.md) | Approved | Location required and cannot be cleared. |
| [PRD-017](PRD-017-one-optional-asset-image.md) | An asset has one optional image | [FEAT-003](../features/FEAT-003-asset-management.md) | Approved | At most one image; add, replace, or remove. |
| [PRD-018](PRD-018-automatic-registration-date.md) | The registration date is set automatically and cannot be edited | [FEAT-003](../features/FEAT-003-asset-management.md) | Approved | Set at creation; immutable. |
| [PRD-019](PRD-019-permanent-asset-deletion.md) | Deleting an asset is permanent | [FEAT-003](../features/FEAT-003-asset-management.md) | Approved | Removed everywhere; cannot be restored. |
| [PRD-020](PRD-020-map-display-and-status-distinction.md) | The map shows every asset and distinguishes its status | [FEAT-004](../features/FEAT-004-interactive-map.md) | Approved | All assets as status-distinct markers; details on selection. |
| [PRD-021](PRD-021-set-location-on-map.md) | Location is set by picking a point on the map | [FEAT-004](../features/FEAT-004-interactive-map.md) | Approved | System Admin picks a point on create and edit. |
| [PRD-022](PRD-022-search-and-filter.md) | Search by name or number and filter by status and category | [FEAT-004](../features/FEAT-004-interactive-map.md) | Approved | Combined search and filters on list and map. |
| [PRD-023](PRD-023-proximity-duplicate-warning.md) | Warn and ask for confirmation when a new asset is within 50 meters of another | [FEAT-004](../features/FEAT-004-interactive-map.md) | Approved | Proximity warning within 50 m with explicit confirmation. |
| [PRD-024](PRD-024-dashboard-indicators.md) | Dashboard shows total assets, by category, and by status | [FEAT-005](../features/FEAT-005-dashboard.md) | Approved | Read-only indicators for both roles. |

## Not approved (pending)

None. Every decision in this folder is Approved.

## Glossary

- **Asset:** a physical field item the agency manages, such as a street light, tree, or guide sign.
- **Asset number:** the automatically generated identifier shown for an asset.
- **Category:** the classification of an asset, with a name and an optional description.
- **System Admin:** the role that manages assets, categories, and user accounts.
- **Viewer:** the read-only role that can view assets, search, use the map, and see the dashboard.
- **Good / Needs Maintenance / Out of Service:** the three asset statuses (بحالة جيدة / يحتاج إلى صيانة / خارج الخدمة).

## Assumed defaults

These were assumed and confirmed by the user in the summary:

- Passwords are at least 8 characters ([PRD-008](PRD-008-password-minimum-length.md)).
- The registration date is set automatically and is not editable ([PRD-018](PRD-018-automatic-registration-date.md)).
- The category description is optional ([PRD-010](PRD-010-category-fields.md)).
- Asset notes are optional ([PRD-013](PRD-013-asset-fields.md)).
- The System Admin can create and assign both roles ([PRD-006](PRD-006-system-admin-manages-accounts.md)).

## Out of scope / for later ADRs

- Public registration, self-service password reset, email verification, single sign-on, and multi-factor authentication.
- Audit log or asset history, exporting data, bulk import, multiple images per asset, and maintenance work orders.
- Technical choices that belong to the TDRs: map provider and tiles, image storage, session and token lifetime, and the asset number format.
