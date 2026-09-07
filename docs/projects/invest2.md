# EasyInvest — Comprehensive Improvement Project

> **Branch:** `fundamentei` · **Audit date:** Sep 2026 · **Overall score:** 78/100

This document tracks every improvement, bug fix, and feature derived from the full health-check audit of the EasyInvest app. Each part is scoped to one commit so the git log tells the full story.

---

## Audit Summary

| Metric                    | Value    |
| ------------------------- | -------- |
| Overall health score      | 78 / 100 |
| Tests passing             | 43 / 43  |
| TypeScript errors         | 0        |
| Coverage (covered files)  | 100%     |
| Confirmed bugs            | 2        |
| Warnings                  | 8        |
| Improvement opportunities | 9        |

---

## Part 1 — Bug: Create `src/middleware.ts` ✅

**Severity:** Bug · HIGH  
**File:** `src/middleware.ts` (missing)

`ProtectedRoute` was converted to a pass-through wrapper with a comment that says "Authentication is enforced at the edge by `src/middleware.ts`". But the file never existed. An unauthenticated user can load dashboard HTML and see the layout skeleton — APIs return 401, but the redirect never fires.

**Fix:** `src/proxy.ts` was already in place with the correct Next.js 16 convention
(`export async function proxy`, `config.match`). A conflicting `middleware.ts` was
added and then removed. The existing `proxy.ts` also clears the stale `__session`
cookie when the token is invalid/expired.

**Note:** Next.js 16 renamed `middleware.ts` → `proxy.ts` and `config.matcher` → `config.match`.

**Commits:** `fix(auth): add missing middleware.ts` → `fix(auth): remove middleware.ts — Next.js 16 uses proxy.ts`

---

## Part 2 — Bug: Fix async `params` in `[symbol]/page.tsx` ✅

**Severity:** Bug · Breaking Soon  
**File:** `src/app/dashboard/investments/[symbol]/page.tsx:49`

In Next.js 15+, route `params` for client components should be unwrapped with `React.use(params)` instead of accessed directly. The current sync access works today but generates deprecation warnings and will break in a future release.

**Fix:** Type `params` as `Promise<{ symbol: string }>` and unwrap with `React.use(params)`.

**Commit:** `fix(investments): use React.use(params) for Next.js 15+ async params`

---

## Part 3 — Warning: Unify dark theme on investment pages ✅

**Severity:** Warning · UX  
**Files:** `src/app/dashboard/investments/page.tsx`, `[symbol]/page.tsx`

The dashboard layout is always dark (`bg-zinc-950`). The investments list and detail pages use `bg-background text-foreground` which renders white in light mode — creating a jarring white page inside the dark shell.

**Fix:** Replace `bg-background text-foreground` with `bg-zinc-950 text-zinc-100` (the same palette used by the finance dashboard and transactions page).

**Commit:** `fix(ui): unify dark theme on investment pages`

---

## Part 4 — Warning: Dynamic year range in Financial History header ✅

**Severity:** Warning · UI Bug  
**File:** `src/app/dashboard/investments/[symbol]/page.tsx:195`

The card title is hardcoded as `"Financial History (2019–2023)"` regardless of what years are actually in `asset.fundamentals`. If the DB has 2020–2025 data the label is wrong.

**Fix:** Derive the range dynamically: `${fundamentals[0].year}–${fundamentals[last].year}`.

**Commit:** `fix(investments): derive financial history year range from data`

---

## Part 5 — Warning: Replace div bars with Recharts BarChart ✅

**Severity:** Warning · UX  
**File:** `src/app/dashboard/investments/[symbol]/page.tsx:243–310`

ROE and Net Margin trend charts are rendered as raw `<div>` elements sized by percentage height. Recharts is already installed and used in the finance dashboard. Using `BarChart` gives tooltips, axis labels, proper empty states, and consistent visual language.

**Fix:** Replace both trend sections with `<BarChart>` from Recharts using the same dark theme as the finance overview.

**Commit:** `feat(investments): replace div bars with Recharts BarChart for ROE and margin trends`

---

## Part 6 — Warning: Add text search to transactions page ✅

**Severity:** Warning · UX  
**File:** `src/app/dashboard/transactions/page.tsx`

