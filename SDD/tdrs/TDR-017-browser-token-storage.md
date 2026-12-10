# TDR-017: Store the access token in localStorage in the browser

- **Status:** Approved
- **Date:** 2026-12-10
- **Related:** [TDR-015](TDR-015-authentication.md), [PRD-002](../prds/PRD-002-tenant-data-isolation.md)

## Context
The frontend sends the JWT as a Bearer header, so the token must be readable by JavaScript. Where the browser keeps it affects convenience and XSS exposure. The spec flags this as a decision required before implementing frontend auth. This decision records the storage location.

## Options offered and your choice
**Question:** Where should the frontend store the JWT access token?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | sessionStorage | ✅ | |
| B | In-memory only | | |
| C | localStorage | | ✅ |
| D | Not decided yet | | |

**Outcome:** Approved: option C chosen.

## Decision
Store the JWT access token in `localStorage`, so the admin stays logged in across page reloads and browser restarts. The token is read and attached as the Bearer header on each protected request, and removed on logout. Because `localStorage` is readable by scripts, XSS protections are a required mitigation (see Consequences).

## Options considered
### Option A: sessionStorage
- Pros: survives reload within the tab, clears when the tab closes, smaller exposure window than localStorage.
- Cons: lost on tab close; per-tab sessions can diverge.
### Option B: In-memory only
- Pros: smallest persistent exposure; token gone on reload.
- Cons: a full page reload logs the user out, and the MVP has no refresh-token flow. Why not: poor UX for an admin app without refresh tokens.
### Option C: localStorage (chosen)
- Pros: persistent login across reloads and browser restarts; simple to implement.
- Cons: the token remains readable by scripts, so an XSS bug can exfiltrate it. Accepted with XSS mitigations.

## Consequences
- Positive: convenient persistent sessions; simplest integration with the Bearer model.
- Negative / trade-offs we accept: higher XSS exposure than in-memory/sessionStorage; logout is client-side.
- Follow-ups: strict Content-Security-Policy, output encoding, short token lifetime, and dependency hygiene to reduce XSS risk.

## Verification
After login the token persists across a page reload; protected requests attach it as `Authorization: Bearer`; logout removes it; the app ships a CSP and avoids unsafe HTML injection.

## Revisit when
A security review requires httpOnly cookies/refresh tokens, or an XSS incident shows localStorage is too risky.
