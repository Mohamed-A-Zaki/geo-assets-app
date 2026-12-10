# PRD-004: Responsive web app sized for 50 users and 10,000 assets

- **Status:** Approved
- **Date:** 2026-12-10
- **Feature:** None (project-wide)
- **Related:** [PRD-001](PRD-001-user-roles-and-permissions.md)

## Context
The agency needs a browser-based system usable on computers and phones, with a simple experience, for an initial population of about 50 users and 10,000 assets.

## Options offered and your choice
Provided by the user in the business description; no options were offered.

## Decision
The product is a web application used through a browser on desktop and mobile devices, with no native mobile app. The initial target is 50 users and 10,000 assets, and the experience must stay simple and easy to use.

## Consequences
Layouts must adapt to phone screens. Lists and map views must remain responsive at the target data volume.

## Acceptance criteria
- **Given** a phone browser, **When** a user performs the core tasks (sign in, view assets, open the map, view the dashboard), **Then** each task is usable without horizontal scrolling of the page.
- **Given** the target volume of 10,000 assets, **When** a user opens the asset list, the map, or the dashboard, **Then** the first results are shown and navigation remains usable.
