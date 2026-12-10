# Features

| ID | Feature | Status | Depends on | Summary | Issue |
|---|---|---|---|---|---|
| [FEAT-001](FEAT-001-organizations-and-registration.md) | Organizations & Registration | Designing | None | Organization registration, single Organization Admin, and tenant isolation. | [#5](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/5) |
| [FEAT-002](FEAT-002-authentication-and-roles.md) | Authentication & Roles | Planned later | [FEAT-001](FEAT-001-organizations-and-registration.md) | Login/logout, access token, and role-based access control. | [#6](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/6) |
| [FEAT-003](FEAT-003-categories.md) | Categories | Planned later | [FEAT-002](FEAT-002-authentication-and-roles.md) | Categories CRUD scoped to the organization. | [#7](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/7) |
| [FEAT-004](FEAT-004-assets.md) | Assets | Planned later | [FEAT-003](FEAT-003-categories.md) | Assets CRUD with status, code, category, and location. | [#8](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/8) |
| [FEAT-005](FEAT-005-geospatial-map.md) | Geospatial Map | Planned later | [FEAT-004](FEAT-004-assets.md) | Interactive map, asset markers, location picking, GeoJSON. | [#9](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/9) |
| [FEAT-006](FEAT-006-organization-dashboard.md) | Organization Dashboard | Planned later | [FEAT-004](FEAT-004-assets.md) | Organization-scoped statistics and recent assets. | [#10](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/10) |
| [FEAT-007](FEAT-007-platform-administration.md) | Platform Administration | Planned later | [FEAT-002](FEAT-002-authentication-and-roles.md), [FEAT-006](FEAT-006-organization-dashboard.md) | Platform dashboard and read-only oversight of organizations. | [#11](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/11) |

Statuses and gates: see the stage table in the `feature-template.md` reference of the prd-writer skill, or `spec-driven-development/references/steps.md`.
