# TDR-020: Deploy the SPA and the NestJS API to Vercel

- **Status:** Approved
- **Date:** 2026-12-10
- **Related:** [PRD-004](../prds/PRD-004-responsive-web-capacity.md), [TDR-003](TDR-003-separate-spa-rest-api.md), [TDR-009](TDR-009-nestjs-backend.md)

## Context
The product is a small internal web app for 50 users. The user chose to decide hosting now and to run everything on Vercel. This choice creates serverless constraints: no persistent disk, limited function duration, and many short-lived database connections.

## Options offered and your choice
**Question 1:** Do we decide the hosting platform now or defer it?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Defer the hosting decision and run locally with Docker Compose for now | ✅ | |
| B | Decide hosting now | | ✅ |
| C | Not decided yet | | |

**Question 2:** How do we run the NestJS API with Vercel?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Frontend on Vercel, API on a separate container host | ✅ | |
| B | Everything on Vercel (NestJS as Serverless Functions) | | ✅ |
| C | Not decided yet | | |

**Outcome:** Approved: decide hosting now; deploy the SPA and the NestJS API to Vercel.

## Decision
Deploy the Vite SPA as a static Vercel build and the NestJS API as Vercel Serverless Functions behind a catch-all `/api` route. Use three environments: local, Preview (one per pull request), and Production. Configuration comes from Vercel environment variables. The API must avoid persistent local storage ([TDR-022](TDR-022-object-storage-images.md)) and use pooled database connections ([TDR-021](TDR-021-managed-postgresql-pooling.md)).

## Options considered
### Option A: Frontend on Vercel, API on a container host (recommended, not chosen)
- Pros: long-lived server and simple database connections.
- Cons: two hosts to manage.
### Option B: Everything on Vercel (chosen)
- Pros: one platform; simple previews; low operations.
- Cons: cold starts, function limits, no persistent disk, connection pooling required.
### Option C: Not decided yet
- Pros: none now.
- Cons: blocks deployment automation.

## Consequences
- Positive: simple, low-maintenance hosting with preview deployments.
- Negative / trade-offs we accept: serverless limits and cold starts; the API must be stateless.
- Follow-ups: [TDR-021](TDR-021-managed-postgresql-pooling.md) connection pooling and [TDR-022](TDR-022-object-storage-images.md) object storage.

## Verification
Preview and production deployments serve the SPA and the API, sign-in and refresh work, and a cold start completes within the target response time.

## Revisit when
Function limits, cold starts, or cost make a container host preferable.
