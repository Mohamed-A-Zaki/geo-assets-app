# FEAT-002: Authentication & Roles

- **Status:** Specifying
- **Date:** 2026-12-10
- **Epic:** [EPIC-001](../epics/EPIC-001-foundation-and-access.md)
- **Depends on:** [FEAT-001](FEAT-001-organizations-and-registration.md)
- **Issue:** [#6](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/6)

## Summary
Lets users log in and out and enforces the two account roles, so each role reaches only what it is allowed to reach. It turns the accounts created at registration into authenticated sessions, and it delivers organization profile editing once an authenticated organization context exists.

## In scope
- Login with email and password, and logout.
- Access token issued on successful login and presented on protected requests.
- Role-based access control for `PLATFORM_ADMIN` and `ORGANIZATION_ADMIN`.
- The current-user endpoint (identity and role).
- Organization profile editing by its Organization Admin ([PRD-014](../prds/PRD-014-organization-profile-editing-in-feat-002.md)).

## Out of scope
- Organization registration and account creation ([FEAT-001](FEAT-001-organizations-and-registration.md)).
- Refresh tokens (not part of the MVP).
- Password reset and email workflows (not part of the MVP).
- Custom roles and permissions (out of MVP scope).
