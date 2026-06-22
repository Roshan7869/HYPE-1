# 14 — Product Card Component Audit

**File:** `src/components/shared/product-card-v2.tsx` (400 lines)

## Current Architecture

ProductCardV2 is the atomic product display unit used across:
- Shop page (grid view)
- Shop page (list view)
- Live auctions page (grid)
- Home page carousels (NewArrivals, LiveRightNow)
- Wishlist page
- Search results

## Variants

- `variant="default"` — light background (shop)
- `variant="shop-dark"` — dark background (wishlist)
- `mode="auction"` — shows bid info + timer
- `mode="buy-now"` — shows price + buy button

## Issues

### P0-001: Heart (wishlist) button does nothing
**Category:** Functionality
**Severity:** Critical
**File:** `src/components/shared/product-card-v2.tsx` lines 260-274

```tsx
<button
  onClick={(e) => {
    e.preventDefault();
    e.stopPropagation();
  }}
  aria-label="Save to wishlist"
  className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-line/50 bg-cream-2/90 backdrop-blur-sm transition-all duration-200 hover:border-ink/30 active:scale-95"
>
  <Heart className="h-4 w-4" />
</button>
```

The Heart button prevents navigation (preventDefault/stopPropagation) but has NO action. It's a dead button on every product card across the entire site.

**Fix:**
```tsx
const [saved, setSaved] = useState(false);

<button
  onClick={(e) => {
    e.preventDefault();
    e.stopPropagation();
    setSaved(!saved);
    window.dispatchEvent(new CustomEvent('hype:wishlist-toggle', {
      detail: { id: auction.id, action: saved ? 'remove' : 'add' }
    }));
    toast(saved ? "Removed from wishlist" : "Added to wishlist");
  }}
  aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
  className={cn("...", saved && "text-red-500")}
>
  <Heart className="h-4 w-4" fill={saved ? "currentColor" : "none"} />
</button>
```

### P0-002: Quick View button doesn't work on home page
**Category:** Functionality
**Severity:** Critical
**File:** `src/components/shared/product-card-v2.tsx` lines 240-255

```tsx
<button
  onClick={(e) => {
    e.preventDefault();
    e.stopPropagation();
    onQuickView?.(auction);
  }}
>
  <Eye className="h-4 w-4" /> Quick View
</button>
```

Quick View calls `onQuickView?.(auction)`, but `onQuickView` is only passed from ShopView. On home page sections (NewArrivals, LiveRightNow, CuratedCollections), `onQuickView` is undefined, so the button does nothing.

**Fix:** Either:
1. Pass `onQuickView` from all parent components, OR
2. Make QuickView self-contained with internal modal state

### P0-003: Hover image swap fails when galleryUrls is missing
**Category:** Functionality
**Severity:** Critical
**File:** `src/components/shared/product-card-v2.tsx` lines 195-210

```tsx
{hoverUrl ? (
  <img src={hoverUrl} alt="" className="absolute inset-0 object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
) : null}
```

When `auction.galleryUrls` is undefined or empty, `hoverUrl` is null and the hover effect doesn't work. Most mock data items don't have galleryUrls.

**Fix:** Provide fallback hover images in mock data:
```tsx
// In mock-data.ts, add galleryUrls to every auction:
galleryUrls: [primaryUrl, secondaryUrl]
```

### P1-001: "Add to Cart" button in buy-now mode doesn't work
**Category:** Functionality
**Severity:** Major
**File:** `src/components/shared/product-card-v2.tsx` lines 280-295

```tsx
<button onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}>
  <ShoppingBag className="h-3.5 w-3.5" /> Add to Cart
</button>
```

No `onAddToCart` prop or handler. Button does nothing.

**Fix:**
```tsx
<button onClick={(e) => {
  e.preventDefault();
  e.stopPropagation();
  onAddToCart?.(auction);
  toast("Added to cart", "success");
}}>
```

### P1-002: tracking-[0.1em] arbitrary violation
**Category:** Design System
**Severity:** Minor
**File:** `src/components/shared/product-card-v2.tsx` lines 170, 182, 190
**Code:** `tracking-[0.1em]`
**Fix:** Use `tracking-button` token.

### P1-003: Live badge has arbitrary text size
**Category:** Design System
**Severity:** Minor
**File:** `src/components/shared/product-card-v2.tsx` line 165
**Code:** `text-[10px]`
**Fix:** Use `text-2xs` token.

### P1-004: No "bid count" on auction cards
**Category:** Visual
**Severity:** Minor

Auction cards show current bid and time left but not bid count. "23 bids" creates urgency and social proof.

**Fix:** Add bid count:
```tsx
<span className="text-xs text-ink-muted">
  {auction.bidCount} bids
</span>
```

### P1-005: No "Buy Now" price on auction cards
**Category:** Visual
**Severity:** Minor

Some auctions have a "Buy Now" option. The card doesn't show it.

**Fix:**
```tsx
{auction.buyNowPrice && (
  <span className="text-xs font-semibold text-ink-muted">
    or Buy Now · {formatINR(auction.buyNowPrice)}
  </span>
)}
```

### P2-001: Card shadow on hover is subtle but good
**Category:** Visual
**Severity:** Positive

```tsx
className="group relative flex flex-col overflow-hidden rounded-lg bg-cream-2 transition-all duration-300 hover:shadow-[0_4px_20px_-4px_rgba(0,0,0,0.1)]"
```

Subtle shadow on hover — appropriate for luxury.

### P2-002: Timer component integration is good
**Category:** Visual
**Severity:** Positive

Timer component shows time remaining with proper formatting (days/hours/minutes). Color changes as deadline approaches (green → amber → red).

### P2-003: Gradient fallback uses banned colors
**Category:** Design System
**Severity:** Major
**File:** `src/components/shared/product-card-v2.tsx` line 200

```tsx
background: `linear-gradient(135deg, ${gradient[0]}, ${gradient[1]})`
```

When `auction.palette` is undefined, the fallback gradient may use banned colors depending on the mock data.

**Fix:** Ensure all mock data palettes use warm tones only.

## What's Working

- Clean card design with rounded corners — luxury appropriate
- Image + content separation — clear visual hierarchy
- Hover image swap (when galleryUrls exist) — premium feel
- Live badge with pulsing dot — clear auction status
- Timer integration — functional and visually clear
- Current bid / price prominently displayed
- Category tag on image — quick identification
- Responsive — works in 2/3/4/6 column grids
- Two variants (default/shop-dark) — visual flexibility
- Two modes (auction/buy-now) — functional flexibility
- Quick View button (when wired) — good UX pattern
- Save button (when wired) — standard e-commerce pattern
- Group hover effects — smooth interactions

## Verdict

ProductCardV2 is the most important component in the application — it's used on every page. The visual design is strong, but THREE P0 issues make it functionally broken: (1) Heart button is dead, (2) Quick View doesn't work outside Shop, (3) hover image swap fails without galleryUrls. Combined with the non-functional "Add to Cart" button (P1), the product card is currently a display-only component with no interactivity. Fixing these 3 P0 issues should be the #1 priority.