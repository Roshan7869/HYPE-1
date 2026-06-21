# Execution Plan: Wire ProductCardV2 Buttons (Heart / Cart / QuickView)

**Goal:** Make the atomic product card fully interactive — Heart toggles wishlist, Add to Cart works for buy-now, Quick View works on ALL pages.
**Created:** 2026-06-21
**Plan ID:** NEXUS-38
**Audit Ref:** P0-001, P0-002, P0-003, P1-001 from `audit/14-product-card.md`
**Estimated effort:** 4h
**Grade impact:** Functionality C→B, Product-centricity C+→B+

---

## State Analysis (Verified — Claims vs Reality)

### What EXISTS (verified by reading source):
| Component | File | Status |
|-----------|------|--------|
| ProductCardV2 | `src/components/shared/product-card-v2.tsx` (395 lines) | Heart=DEAD, QuickView=partial, Cart=nav-only |
| Event bus | `src/lib/cart-wishlist-events.ts` (63 lines) | `notifyCartChanged(n)`, `notifyWishlistChanged(n)` WORK |
| Cart API | `src/app/api/cart/route.ts` | GET/POST/PATCH/DELETE — fully implemented |
| Wishlist API | `src/app/api/wishlist/route.ts` | GET/POST/DELETE — fully implemented |
| QuickView modal | `src/components/shop/quick-view.tsx` (221 lines) | Complete, takes `{auction, onClose}` |
| Toast system | `src/components/motion/toast.tsx` | `useToast()` → `toast(msg, variant)` — in root layout |
| useCartWishlistCounts | `src/hooks/use-cart-wishlist-counts.ts` | Fetches + listens for events |
| getHoverImage | `src/lib/mock-data.ts:43` | Fallback hover image — WORKS |
| galleryUrls | mock-data.ts | ALL 40+ items have galleryUrls — P0-003 already fixed |

### What's BROKEN (the actual delta):
| ID | Issue | Root Cause |
|----|-------|------------|
| P0-001 | Heart button dead | `onClick` has `preventDefault` + `stopPropagation` but NO action (line 260-274) |
| P0-002 | QuickView dead on home | `onQuickView` prop only passed by ShopView; NewArrivals doesn't pass it |
| P1-001 | Add to Cart doesn't work | CTA is a `<span>` inside `<Link>` — navigates to PDP, no cart mutation |

### Design Intelligence Applied:
- **Category:** E-commerce Luxury (from ui-ux-pro-max `products.csv` row 4)
- **Style:** Liquid Glass + Glassmorphism, premium colors + minimal accent
- **Key:** Elegance & sophistication, premium materials
- **Token compliance:** Use `text-gold-dark` for saved state, `text-live` for active, existing `tracking-eyebrow`/`tracking-button`

---

## Dependency Graph (Typed DAG)

```
Level 0 (parallel, no deps):
  ├── T1: Create useWishlistStatus hook (check if item is saved)
  ├── T2: Create useCardActions hook (cart/wishlist mutation + toast + event dispatch)
  └── T3: Create self-contained QuickViewModal (internal state, lazy-loaded)

Level 1 (depends on T1, T2, T3):
  └── T4: Rewire ProductCardV2 (Heart, QuickView, Add-to-Cart)

Level 2 (depends on T4):
  ├── T5: Verify NewArrivals (home) — QuickView now works without prop
  └── T6: Verify ShopView — existing onQuickView still works (backward compat)

Level 3 (depends on T5, T6):
  └── T7: Lint + typecheck + build verification
```

---

## Phases

### Phase 0: First Principles (DONE)
- Root question: "How do we make 3 dead buttons on the product card functional using existing APIs and event bus?"
- Components: Heart (wishlist toggle), QuickView (modal), Add to Cart (cart mutation)
- Failure modes: API down (toast error), double-click (debounce), SSR (no window)
- Anti-OOM: No data size concerns — single item mutations
- Anti-OOD: Stay in Next.js 14 App Router, existing patterns, existing tokens

