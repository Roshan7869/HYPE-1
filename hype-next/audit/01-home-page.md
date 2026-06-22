# 01 — Home Page Audit

**File:** `src/app/page.tsx` (43 lines, 13 sections)
**Component:** Home page composition

## Section Composition

Current order:
1. StoryCarousel
2. HeroV2
3. StatsBar
4. CategoryCarousel
5. BrandsRow
6. CuratedCollections
7. NewArrivals
8. LiveRightNow
9. HowItWorks
10. MarketMoves
11. TrustSignals
12. HypeStory
13. StayAhead

## Issues

### P0-001: Hero is text-dominated, not product-centric
**Category:** Visual Hierarchy
**Severity:** Critical
**File:** `src/components/home/hero-v2.tsx`

The hero section is a 3-column grid: text headline ("Bid. Win. Repeat."), a decorative gradient blob shape, and a live auction card. The left column is pure text — 116px display headline + paragraph + two CTA buttons. This is NOT product-centric.

**Current layout:**
```
[ "BID. WIN. REPEAT." text ] [ gradient blob ] [ live auction card ]
```

**Problems:**
- "Bid. Win. Repeat." is 116px `text-[clamp(64px,7.4vw,116px)]` — arbitrary token violation
- The center column is a decorative gradient shape (not a product image)
- Only 1/3 of the hero shows actual product/auction content
- Two large CTA buttons waste space that should show products

**Recommendation:**
Replace with a product-led hero:
- Full-bleed product image as background (use `auction.imageUrl`)
- Live auction overlay card on right (already exists)
- Compact headline top-left, 2 lines max
- Single CTA: "Place Bid" (links to featured auction)
- Remove the gradient blob entirely
- Remove "Sell With Us" CTA from hero (it's a nav item)

**Code fix:**
```tsx
// Replace hero-v2.tsx center column with:
<div className="relative col-span-2 md:col-span-1 aspect-[4/3] md:aspect-auto">
  <ProductImage
    primaryUrl={heroLot.imageUrl}
    hoverUrl={heroLot.galleryUrls?.[1]}
    gradient={gradient}
    aspect="4/3"
    className="w-full h-full"
  />
</div>
```

### P0-002: Arbitrary text size in hero headline
**Category:** Design System
**Severity:** Major
**File:** `src/components/home/hero-v2.tsx` line 36
**Code:** `text-[clamp(64px,7.4vw,116px)]`
**Fix:** Use `text-poster-md` or `text-hero` from tokens.ts extended scale.

### P0-003: Arbitrary text color in hero subtitle
**Category:** Design System
**Severity:** Minor
**File:** `src/components/home/hero-v2.tsx` line 43
**Code:** `text-[#4f4a40]`
**Fix:** Use `text-ink-muted` or create `text-ink-soft` token.

### P1-001: Too many sections (13) create cognitive overload
**Category:** Visual Hierarchy / Navigation
**Severity:** Major

13 sections is excessive for a luxury marketplace home page. Competitors (StockX, GOAT, Christie's) use 5-7 sections max on home.

**Recommendation:**
Reduce to 7 sections:
1. HeroV2 (product-led)
2. LiveRightNow (live auctions — most important)
3. CategoryCarousel
4. CuratedCollections
5. NewArrivals
6. TrustSignals
7. StayAhead (newsletter)

Remove: StoryCarousel (unnecessary), StatsBar (move to About), BrandsRow (move to Shop sidebar), HowItWorks (move to About), MarketMoves (move to product detail), HypeStory (merge with TrustSignals)

### P1-002: "Sell With Us" CTA in hero should be nav-only
**Category:** Navigation
**Severity:** Major
**File:** `src/components/home/hero-v2.tsx` lines 56-61

"Sell With Us" is a navigation item, not a hero CTA. Having it in the hero competes with the primary action (browsing/bidding).

**Fix:** Remove from hero. It belongs in the main nav bar.

### P1-003: tracking-[0.1em] arbitrary violation in hero
**Category:** Design System
**Severity:** Minor
**File:** `src/components/home/hero-v2.tsx` line 92
**Code:** `tracking-[0.14em]` and `tracking-[0.16em]`
**Fix:** Use `tracking-eyebrow` token.

### P2-001: Watchlist button in hero does nothing
**Category:** Functionality
**Severity:** Minor
**File:** `src/components/home/hero-v2.tsx` lines 129-134
**Code:** Bookmark button has no onClick handler
**Fix:** Wire to wishlist state via cart-wishlist-events module.

### P2-002: Empty state message uses undefined class
**Category:** Visual
**Severity:** Minor
**File:** `src/components/home/hero-v2.tsx` line 27
**Code:** `text-muted` — this is a valid token but the empty state is plain. Should be styled consistently with other empty states.
**Fix:** Use same empty state pattern as LiveAuctionsView (Gavel icon + heading + description + CTA).

## What's Working

- HeroV2 intelligently selects the most-watched live auction as hero content
- Timer integration with `Timer` component
- Live badge and bid amount are visible
- Min increment shown clearly
- `reduceMotion` wrapper applied to animations
- 3-column grid is responsive (collapses to 1 column on mobile)

## Verdict

The hero needs a complete rework to be product-centric. Replace the text-and-gradient layout with a full product image. Remove non-product sections. The home page should immediately show live auctions and products, not text blocks.