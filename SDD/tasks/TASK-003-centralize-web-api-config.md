# TASK-003: Centralize the web API base configuration

- **Status:** Done
- **Date:** 2026-12-10
- **Feature:** None (project-wide)
- **Kind:** Build
- **Depends on:** None
- **Blocked by:** None
- **Sources:** [TDR-010](../tdrs/TDR-010-rest-contract-envelope.md), [TDR-020](../tdrs/TDR-020-vercel-hosting.md), [ARCH-030](../ARCHITECTURE.md#arch-030), [ARCH-033](../ARCHITECTURE.md#arch-033), [ARCH-034](../ARCHITECTURE.md#arch-034)
- **Touches:** apps/web/src/shared/config/, apps/web/src/shared/api/http-client.ts, apps/web/src/vite-env.d.ts
- **Thread:** None
- **Issue:** [#42](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/42)

## What
Centralize web API environment access so the HTTP client calls the versioned API base.

**Out of scope:** Auth cookies and token refresh ([FEAT-001](../features/FEAT-001-authentication-and-roles.md)), and feature API hooks and queries (their feature tasks).

## Why
[ARCH-033](../ARCHITECTURE.md#arch-033) moves web environment access into `shared/config`, and [TDR-010](../tdrs/TDR-010-rest-contract-envelope.md) plus [ARCH-030](../ARCHITECTURE.md#arch-030) require every REST call to use `/api/v1`. The current client reads `import.meta.env` directly and has no versioned base, so every feature would duplicate URL assembly and could drift from the contract.

## How
1. Create `apps/web/src/shared/config/index.ts` that reads `VITE_API_URL`, defaults to `http://localhost:3000`, strips trailing slashes, and exports `apiOrigin`, `apiBaseUrl` (the origin plus `/api/v1`), and `apiUrl(path)` (joins a path without double slashes).
2. Update `apps/web/src/vite-env.d.ts` to document the optional `VITE_API_URL` variable.
3. Update `apps/web/src/shared/api/http-client.ts` to import `apiBaseUrl` from `@/shared/config`, remove the local `resolveBaseUrl`, and keep the injectable `baseUrl` option for tests. `http.get('/assets')` must call `${apiBaseUrl}/assets`.
4. Keep the existing success and error envelope parsing and `ApiClientError` behavior unchanged.
5. Add `apps/web/src/shared/config/config.test.ts` covering the default origin, a trailing slash, and a missing variable, and extend the HTTP client tests (or add one) to prove the versioned path.

## Acceptance criteria
- **Given** `VITE_API_URL=http://localhost:3000`, **When** `http.get('/assets')` is called, **Then** the request URL is `http://localhost:3000/api/v1/assets`.
- **Given** `VITE_API_URL=http://localhost:3000/`, **When** the base is resolved, **Then** the URL has no double slash.
- **Given** `VITE_API_URL` is unset, **Then** the default origin is `http://localhost:3000` and the versioned base is used.
- **Given** an injected `baseUrl` in a test, **Then** it overrides the environment value and still produces a single `/api/v1` segment.
- **Given** an API error response, **When** the client receives it, **Then** the existing `ApiClientError` envelope behavior is unchanged.

## Blockers
- None.

## Open questions
- None.

## Planning decisions
**Assumed default (confirmed in the confirmation summary):** `VITE_API_URL` is the API origin and `shared/config` appends `/api/v1`; no alternative was offered. Fully determined by the listed Approved specs otherwise.

## Spec changes
None.

## Implementation record

- **Started:** 2026-12-10
- **Finished:** 2026-12-10
- **Result:** Done

### Files
| Path | Change | Purpose |
|---|---|---|
| apps/web/src/shared/config/index.ts | Created | Centralized API config: `apiOrigin`, `apiBaseUrl`, `apiUrl(path)` (How step 1) |
| apps/web/src/vite-env.d.ts | Updated | Documented the optional `VITE_API_URL` origin (How step 2) |
| apps/web/src/shared/api/http-client.ts | Updated | Imported the versioned base from `@/shared/config`, removed `resolveBaseUrl` (How step 3) |
| apps/web/src/shared/config/config.test.ts | Created | Covers default origin, env origin, trailing slash, and path join (How step 5) |
| apps/web/src/shared/api/http-client.test.ts | Created | Proves the versioned path, injected overrides, and unchanged error envelope (How step 5) |

### Verification
| # | Acceptance criterion | Check | Result |
|---|---|---|---|
| 1 | Given `VITE_API_URL=http://localhost:3000`, When `http.get('/assets')`, Then `http://localhost:3000/api/v1/assets` | `http-client.test.ts > calls the versioned API base built from VITE_API_URL` | Pass |
| 2 | Given `VITE_API_URL=http://localhost:3000/`, When the base is resolved, Then no double slash | `config.test.ts > strips trailing slashes so the versioned base has no double slash` | Pass |
| 3 | Given `VITE_API_URL` is unset, Then the default origin is `http://localhost:3000` and the versioned base is used | `config.test.ts > defaults the origin and versioned base when VITE_API_URL is unset` | Pass |
| 4 | Given an injected `baseUrl`, Then it overrides the environment and produces a single `/api/v1` segment | `http-client.test.ts > lets an injected baseUrl override the environment with a single version segment` | Pass |
| 5 | Given an API error response, Then the existing `ApiClientError` envelope behavior is unchanged | `http-client.test.ts > keeps the ApiClientError envelope behavior unchanged` | Pass |

Commands run: `npm run test --workspace @geo/web` : 4 files, 16 tests passed. `npm run typecheck --workspace @geo/web` : passed. `npm run lint --workspace @geo/web` : passed (only the pre-existing "multiple tsconfig projects" warning).

### Deviations
- Added two pure helper exports (`resolveApiOrigin`, `buildApiBaseUrl`) in `shared/config` so the HTTP client versions an injected test origin from the same single source; the three required exports (`apiOrigin`, `apiBaseUrl`, `apiUrl`) are unchanged.

### Follow-ups
- None.
