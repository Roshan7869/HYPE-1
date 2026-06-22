# 03 — Auction Flows Audit

**Files:** 
- `src/app/live-auctions/page.tsx` (43 lines, server component)
- `src/app/live-auctions/_components/live-auctions-view.tsx` (340 lines, client component)

## Current Architecture

- Server component reads `searchParams.status` (live|upcoming|sold)
- Fetches data: `getLiveAuctions()`, `getUpcomingAuctions()`, `getSoldAuctions()`
- Passes to `LiveAuctionsView` with `items`, `featured`, `others`
- Status filter tabs: Live Now / Upcoming / Sold
- Sticky filter bar with categories + sort options
- Featured auction card (large, 2-column)
- Product grid (6 columns on desktop)

## Issues

### P0-001: Category filter buttons are completely non-functional
**Category:** Functionality
**Severity:** Critical
**File:** `src/app/live-auctions/_components/live-auctions-view.tsx` lines 123-135

```tsx
{CATEGORIES.map((c, i) => (
  <button
    key={c}
    className={cn(
      "flex h-9 flex-none items-center rounded-full px-4 text-sm font-semibold uppercase tracking-button transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]",
      i === 0
        ? "bg-ink text-cream-2 shadow-sm"
        : "border border-line/70 bg-cream-2 text-ink hover:border-ink/40 hover:-translate-y-[1px]",
    )}
  >
    {c}
  </button>
))}
```

**Problems:**
- No `onClick` handler on any button
- Active state is hardcoded: `i === 0 ? "bg-ink text-cream-2"` — only "All" is ever active
- 8 category buttons (All, Sneakers, Watches, Bags, Art, Jewelry, Streetwear, Accessories, Collectibles) that do NOTHING
- Users click "Sneakers" and nothing happens — the button doesn't even visually activate

**Fix:**
```tsx
const [activeCategory, setActiveCategory] = useState("All");

const filtered = activeCategory === "All" 
  ? others 
  : others.filter(a => a.category === activeCategory);

// In button:
<button
  key={c}
  onClick={() => setActiveCategory(c)}
  className={cn(
    "...",
    activeCategory === c
      ? "bg-ink text-cream-2 shadow-sm"
      : "border border-line/70 bg-cream-2 text-ink hover:border-ink/40",
  )}
>
  {c}
</button>
```

### P0-002: Sort filter buttons are completely non-functional
**Category:** Functionality
**Severity:** Critical
**File:** `src/app/live-auctions/_components/live-auctions-view.tsx` lines 136-149

```tsx
const FILTERS = ["Ending Soon", "Newly Listed", "Most Bids", "Price: Low → High"];

{FILTERS.map((f, i) => (
  <button
    key={f}
    className={cn(
      "flex h-9 items-center rounded-full px-4 text-sm font-medium transition-colors duration-200",
      i === 0
        ? "border border-ink/30 bg-ink/[0.04] text-ink"
        : "text-ink-muted hover:text-ink",
    )}
  >
    {f}
  </button>
))}
```

**Problems:**
- No `onClick` handler
- Active state hardcoded: `i === 0` — only "Ending Soon" is ever active
- 4 sort buttons that do NOTHING

**Fix:**
```tsx
const [sortBy, setSortBy] = useState("Ending Soon");

const sorted = [...filtered].sort((a, b) => {
  switch (sortBy) {
    case "Ending Soon": return a.endsIn - b.endsIn;
    case "Newly Listed": return /* compare creation dates */;
    case "Most Bids": return b.bidCount - a.bidCount;
    case "Price: Low → High": return a.currentBid - b.currentBid;
    default: return 0;
  }
});
```

### P0-003: Pagination is completely non-functional
**Category:** Functionality
**Severity:** Critical
**File:** `src/app/live-auctions/_components/live-auctions-view.tsx` lines 304-320

```tsx
<button aria-label="Previous page" className="...">
  <ChevronRight className="h-4 w-4 rotate-180" strokeWidth={1.8} />
</button>
<span className="text-xs font-semibold tabular-nums text-ink-muted">
  1 / {Math.max(1, Math.ceil(others.length / 12))}
</span>
<button aria-label="Next page" className="...">
  <ChevronRight className="h-4 w-4" strokeWidth={1.8} />
</button>
```

**Problems:**
- No `onClick` on either prev/next button
- Page number is static "1" — never changes
- Total pages calculated (`Math.ceil(others.length / 12)`) but not used for pagination
- The grid renders ALL items: `others.map((a, i) => ...)` — no slicing

**Fix:**
```tsx
const [page, setPage] = useState(1);
const perPage = 12;
const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
const paginated = filtered.slice((page - 1) * perPage, page * perPage);

// In buttons:
<button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>...</button>
<span>{page} / {totalPages}</span>
<button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}>...</button>

// In grid:
{paginated.map((a, i) => ...)}
```

### P0-004: Category/Sort dropdown pills are decorative
**Category:** Functionality
**Severity:** Critical
**File:** `src/app/live-auctions/_components/live-auctions-view.tsx` lines 296-302

