# FEAT-001: Authentication & Roles

- **Status:** Designing
- **Date:** 2026-12-10
- **Epic:** None
- **Depends on:** None
- **Issue:** [#35](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/35)

## Summary
Lets users sign in with an email and password, separates the System Admin from the read-only Viewer, and lets the System Admin manage user accounts. It is the foundation every other feature relies on for identity and permission.

## In scope
- Email and password sign-in and sign-out.
- Two roles, System Admin and Viewer, with fixed permissions.
- System Admin account management: create, edit, deactivate, and reactivate.
- Deactivated accounts lose access immediately.

## Out of scope
- Public registration and self-service account creation; accounts exist only through the System Admin.
- Self-service password reset, email verification, single sign-on, and multi-factor authentication.
