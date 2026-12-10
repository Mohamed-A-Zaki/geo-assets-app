# TDR-017: Authenticate with access and refresh JWTs stored in httpOnly cookies

- **Status:** Approved
- **Date:** 2026-12-10
- **Related:** [PRD-005](../prds/PRD-005-email-password-sign-in-out.md), [PRD-009](../prds/PRD-009-deactivated-account-loses-access.md), [TDR-003](TDR-003-separate-spa-rest-api.md)

## Context
Users sign in with email and password and sign out to end the session. The user asked for an access token plus a refresh token. Cookies are chosen for storage, so the API must also protect state-changing requests against CSRF. A deactivated account must lose access immediately ([PRD-009](../prds/PRD-009-deactivated-account-loses-access.md)).

## Options offered and your choice
**Question 1:** What is the lifetime of the access token?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | 15 minutes | ✅ | ✅ |
| B | 60 minutes | | |
| C | 5 minutes | | |
| D | Not decided yet | | |

**Question 2:** What is the refresh token lifetime and rotation policy?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | 7 days, rotated on every use | ✅ | |
| B | 30 days, rotated on every use | | ✅ |
| C | 30 days, without rotation | | |
| D | Not decided yet | | |

**Question 3:** Where is the access token stored in the browser?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | In memory in the SPA | ✅ | |
| B | localStorage | | |
| C | httpOnly cookie | | ✅ |
| D | Not decided yet | | |

**Outcome:** Approved: 15-minute access token, 30-day rotating refresh token, both in httpOnly cookies.

## Decision
Issue a JWT access token (15 minutes) and a JWT refresh token (30 days). Both are set as `httpOnly`, `Secure`, `SameSite=Lax` cookies; the access cookie is scoped to the API path and the refresh cookie to the refresh endpoint. The refresh token is rotated on every use, and the previous token is invalidated; refresh tokens are stored hashed server-side with user id, expiry, and revocation state. Sign-out and deactivation revoke the refresh token, and the API rejects access tokens whose account is deactivated. Because cookies are sent automatically, state-changing requests also require a custom `X-Requested-With: XMLHttpRequest` header and pass the `SameSite=Lax` check; a CSRF token may be added if needed.

## Options considered
### Option A: Short access token + rotating refresh token in cookies (chosen)
- Pros: short exposure window; automatic rotation limits replay; httpOnly protects tokens from scripts.
- Cons: CSRF protection is required; cookie and CORS configuration must be exact.
### Option B: Access token in memory with Bearer header
- Pros: no CSRF risk.
- Cons: not the user's choice; tokens are lost on reload and need a refresh call.
### Option C: Long-lived single token
- Pros: simplest flow.
- Cons: long exposure window and no rotation.

## Consequences
- Positive: strong session security with a 15-minute access window.
- Negative / trade-offs we accept: server-side refresh-token storage and CSRF handling.
- Follow-ups: [TDR-019](TDR-019-nestjs-guards-roles.md) enforces roles; [TDR-020](TDR-020-vercel-hosting.md) sets cookie domains per environment.

## Verification
The access token expires after 15 minutes; a refresh rotates both tokens; reusing an old refresh token fails; cookies are `httpOnly` and `Secure`; sign-out clears the session; a deactivated account is rejected on the next request.

## Revisit when
A mobile or third-party client needs a different token transport.