The transactions table can have up to 500 rows with no way to search by description. Users must scroll to find a specific transaction. The existing filters only cover category, tag, currency, and month.

**Fix:** Add a free-text `search` input that client-side filters `tx.title` and `tx.tag` (data is already loaded). This matches the pattern already used in the investments page.

**Commit:** `feat(transactions): add free-text search filter`

---

## Part 7 — Warning: Load More pagination in investments page ✅

**Severity:** Warning · UX  
**File:** `src/app/dashboard/investments/page.tsx:70`

The investments API returns a `nextCursor` for cursor-based pagination, but the page hardcodes `limit=100` with no Load More button. Datasets larger than 100 assets are silently truncated.

**Fix:** Track `nextCursor` in state; show a "Load more" button when `nextCursor !== null`; append new items to the existing list on click.

**Commit:** `feat(investments): expose cursor pagination with Load More button`

---

## Part 8 — Data Risk: Make `FinanceTransaction.userId` required ✅

**Severity:** Warning · Data Risk  
**File:** `prisma/schema.prisma`

`FinanceTransaction.userId` is `String?` (nullable) for migration compatibility. Any future code path that forgets the `userId` filter could expose another user's transaction. The risk is latent but real.

**Fix:**

1. Update `schema.prisma`: `userId String` (non-nullable), `user User @relation(...)` (non-nullable), `onDelete: Cascade`.
2. Create a Prisma migration that first deletes any orphaned records (userId IS NULL), then adds the NOT NULL constraint.

**Commit:** `fix(db): make FinanceTransaction.userId required, add cascade delete`

---

## Part 9 — High Improvement: Portfolio tracker ✅

**Severity:** Improvement · HIGH  
**Files:** New — `prisma/schema.prisma`, `src/app/api/finance/positions/`, `src/app/dashboard/portfolio/page.tsx`

The biggest missing feature for an investment app: users cannot track their actual holdings, cost basis, or unrealized P&L. The current "Investments" page is a curated asset screener; the "Shares" page is a fundamentals watchlist — neither tracks what the user owns.

**Implementation:**

### Schema — `Position` model

```prisma
model Position {
  id           String   @id @default(cuid())
  userId       String
  symbol       String
  name         String
  quantity     Float
  avgCost      Float
  currency     String   @default("USD")
  purchaseDate DateTime
  notes        String?
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt

  user         User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([userId])
  @@index([symbol])
}
```

### API — `/api/finance/positions`

- `GET` — list positions for authenticated user
- `POST` — create a position

### API — `/api/finance/positions/[id]`

- `PATCH` — update quantity / avgCost / notes
- `DELETE` — remove a position

### UI — `/dashboard/portfolio`

- Holdings table: symbol, name, quantity, avg cost, currency
- Total cost basis per position
- Add / edit / delete modals (same pattern as transactions)
- Sidebar nav entry "Portfolio"

**Commit:** `feat(portfolio): add Position model, API routes, and portfolio dashboard page`

---

## Part 10 — Medium Improvement: Loading skeletons ✅

**Severity:** Improvement · Medium  
**Files:** `src/app/dashboard/investments/page.tsx`, `src/app/dashboard/investments/[symbol]/page.tsx`

"Loading…" text placeholders give no layout hint and feel dated. Tailwind skeleton shimmer divs that match the actual layout dramatically improve perceived load time.

**Fix:** Replace all `text-muted-foreground Loading...` states with shimmer skeleton components that mirror the rendered layout.

**Commit:** `feat(ui): add loading skeleton shimmer to investment pages`

---

## Remaining / Future Items (not in this sprint)

| Item                                    | Priority | Reason deferred                                                            |
| --------------------------------------- | -------- | -------------------------------------------------------------------------- |
| Upstash Redis rate limiting             | Medium   | Needs `@upstash/ratelimit` + `@upstash/redis` install and UPSTASH env vars |
| Live price data (Alpha Vantage / Brapi) | High     | Needs external API key and a cron/refresh strategy                         |
| API route integration tests             | Medium   | Needs MSW or a test DB setup — separate sprint                             |
| Richer Learn page                       | Low      | Content work, low code value                                               |
| Clarify Shares vs Investments UX        | Low      | Navigation redesign — separate sprint                                      |
