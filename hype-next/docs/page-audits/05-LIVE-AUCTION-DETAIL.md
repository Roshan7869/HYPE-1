# Page 05 — Live Auction Detail (`/live-auctions/[slug]`) — `src/app/live-auctions/[slug]/page.tsx`

**Status:** 🟢 GOOD — Comprehensive, feature-rich
**Components:** `AuctionDetail`, `AuctionProvenance`, `BidHistory`, `MarketContext`, `PriceHistoryChart`, `ShippingSection`, `RelatedAuctions`, `RecentlyViewed`

---

## PRD Spec (03-LIVE-AUCTION-DETAIL.md)

### Layout
```
Magazine layout: Left 1.15fr (gallery) | Right 1fr (info + bid panel)

Left Column:
├── Main Image: Large, gradient bg, badges overlay (Live, Colorway, Lot, Verified, HypeIndex)
├── Thumbnails: 4-col grid, hover scale
├── Quick Info Chips: Brand, Style Code, Colorway, Release

Right Column:
├── Header: Brand + Category + Lot # + Title + Description + Tags
├── Urgency Strip: "Last chance" / "Closing today" / "X bidders competing"
├── Authenticity + Condition Row: Verified badge + Condition/Size + Region
├── Bid Panel (Primary CTA):
│   ├── Current Bid + Timer (hero variant)
│   ├── Bid Input: ₹ prefix, number input, min/max/step, +/- buttons, quick increments
│   ├── Place Bid (button-in-button with gavel) + Watchlist + Share
│   └── Watching Avatars + Bid Count
├── Mobile Sticky Bid Sheet (fixed bottom < md)
└── Quick Links: Provenance → Bid History → Market → Shipping

Below Fold Sections:
├── Provenance: Story + Authentication card + Cert ID + Timeline + Evidence
├── Bid History: Live stream table + Mini SVG chart (auto-updates)
├── Market Context: 4 stat cards (Retail, Current, Last Sale, Premium) + Reserve Indicator + Range Bar
├── Shipping: 4 icon cards + Seller card (rating widget) + Stats grid + Guarantee
└── Related Auctions: 4-col grid
```

---

## Current Implementation (AuctionDetail.tsx + auction-detail.tsx)

✅ **Excellent Implementation:**
- Magazine layout with correct proportions
- Image gallery with gradient bg + badges overlay
- Thumbnails grid
- Quick info chips
- Header with description + tags
- UrgencyStrip (3 states: last chance, closing today, hot lot)
- Authenticity row with badges
- Bid panel: Current bid + hero timer + bid input with +/- + quick increments
- Real Place Bid handler with toast + outbid detection via CustomEvent
- Watchlist + Share buttons
- Watching avatars + bid count
- Mobile sticky bid sheet (hidden md+)
- Quick links row
- Provenance section with cert ID + timeline + evidence placeholders
- BidHistory: Live stream (4-8s) + mini SVG chart + outbid events
- MarketContext: 4 stat cards + ReserveIndicator + Range bar
- ShippingSection: icon cards + SellerRating widget + stats + guarantee
- RelatedAuctions: 4-col grid with RelatedCard

---

## Gaps / Issues

| Area | Current | PRD | Gap |
|------|---------|-----|-----|
| **PriceHistoryChart** | Recharts AreaChart (12-month) | PRD mentions it | ✓ Exists |
| **Reserve Indicator** | Visual bar + met/not-met | PRD mentions | ✓ Exists |
| **Seller Rating** | SellerRating widget | PRD mentions | ✓ Exists |
| **Outbid Toast** | CustomEvent listener | PRD mentions | ✓ Exists |
| **Bid Stream** | Simulated 4-8s, capped at 8 | PRD mentions | ✓ Exists |
| **WhatsApp Float** | Fixed bottom-right | Not in PRD | Additive |
| **Concierge CTA** | For lots > ₹1L | Not in PRD | Additive |

---

## Minor Improvements

### Bid Panel
- [ ] Quick increment buttons: verify responsive layout on mobile
- [ ] Bid input: ensure min/max/step enforced on mobile keyboard
- [ ] Place Bid button: loading state "Bidding..." works

### Bid History
- [ ] Table: ensure horizontal scroll on mobile
- [ ] Mini chart: verify SVG scales correctly
- [ ] Live stream badge: "Live stream" with pulsing dot

### Market Context
- [ ] ReserveIndicator: verify animation when met
- [ ] Range bar: 60% fill — make dynamic based on actual position

### Provenance
- [ ] Evidence placeholders: replace emoji (🧾 📜 📦) with SVG icons
- [ ] Cert ID link: `/authentication` page doesn't exist yet

### Mobile
- [ ] Sticky bid sheet: verify 180px padding on main (has-mobile-bid-sheet)
- [ ] Touch targets: all buttons ≥ 44px

---

## Tasks

### Verification & Polish
- [ ] Test full bid flow: input → place bid → toast → displayBid updates → outbid toast
- [ ] Test bid stream: wait 8s → new bid appears → chart updates → outbid fires
- [ ] Test mobile: bid sheet sticky, all touch targets work
- [ ] Verify reduced-motion: animations disabled, bid stream stops
- [ ] Verify timer: counts down correctly, switches to "Closed" at 0

### Content
- [ ] Replace evidence emojis with Lucide icons (FileText, ScrollText, Package)
- [ ] Add `/authentication` page or update cert link
- [ ] Ensure all auction data fields populate (provenance, conditionNotes, authenticator)

### Performance
- [ ] BidHistory cleanup: clearInterval on unmount works
- [ ] PriceHistoryChart: memoized data, no re-render issues
- [ ] Image gallery: hover crossfade smooth

---

## Dependencies
- **Requires:** 00-DESIGN-SYSTEM-FOUNDATION (tokens, fonts)
- **Blocks:** None

---

## Files to Modify
- `src/components/auction/auction-detail.tsx` — minor polish
- `src/components/auction/price-history-chart.tsx` — verify
- `src/components/auction/bid-history.tsx` (inline in auction-detail.tsx) — verify
- `src/app/live-auctions/[slug]/page.tsx` — verify structure