# PRD-001: Two roles with fixed permissions

- **Status:** Approved
- **Date:** 2026-12-10
- **Feature:** None (project-wide)
- **Related:** [PRD-002](PRD-002-single-agency-data-visibility.md), [PRD-006](PRD-006-system-admin-manages-accounts.md)

## Context
The agency has two kinds of users: a System Admin who runs the asset registry and a Viewer who only looks at it. Permissions must be unambiguous before any screen is built.

## Options offered and your choice
Provided by the user in the business description; no options were offered.

## Decision
The system has exactly two roles. A System Admin manages assets, categories, and user accounts and can view every asset, category, and indicator. A Viewer can view assets and categories, search and filter them, open them on the map, and see the dashboard, but cannot create, edit, or delete anything or manage accounts. Every protected action is authorized on the server, not only hidden in the interface.

## Consequences
All features must enforce the role of the signed-in user. New capabilities must state which role may use them. There is no custom role and no permission editor.

## Acceptance criteria
- **Given** a signed-in System Admin, **When** they create, edit, or delete an asset or category, **Then** the action is allowed.
- **Given** a signed-in Viewer, **When** they attempt to create, edit, or delete any record or manage an account, **Then** the server rejects the action with a permission error.
- **Given** a user who is not signed in, **When** they request any protected page or action, **Then** they are sent to sign in instead of seeing the data.