### Phase 1: State Analysis (DONE — see above)

### Phase 2: Typed DAG Plan (THIS FILE)

### Phase 3: Implementation

#### T1: Create `useWishlistStatus` hook
**File:** `src/hooks/use-wishlist-status.ts` (NEW)
**Type:** implement
**Inputs:** auctionId
**Outputs:** `{ isSaved, isLoading }`
**Logic:**
- On mount: fetch `/api/wishlist` → check if auctionId is in items
- Listen for `hype:wishlist-changed` event → refetch
- Return `isSaved` boolean + `isLoading`
**Guardrails:** SSR-safe (return false during SSR), no infinite loops
**Estimated tokens:** 500

#### T2: Create `useCardActions` hook
**File:** `src/hooks/use-card-actions.ts` (NEW)
**Type:** implement
**Inputs:** auction (Auction object)
**Outputs:** `{ toggleWishlist, addToCart, isWishlistLoading, isCartLoading }`
**Logic:**
- `toggleWishlist()`: if saved → DELETE `/api/wishlist` {auctionId}; else → POST `/api/wishlist` {auctionId}. Then fetch new count → `notifyWishlistChanged(count)`. Toast success/error.
- `addToCart()`: POST `/api/cart` {auctionId, qty:1}. Then fetch new count → `notifyCartChanged(count)`. Toast success/error.
- Loading states for both (prevent double-click)
**Guardrails:** preventDefault + stopPropagation in caller, not here. Debounce. Error handling.
**Estimated tokens:** 800

