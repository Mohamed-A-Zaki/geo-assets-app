# TDR-022: Store asset images in object storage

- **Status:** Approved
- **Date:** 2026-12-10
- **Related:** [PRD-017](../prds/PRD-017-one-optional-asset-image.md), [TDR-020](TDR-020-vercel-hosting.md)

## Context
An asset has one optional image that can be added, replaced, or removed. Vercel Serverless Functions have no persistent disk, so images cannot live on the server filesystem. The database should hold references, not binary payloads.

## Options offered and your choice
**Question:** Where is the asset image stored?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Object storage (Vercel Blob or S3-compatible) | ✅ | ✅ |
| B | Inside the database as blobs | | |
| C | Local disk (not suitable for Vercel Serverless) | | |
| D | Not decided yet | | |

**Outcome:** Approved: option A chosen.

## Decision
Store one image per asset in object storage (Vercel Blob or an S3-compatible service) and keep its key or URL in the database. Accept JPEG, PNG, and WebP up to 5 MB, validated by content type and size on the server. Replacing or removing the image deletes the previous object; deleting an asset deletes its object.

## Options considered
### Option A: Object storage (chosen)
- Pros: works with serverless; scalable; keeps the database small.
- Cons: an external service and its lifecycle rules.
### Option B: Database blobs
- Pros: one store and transactional consistency.
- Cons: bloats the database and hurts backups and query performance.
### Option C: Local disk
- Pros: simplest locally.
- Cons: not persistent on Vercel and not shared across instances.
### Option D: Not decided yet
- Pros: none now.
- Cons: blocks the image feature.

## Consequences
- Positive: durable, scalable image storage.
- Negative / trade-offs we accept: orphan cleanup and access configuration.
- Follow-ups: choose Vercel Blob or an S3-compatible provider at deployment.

## Verification
Upload, replace, and remove work; invalid types and files over 5 MB are rejected; deleting an asset removes its stored object.

## Revisit when
Image needs grow to multiple files, thumbnails, or signed access.
