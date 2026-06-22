# 07 — Account: Wishlist Audit

**File:** `src/app/account/wishlist/page.tsx` (109 lines)

## Current Architecture

- AccountShell wrapper with breadcrumb
- ProductCardV2 grid (variant="shop-dark", mode="buy-now")
- Recently Viewed section below
- Motion exit animations on remove
- Empty state with link to shop

## Issues

### P0-001: Wishlist items are static — no add/remove wiring
**Category:** Functionality
**Severity:** Critical
**File:** `src/app/account/wishlist/page.tsx` lines 20-30

```tsx
const [items, setItems] = useState(initialWishlist);

const removeItem = (id: string) => {
  setItems((prev) => prev.filter((i) => i.id !== id));
};
```

Wishlist items are initialized from `initialWishlist` (imported mock data). The `removeItem` function works locally (removes from state), but:
1. No persistence — refreshing the page restores the original mock data
2. No "Add to wishlist" from product cards actually adds to this list
3. No "Move to cart" action — the ProductCardV2 "Buy Now" button doesn't work on wishlist items

**Fix:**
```tsx
// 1. Use SWR/React Query for wishlist data
const { data: items, mutate } = useSWR('/api/account/wishlist', fetchWishlist);

// 2. Add to cart handler
function moveToCart(id: string) {
  await fetch('/api/cart/add', { method: 'POST', body: JSON.stringify({ itemId: id }) });
  await mutate(items.filter(i => i.id !== id));
  toast("Moved to cart", "success");
}

// 3. Wire ProductCardV2 onAddToCart
<ProductCardV2
  ...
  onAddToCart={() => moveToCart(item.id)}
/>
```

### P0-002: ProductCardV2 Heart button doesn't add to wishlist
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
  className="..."
>
  <Heart className="h-4 w-4" />
</button>
```

The Heart button on product cards has `e.preventDefault(); e.stopPropagation();` but NO actual action. It prevents navigation but doesn't save anything.

**Fix:**
```tsx
const [isSaved, setIsSaved] = useState(false);

<button
  onClick={(e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsSaved(!isSaved);
    // Emit event for wishlist sync
    window.dispatchEvent(new CustomEvent('hype:wishlist-toggle', {
      detail: { auctionId: auction.id, action: isSaved ? 'remove' : 'add' }
    }));
    toast(isSaved ? "Removed from wishlist" : "Added to wishlist", "success");
  }}
  aria-label={isSaved ? "Remove from wishlist" : "Save to wishlist"}
>
  <Heart className="h-4 w-4" fill={isSaved ? "currentColor" : "none"} />
</button>
```

### P1-001: No "Move to Cart" button on wishlist items
**Category:** Functionality
**Severity:** Major
**File:** `src/app/account/wishlist/page.tsx` lines 40-55

The wishlist shows ProductCardV2 in "buy-now" mode, but there's no explicit "Move to Cart" action. Users have to click into the product and add from there.

**Fix:** Add a "Move to Cart" button below each wishlist item:
```tsx
<div className="mt-3 flex gap-2">
  <Button size="sm" className="flex-1" onClick={() => moveToCart(item.id)}>
    <ShoppingBag className="h-3.5 w-3.5" /> Move to Cart
  </Button>
  <Button variant="outline" size="sm" onClick={() => removeItem(item.id)}>
    Remove
  </Button>
</div>
```

### P1-002: No "Select All / Move All to Cart" action
**Category:** Functionality
**Severity:** Minor

No bulk operations on wishlist. Users with 20+ saved items must move each individually.

**Fix:** Add toolbar: "Select All | Move Selected to Cart | Remove Selected"

### P1-003: No price change notifications
**Category:** Functionality
**Severity:** Minor

Wishlist items show current price but don't indicate if price has changed since adding. StockX shows "Price dropped ₹2,000" badges.

**Fix:** Store `addedAtPrice` in wishlist data. Show "↓ ₹2,000 since you saved" badge.

### P1-004: Recently Viewed section uses same data as wishlist
**Category:** Functionality
**Severity:** Minor
**File:** `src/app/account/wishlist/page.tsx` lines 70-90

```tsx
const recent = initialWishlist.slice(0, 4);
```

Recently Viewed just slices the wishlist data — it doesn't track actually viewed products.

**Fix:** Track recently viewed in localStorage or via a hook:
```tsx
const { recentlyViewed } = useRecentlyViewed();
```

### P2-001: No wishlist sharing
**Category:** Functionality
**Severity:** Cosmetic

No "Share wishlist" button to create a public link. Useful for gifting.

**Fix:** Add "Share List" button that generates a shareable URL.

### P2-002: No wishlist categories/folders
**Category:** Functionality
**Severity:** Cosmetic

All items in one flat list. No ability to create "Sneakers I want", "Gift ideas", etc.

**Fix:** Add folder/category support for wishlist organization.

### P2-003: Empty state is good but could be better
**Category:** Visual
**Severity:** Cosmetic
**File:** `src/app/account/wishlist/page.tsx` lines 100-109

The empty state shows a Heart icon, "Your wishlist is empty" text, and "Browse the marketplace" CTA. This is good.

**Fix:** Add a few "Trending now" product suggestions below the empty state to encourage discovery.

## What's Working

- AccountShell wrapper with breadcrumb — consistent
- ProductCardV2 usage — visually strong cards
- Motion exit animations on remove — smooth UX
- Empty state with icon + CTA — correct pattern
- Recently Viewed section exists — good concept (needs real data)
- Responsive grid (2 cols mobile, 3 cols desktop, 4 cols large)
- Dark variant cards (variant="shop-dark") — visual distinction from shop

## Verdict

The wishlist page has the right visual structure but is functionally disconnected. The critical issue is that the Heart button on product cards (P0-002) doesn't actually save items — it's a dead button. Combined with no "Move to Cart" action and mock data, the wishlist is essentially a static display. Fixing the Heart button wiring is the highest priority.