#### T3: Make QuickView self-contained in ProductCardV2
**File:** `src/components/shared/product-card-v2.tsx` (MODIFY)
**Type:** implement
**Inputs:** existing onQuickView prop (optional, for backward compat)
**Outputs:** QuickView works even when onQuickView is NOT passed
**Logic:**
- Add internal `const [internalQuickView, setInternalQuickView] = useState<Auction | null>(null)`
- QuickView button onClick: if `onQuickView` prop exists → call it; else → `setInternalQuickView(auction)`
- Render `<QuickView auction={internalQuickView} onClose={() => setInternalQuickView(null)} />` at bottom
- Lazy import QuickView via `next/dynamic` to avoid bundling in list view
**Guardrails:** backward compat (ShopView's onQuickView still works), no SSR issues (modal only renders on client)
**Estimated tokens:** 400

#### T4: Rewire ProductCardV2 — Heart + Add to Cart
**File:** `src/components/shared/product-card-v2.tsx` (MODIFY)
**Type:** implement
**Depends on:** T1, T2, T3
**Changes:**
1. **Heart button (line 260-274):**
   - Import `useWishlistStatus` + `useCardActions`
   - `const { isSaved } = useWishlistStatus(auction.id)`
   - `const { toggleWishlist, isWishlistLoading } = useCardActions(auction)`
   - onClick: `e.preventDefault(); e.stopPropagation(); toggleWishlist()`
   - Visual: when `isSaved` → `fill="currentColor"` + `text-gold-dark` class
   - aria-label: dynamic — "Remove from wishlist" / "Save to wishlist"
   - Loading: show spinner or disable button

2. **Add to Cart (line 372-389 CTA strip):**
   - For `mode === "buy-now"`: convert `<span>` to `<button>` with `onClick` that calls `addToCart()` + preventDefault + stopPropagation
   - For `mode === "auction"`: keep as navigational ( Place Bid → go to PDP )
   - Loading state: show "Adding..." text
   - Toast: "Added to bag" on success

3. **QuickView button (line 242-258):**
   - Already handled in T3 — self-contained modal
**Guardrails:**
- `preventDefault` + `stopPropagation` on all action buttons (prevent Link navigation)
- Token compliance: `text-gold-dark` for saved, `tracking-button` for CTA text
- No arbitrary text sizes
- Keep existing hover-only pattern (buttons appear on hover)
- `reduceMotion` for all animations
**Estimated tokens:** 1200

#### T5: Verify NewArrivals (home page)
**File:** `src/components/home/new-arrivals.tsx` (NO CHANGE needed)
**Type:** verify
**Logic:** ProductCardV2 now has self-contained QuickView. NewArrivals doesn't pass onQuickView → internal modal handles it.
**Guardrails:** QuickView opens when clicking eye icon on home page
**Estimated tokens:** 100

#### T6: Verify ShopView (backward compat)
**File:** `src/components/shop/shop-view.tsx` (NO CHANGE needed)
**Type:** verify
**Logic:** ShopView passes `onQuickView={setQuickView}`. ProductCardV2 checks: if onQuickView prop exists → use it; else → internal modal. Both paths work.
**Guardrails:** ShopView's existing QuickView modal still works
**Estimated tokens:** 100

#### T7: Lint + Typecheck + Build
**Type:** verify
**Commands:**
- `npm run lint` (eslint-config-next)
- `npx tsc --noEmit` (TypeScript strict)
- `npm run build` (production build)
**Guardrails:** Zero new lint errors, zero type errors, build succeeds
**Estimated tokens:** 300

### Phase 4: Testing & Verification
- Manual: click Heart on a product card → check wishlist badge increments → click again → decrements
- Manual: click QuickView eye on home page → modal opens
- Manual: click "Add to Bag" on buy-now card → cart badge increments → toast appears
- Manual: verify auction-mode card still navigates to PDP on CTA click
- Build: `npm run lint` + `npx tsc --noEmit` + `npm run build`

### Phase 5: Audit & Feedback
- Log outcome to NEXUS: `nexus_log_outcome("frontend-ui-engineering", "correct", "Wired ProductCardV2 Heart/Cart/QuickView")`
- Learning note: "QuickView self-contained pattern: check if onQuickView prop exists, fall back to internal modal state. Backward compatible."
- Plan vs execution matrix

---

## Resource Mapping (from NEXUS routing)

| Resource | Type | Role |
|----------|------|------|
| frontend-ui-engineering | skill (T1, 153 correct) | Primary skill |
| zustand-cart-store | skill (T1) | Cart pattern reference |
| frontend-patterns | skill (T1) | Component patterns |
| yournextstore | skill (T2) | Next.js e-commerce reference |
| ui-ux-pro-max/products.csv | design data | E-commerce Luxury category |
| open-design/design-systems | design data | Luxury pattern reference |

---

## Guardrails Summary

| Guardrail | How Enforced |
|-----------|-------------|
| No arbitrary text sizes | Use `text-2xs`, `text-gold-dark`, `tracking-button` tokens |
| No banned colors | Use gold for saved state, not blue/purple |
| Immutable updates | API handles store mutations via updateStore() |
| Server-only store | ProductCardV2 is "use client" — calls API, not store directly |
| preventDefault on action buttons | All button onClicks call e.preventDefault() + e.stopPropagation() |
| Backward compatibility | onQuickView prop still works if passed (ShopView) |
| SSR safety | Hooks return safe defaults during SSR (isSaved=false, isLoading=false) |
| Debounce | isWishlistLoading/isCartLoading prevent double-click |
| Motion preferences | reduceMotion() wrapper on all animations |

---

## Files Touched

| File | Action | Lines |
|------|--------|-------|
| `src/hooks/use-wishlist-status.ts` | CREATE | ~40 |
| `src/hooks/use-card-actions.ts` | CREATE | ~60 |
| `src/components/shared/product-card-v2.tsx` | MODIFY | ~30 lines changed |
| `src/components/home/new-arrivals.tsx` | NO CHANGE | — |
| `src/components/shop/shop-view.tsx` | NO CHANGE | — |

**Total new code:** ~100 lines (2 hooks)
**Total modified code:** ~30 lines in product-card-v2.tsx
