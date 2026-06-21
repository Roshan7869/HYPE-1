# Page 04 — Product Detail (Shop) (`/shop/[slug]`) — `src/app/shop/[slug]/page.tsx`

**Status:** 🟢 GOOD — Well implemented, minor gaps
**Components:** `ProductDetail`, `ImageGallery`, `SizeGuide`, `ProductImage`, `RecentlyViewed`, `Recommendations`

---

## PRD Spec (33-PRODUCT-DETAIL.md)

### Layout
```
2-col: Left 60% | Right 40%
├── Left: Media + Bank Offers + Authenticity + Specs
└── Right: Buy Panel (Brand, Title, Rating, Price, Size, PIN, CTAs)
```

### Left Column
- **Product Gallery**: Multi-image, zoom on hover, thumbnail carousel
- **Bank Offers Grid**: 3 cards (HDFC 10%, No Cost EMI, UPI Cashback)
- **Authenticity Banner**: HYPE Verified steps (3 bullets)
- **Specs Table**: Brand, Silhouette, Colorway, Release Date, Style SKU, Material

### Right Column
- **Header**: Brand + Verified badge + Title + Rating + Share
- **Pricing**: Selling Price (large) + MRP strikethrough + Save %
- **Size Selector**: UK sizes grid + Size Chart link + Qty dropdown (1-5)
- **PIN Validator**: Input + Check button → delivery date, COD, returns
- **CTAs**: Add to Bag (outline) + Buy Now (solid black) + Wishlist
- **Trust Line**: Authenticity Guarantee + Ships in 24h

### Below Fold
- **Reviews**: Ratings breakdown (5-star bars) + Verified buyer reviews + Q&A
- **Recommendations**: "You May Also Like" 4-col grid
- **Mobile Sticky Bar**: Price + Add to Bag + Buy Now (fixed bottom)

---

## Current Implementation (ProductDetail.tsx)

✅ **Well Implemented:**
- 2-col layout with correct proportions
- ImageGallery with zoom + thumbnails
- BankOffers component (3 cards)
- AuthenticityBanner (3 steps)
- SpecsTable (6 rows)
- Right panel: all elements present
- PIN validation with delivery date
- Add to Bag / Buy Now / Wishlist
- ReviewsSection with ratings bars + generated reviews
- Recommendations with 4-col grid
- MobileStickyBar fixed bottom

---

## Gaps / Issues

| Area | Current | PRD | Gap |
|------|---------|-----|-----|
| **Colorway** | Used in eyebrow badge | Used in title area | OK |
| **MRP Calculation** | `retail * 1.12` fallback | Explicit MRP field | Minor |
| **Size Chart** | SizeGuide component | Modal size-equivalency | Verify modal |
| **Q&A Module** | Not implemented | Searchable Q&A | Missing |
| **User Photo Uploads** | Not in reviews | Gallery of fit pics | Missing |
| **Add Review Form** | Button only | Star selection + text + image upload | Missing |
| **Share Button** | Present | Present | ✓ |
| **Condition Badge** | "Deadstock (DS)" hardcoded | From product.condition | Minor |

---

## Tasks

### Quick Fixes
- [ ] Add Q&A module component (searchable list)
- [ ] Add user photo uploads to reviews
- [ ] Implement "Write a review" modal with stars + text + image upload
- [ ] Make condition badge dynamic from product.condition
- [ ] Verify SizeGuide opens modal with UK/US/EU equivalency
- [ ] Ensure MRP uses product.retail when available, not fallback calc

### Verification
- [ ] Test PIN validation flow (6 digits → delivery date + COD + returns)
- [ ] Test Add to Bag → cart count updates
- [ ] Test Buy Now → redirects to checkout with params
- [ ] Test Wishlist toggle → toast + count updates
- [ ] Test mobile sticky bar appears < 768px
- [ ] Verify responsive: single column < 1100px, gallery stacks above buy panel

---

## Dependencies
- **Requires:** 00-DESIGN-SYSTEM-FOUNDATION (tokens, fonts)
- **Blocks:** None

---

## Files to Modify
- `src/components/shop/product-detail.tsx` — add Q&A, review modal, photo uploads
- `src/components/shared/size-guide.tsx` — verify modal
- `src/app/shop/[slug]/page.tsx` — verify page structure