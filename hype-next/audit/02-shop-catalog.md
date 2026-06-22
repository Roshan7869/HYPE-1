# 02 — Shop / Catalog Page Audit

**Files:** `src/app/shop/page.tsx` (181 lines), `src/components/shop/shop-view.tsx` (257 lines), `src/components/shop/filters-sidebar.tsx`

## Current Architecture

- `shop/page.tsx` — Server component, fetches mock data, renders header + ShopView
- `shop-view.tsx` — Client component, manages filter/sort/search/pagination state
- `filters-sidebar.tsx` — Filter sidebar with brand, size, category, condition, price

## Issues

### P0-001: Shop page is text-dominated, not product-centric
**Category:** Visual Hierarchy
**Severity:** Critical
**File:** `src/app/shop/page.tsx` lines 40-60

The shop page has a massive text header before any products are visible:

```
[ Curator's note eyebrow ]
[ "The Marketplace" — 72px headline ]
[ "Every item authenticated..." — paragraph ]
[ Stats: 2,847 lots | ₹5.2Cr GMV | 100K+ bidders ]
[ Trending lots strip ]
--- BELOW THE FOLD ---
[ Filters sidebar ] [ Product grid ]
```

**Problems:**
- Headline `text-[clamp(44px,5.5vw,72px)]` — arbitrary token violation
- "Curator's note" eyebrow adds noise, not value
- Stats bar takes vertical space that should be product grid
- Product grid starts below the fold — users must scroll to see ANY products
- "Trending lots" is a horizontal strip, not a grid — fewer products visible

**Recommendation:**
Remove ALL text blocks above the product grid. Shop page should be:
```
[ Compact breadcrumb + "Shop" title (1 line) ]
[ Filters sidebar ] [ Product grid — IMMEDIATELY VISIBLE ]
```

**Code fix for shop/page.tsx:**
```tsx
// Replace lines 40-100 with:
<div className="wrap pt-4 pb-6">
  <div className="flex items-center justify-between">
    <h1 className="font-disp text-2xl tracking-tight text-ink">Shop</h1>
    <p className="text-sm text-ink-muted">{auctions.length} items</p>
  </div>
</div>
<ShopView auctions={auctions} />
```

### P0-002: Arbitrary text sizes in shop header
**Category:** Design System
**Severity:** Major
**File:** `src/app/shop/page.tsx`
- Line 44: `text-[clamp(44px,5.5vw,72px)]`
- Line 49: `text-[14.5px]`
**Fix:** Use `text-display-sm` and `text-sm` from tokens.

### P1-001: "Curator's note" eyebrow is noise
**Category:** Visual Hierarchy
**Severity:** Major
**File:** `src/components/shop/shop-view.tsx` lines 96-101

```tsx
<div className="mb-2 flex items-center gap-2">
  <span className="h-px w-6 bg-gold" />
  <p className="text-2xs font-bold uppercase tracking-eyebrow text-gold-dark">
    Curator's note
  </p>
</div>
```

This decorative block adds visual noise before the search bar. On a product page, every pixel should serve product discovery.

**Fix:** Remove entirely. The search bar and filter chips are sufficient.

### P1-002: QuickView modal exists but is underutilized
**Category:** Functionality
**Severity:** Major
**File:** `src/components/shop/shop-view.tsx` line 253

QuickView is wired in ShopView (line 201: `onQuickView={setQuickView}`) which is good. However, it's only available on the shop page — not on home page product carousels or auction listings.

**Fix:** Add `onQuickView` prop to ProductCardV2 usage on home page sections (NewArrivals, LiveRightNow, etc.)

### P1-003: Product grid uses inconsistent column spans
**Category:** Visual
**Severity:** Minor
**File:** `src/components/shop/shop-view.tsx` lines 188-204

```tsx
{paginated.map((a, i) => (
  <div key={a.id} className={cn(view === "grid" && i > 0 && i % 5 === 0 && "lg:col-span-2")}>
```

Every 5th item gets `col-span-2`, creating an inconsistent grid pattern. This is visually jarring and breaks the product grid rhythm.

**Fix:** Use a uniform grid. If featured items are needed, use a separate "Featured" section above the grid.

### P1-004: List view is functional but visually untested
**Category:** Visual
**Severity:** Minor
**File:** `src/components/shop/shop-view.tsx` lines 54-155

The list view in ProductCardV2 renders a horizontal card with image, name, price, and watcher count. This is well-structured but the grid-to-list toggle buttons are small (h-10 w-10) and the list view isn't the default.

**Fix:** Keep grid as default (correct for luxury). Ensure list view has proper spacing and typography.

### P2-001: Pagination arrows use text characters
**Category:** Visual
**Severity:** Cosmetic
**File:** `src/components/shop/shop-view.tsx` lines 225, 246
**Code:** `←` and `→` as text
**Fix:** Use ChevronLeft/ChevronRight from lucide-react for consistent icon rendering.

### P2-002: No results empty state is minimal
**Category:** Visual
**Severity:** Minor
**File:** `src/components/shop/shop-view.tsx` lines 207-216
**Code:** Simple "No products found" text
**Fix:** Add an icon (Search icon from lucide) and a "Clear all filters" button. Match the pattern used in LiveAuctionsView empty state.

## Filter System

### Current State
Filters sidebar (`filters-sidebar.tsx`) provides:
- Brand filter
- Size filter
- Category filter
- Condition filter
- Price range (< ₹10K, ₹10K-₹25K, ₹25K-₹50K, > ₹50K)

### Filter Issues

### P1-005: Price ranges are hardcoded and limited
**Category:** Functionality
**Severity:** Major
**File:** `src/components/shop/shop-view.tsx` lines 33-39

Only 4 price ranges. No slider, no custom range input. For a luxury marketplace with items from ₹5K to ₹5L+, this is insufficient.

**Fix:** Add a dual-range price slider (min/max). Use `@/components/ui/range-slider` or similar.

### P1-006: No color/style filter
**Category:** Functionality
**Severity:** Major

No color filter, no style filter, no release year filter. These are critical for sneaker/collectible marketplaces. StockX and GOAT both offer extensive attribute-based filtering.

**Fix:** Add color, style, and release year filters to the sidebar. Pull from auction data fields (colorway, styleCode, releaseYear).

### P2-003: Active filter chips don't show count
**Category:** Visual
**Severity:** Minor
**File:** `src/components/shop/shop-view.tsx` lines 157-178

Active filters show as removable chips with "{filtered.length} results" — but the count is separate from the chips. It should be integrated.

**Fix:** Show count inline: "Brand: Nike ×" with results count below.

## What's Working

- Search bar is functional with live filtering (line 42-47)
- Sort dropdown works with 4 options (Newest, Price Low→High, Price High→Low, Ending Soon)
- Active filter chips with clear buttons (lines 157-178)
- Grid/list toggle
- QuickView modal integration
- Pagination with numbered pages
- SkeletonList loading state
- Empty state exists (minimal but present)
- ProductCardV2 with hover image swap, quick view, and save buttons

## Verdict

The shop page's biggest problem is text dominance. The "Curator's note" eyebrow, giant headline, stats bar, and trending strip push products below the fold. This must be fixed first — the product grid should be the first thing users see. Filters work well but need expansion (price slider, color, style). The non-functional filter buttons in Live Auctions (not shop) are the critical functionality gap.