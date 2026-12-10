# TDR-016: Paginate asset lists on the server

- **Status:** Approved
- **Date:** 2026-12-10
- **Related:** [PRD-022](../prds/PRD-022-search-and-filter.md), [TDR-010](TDR-010-rest-contract-envelope.md)

## Context
The agency can hold up to 10,000 assets, and the list and map views support search and filters. Loading every asset into the browser would be slow and memory-heavy, so the API must return bounded pages.

## Options offered and your choice
**Question:** How are large asset lists displayed?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Server-side pagination (page/limit) | ✅ | ✅ |
| B | Load all assets and filter in the UI | | |
| C | Not decided yet | | |

**Outcome:** Approved: option A chosen.

## Decision
List endpoints accept `page` (1-based, default 1) and `limit` (default 20, maximum 100), and return `{ "data": [...], "meta": { "page", "limit", "total", "totalPages" } }`. Search and filters are applied in the database before pagination.

## Options considered
### Option A: Server-side pagination (chosen)
- Pros: bounded payloads; scales to 10,000 assets; filters stay accurate.
- Cons: one more query for the total count.
### Option B: Client-side
- Pros: simplest client logic.
- Cons: slow first load and high memory at the target volume.
### Option C: Not decided yet
- Pros: none now.
- Cons: blocks predictable list performance.

## Consequences
- Positive: fast, predictable list and map responses.
- Negative / trade-offs we accept: the client must manage page state and cache keys.
- Follow-ups: add indexes for the search and filter columns ([TDR-014](TDR-014-typeorm-migrations.md)).

## Verification
With 10,000 seeded assets, requesting a page returns the correct slice and the correct total, and changing a filter changes the total.

## Revisit when
The UI needs cursor-based pagination or infinite scrolling.