```tsx
<span className="flex items-center gap-2 rounded-full border border-line/60 bg-cream-2 px-4 py-1.5 text-xs font-semibold uppercase tracking-button text-ink-muted">
  Category <ChevronRight className="h-3 w-3 rotate-90" strokeWidth={2} />
</span>
<span className="flex items-center gap-2 rounded-full border border-line/60 bg-cream-2 px-4 py-1.5 text-xs font-semibold uppercase tracking-button text-ink-muted">
  Sort: Ending Soon <ChevronRight className="h-3 w-3 rotate-90" strokeWidth={2} />
</span>
```

**Problems:**
- These are `<span>` elements — not even buttons
- No interactivity whatsoever
- Duplicate of the category/sort controls in the sticky bar above
- Confusing: users see two sets of filter controls

**Fix:** Remove these duplicate decorative pills. The sticky filter bar above already has (non-functional) category and sort controls. Fix those and remove this duplicate.

### P1-001: Arbitrary text size in page title
**Category:** Design System
**Severity:** Major
**File:** `src/app/live-auctions/_components/live-auctions-view.tsx` line 65
**Code:** `text-[clamp(48px,6vw,72px)]`
**Fix:** Use `text-display` from tokens.

### P1-002: Status tab counts use live function calls
**Category:** Performance
**Severity:** Minor
**File:** `src/app/live-auctions/_components/live-auctions-view.tsx` lines 103-108

```tsx
{s === "live" ? getLiveAuctions().length : s === "upcoming" ? getUpcomingAuctions().length : getSoldAuctions().length}
```

These are called on every render. They should be computed once and memoized.

**Fix:** Pass counts as props from the server component.

### P1-003: Featured auction has arbitrary gradient fallback
**Category:** Visual
**Severity:** Minor
**File:** `src/app/live-auctions/_components/live-auctions-view.tsx` lines 195-196

```tsx
background: featured.palette
  ? `linear-gradient(135deg, ${featured.palette[0]} 0%, ${featured.palette[1]} 50%, ${featured.palette[2]} 100%)`
  : "linear-gradient(135deg,#1b2a55,#2f6bd6 35%,#a9c6ff 60%,#d98bd0 85%,#7a3f8f 100%)"
```

The fallback gradient uses blue/purple — BANNED per DESIGN.md §13.

**Fix:** Use warm cream/sand fallback: `linear-gradient(135deg, #cbb699, #9a8366 60%, #6f5b41)`

### P1-004: 6-column grid on desktop is too dense
**Category:** Visual Hierarchy
**Severity:** Major
**File:** `src/app/live-auctions/_components/live-auctions-view.tsx` line 324

```tsx
<div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
```

6 columns on desktop makes product cards tiny. Luxury marketplaces use 3-4 columns max for product grids. Christie's uses 3, StockX uses 4, GOAT uses 4.

**Fix:** Change to `lg:grid-cols-4` (or `lg:grid-cols-3` for true luxury feel).

### P2-001: Empty state has good pattern
**Category:** Visual
**Severity:** Positive

The empty state (lines 156-175) is well-designed:
- Gavel icon
- "No {status} items right now" heading
- "Check back soon — new drops every day" description
- "View live auctions" CTA button

This is the correct pattern. Apply to shop page as well.

### P2-002: SkeletonList loading state exists
**Category:** Visual
**Severity:** Positive

Line 59: `<SkeletonList count={items.length} delay={500} className="ml-auto" />` — good loading state practice.

## Status Tab Switching

### Current State
Status tabs (Live/Upcoming/Sold) use Next.js Link navigation:
- Live: `/live-auctions`
- Upcoming: `/live-auctions?status=upcoming`
- Sold: `/live-auctions?status=sold`

This is correct — uses URL-based state, which is bookmarkable and shareable.

### P1-005: Status tabs don't preserve category/sort state
**Category:** Functionality
**Severity:** Major

When switching from Live to Upcoming, any selected category or sort is lost because it's a full page navigation (Link click).

**Fix:** Use shallow routing or add category/sort to searchParams: `/live-auctions?status=upcoming&category=Sneakers&sort=ending_soon`

## What's Working

- URL-based status filter (live/upcoming/sold) — good architecture
- Featured auction card with detailed info — visually strong
- Status tab counts shown inline — good UX
- Empty state pattern — well-designed
- SkeletonList loading state — present
- ErrorBoundary wrapper in page.tsx — defensive
- ProductCardV2 with hover effects, live badge, timer — functional
- Responsive grid (2 cols mobile → 3 cols tablet → 6 cols desktop)

## Verdict

The auction listing page has the most critical functionality gaps in the entire application. 4 out of 5 P0 issues are here: category filters, sort filters, pagination, and duplicate decorative controls are ALL non-functional. The visual design is strong (featured card, status tabs, empty state), but the interaction layer is completely missing. Users cannot filter, sort, or paginate — the three most basic listing page functions.