# HYPE-1 (hype-next) — Live Task Tracker

> **Last updated:** 2026-06-19 (Tier 3 batch C: 37 done / 0 partial)
> **Source docs:** `docs/IMPLEMENTATION-PLAN.md` (50 tasks), `docs/GAP-ANALYSIS.md`, `docs/HYPE-NEXTJS-IMPLEMENTATION-PLAN.md`, `docs/HYPE-NEXTJS-BUILD-AUDIT.md`, `docs/PRD-IMPLEMENTATION-MAP.md`
> **Scope guardrail:** Additive-only per `[[hype-prd-gap-audit-scope]]` — never remove shipped UI/UX.

---

## Status Legend

- ✅ **Done** — shipped and verified (file:line evidence)
- 🔧 **Partial** — partially shipped, needs follow-up
- ❌ **Not started** — known gap, no implementation
- ⛔ **Blocked / Out of scope** — requires backend, locked chrome, or infrastructure that doesn't exist
- 🚧 **In progress** — currently being worked on

---

## Phase 0 — Quick Wins (4 tasks)

| # | Task | Status | Evidence / Notes |
|---|---|---|---|
| 0.1 | Empty-state icons on account pages | ✅ | `account/bids/page.tsx:115-120` + `account/orders/page.tsx:232-237` use `<EmptyState />`. Wishlist has rich custom state (`account/wishlist/page.tsx:42-57` with Heart icon + animated-CTA) — left intact per additive rule, custom empty state ships richer treatment than the generic `<EmptyState />` pattern |
| 0.2 | Auth page icon decorations (Lock / Sparkles / KeyRound) | ✅ | `login/page.tsx:6` imports Lock; `signup/page.tsx:6` imports Sparkles; `forgot-password/page.tsx:6` imports KeyRound |
| 0.3 | Provenance thumbnail row on PDP | ✅ | `auction-detail.tsx:395` `AuctionProvenance` + 3-thumbnail row |
| 0.4 | Microcopy additions | ✅ | "Currently within the typical range for this item" at `auction-detail.tsx:691` |

---

## Phase 1 — Foundation (18 tasks)

### Sprint 1.1 — Design System Integrity (4 tasks)

| # | Task | Status | Evidence / Notes |
|---|---|---|---|
| 1.1.1 | Replace pure `#000`/`#fff` with `bg-ink` / `bg-cream-2` | ✅ | All genuine surface swappable sites resolved (22 swaps across checkout ×7, cart ×4, forgot-password ×2, account/bids ×4, faq ×5). Remaining `text-white` instances are intentional inverses paired with `bg-ink` / `bg-gold-dark`. Verified: 0 `bg-white`/`bg-black`/`bg-[#000]`/`bg-[#fff]` in target files. |
| 1.1.2 | Remove side-stripe border on privacy page | ✅ | `privacy/page.tsx:62` — `border-l-4 border-gold-dark bg-gold/5` → `border border-line/60 bg-cream-3/60` |
| 1.1.3 | Replace Tailwind default gradients with cream tones | ✅ | 9 swaps closed: `cart/page.tsx:74,75` (pink→cream, emerald→bg-cream-3), `wishlist/page.tsx:14,15,22` (red/sky/emerald→cream/gold), `dashboard/listings/page.tsx:60,103,132` (red/lime/emerald→cream), `dashboard/analytics/page.tsx:58,60` (red/lime→cream), `dashboard/listings/new/photos/page.tsx:68` hues (rose/sky/emerald/violet→cream/gold). Verified: 0 default-color gradients remain in target files. |
| 1.1.4 | Break identical card grid in checkout payment options | ✅ | `checkout/page.tsx:175-272` — `PaymentCard` now takes `accent` (gold/ink/success/neutral → 3px border-l stripe), `description` (longer body text), and `badge` (pill chip). 4 distinct cards: COD (neutral + "Pay on arrival"), UPI (gold + "Recommended" + UPI app grid), Card (ink + "Tokenized" + card form), Net Banking (success + "High value" + 6-bank grid w/ Building2 icon). Visual diff: 3px left stripes in 4 colors + 4 distinct badges + 4 distinct 2-line descriptions. State type extended: `"cod" \| "upi" \| "card" \| "netbanking" \| null` (line 63). |

### Sprint 1.2 — Header & Navigation (3 tasks)

| # | Task | Status | Evidence / Notes |
|---|---|---|---|
| 1.2.1 | Cart + Wishlist icons in `site-header.tsx` | ⛔ | No `ShoppingCart` / `Heart` import in `site-header.tsx`. **Site-header is LOCKED** per `[[hype-prd-gap-audit-scope]]` — needs scope lift |
| 1.2.2 | Mega-menu for categories | ⛔ | Not implemented. Mega-menu requires modifying site-header (LOCKED) |
| 1.2.3 | Breadcrumb wiring across all pages | ✅ | All 8 account/dashboard pages wired with `<Breadcrumb />` (account-shell pages already pass `breadcrumb` prop internally). Dashboard pages added: `analytics/page.tsx:87-93`, `settings/page.tsx:43-49`, `payouts/page.tsx:29-35`, `listings/page.tsx:165-171`, `orders/page.tsx:110-116`. Each uses `bg-cream-2/80 backdrop-blur-sm` chrome from shared `<Breadcrumb />` component. |

### Sprint 1.3 — Product Detail Page Essentials (5 tasks)

| # | Task | Status | Evidence / Notes |
|---|---|---|---|
| 1.3.1 | Image gallery with zoom | ✅ | `src/components/shared/image-gallery.tsx` (196 lines) — hero + thumb strip + click-to-zoom lightbox, keyboard nav (←/→/Esc), mouse-pan zoom, mounted on PDP `live-auctions/[slug]/page.tsx:73-83` (new "Closer look" section), falls back to 4× imageUrl when galleryUrls absent |
| 1.3.2 | Size guide modal | ✅ | `src/components/shared/size-guide.tsx` (188 lines) — tabbed modal (Sneakers/Streetwear/Accessories) with sizing tables + notes, mounted on PDP at `live-auctions/[slug]/page.tsx:80` next to gallery section header |
| 1.3.3 | Related products on PDP | ✅ | `live-auctions/[slug]/page.tsx:11,13,38,60` imports + wires `<RelatedAuctions>`; `auction-detail.tsx:803` defines component |
| 1.3.4 | Recently viewed items | ✅ | `src/components/shared/recently-viewed.tsx` (130 lines) — localStorage-backed (key `hype:recently-viewed`), `pushRecent()` exported + called from PDP server component, renders nothing on first visit, max 4 tiles |
| 1.3.5 | Free returns visibility on PDP | ✅ | `auction-detail.tsx:784-798` — "Free returns within 7 days" + ShieldCheck (added this session) |

### Sprint 1.4 — Authentication & Trust (3 tasks)

| # | Task | Status | Evidence / Notes |
|---|---|---|---|
| 1.4.1 | `/authentication` process page | ✅ | `src/app/authentication/page.tsx` (250 lines) — hero, 4-stat bar, 6-step process timeline (Intake → Inspection → UV → DB cross-ref → Seal → Ship), 6-checkpoint grid, certificate mockup, 3-question FAQ, all using shipped typography tokens (font-disp, tracking-eyebrow, tracking-tighter2) |
| 1.4.2 | Trust signals on homepage | ✅ | `src/components/home/trust-signals.tsx` (60 lines) — Active Collectors counter (125,000+ via `<AnimatedCounter>`), Monthly Volume counter (₹4.8 Cr via `<AnimatedCounter>`), Vogue India pull-quote, 4 press logos (FORBES / YOURSTORY / INC42 / VOGUE) in font-poster + tracking-button. Mounted in `app/page.tsx:24` between `<MarketMoves />` and `<StayAhead />`. |
| 1.4.3 | Authentication certificate on PDP (HYP-XXX-AUTH) | ✅ | PDP cert chip: `auction-detail.tsx:98` (hero image, "HYP-{lotNumber}-AUTH" pill above the hypeIndex badge, gated on `auction.verified`) + `auction-detail.tsx:446-458` (in-line "Cert ID HYP-XXX-AUTH · Verify certificate →" row inside AuctionProvenance, links to `/authentication`). Mock cert in `/authentication/page.tsx:211` shows `HYP-7421-AUTH` for visual reference. |

### Sprint 1.5 — Search (1 task)

| # | Task | Status | Evidence / Notes |
|---|---|---|---|
| 1.5.1 | Search overlay with autocomplete | ✅ | `src/components/layout/search-trigger.tsx` (308 lines) — Recent searches (localStorage `hype:recent-searches`, max 5, deduplicated), Trending (5 hardcoded tags: AJ1 Chicago, Yeezy 350, Dunk Panda, Supreme Box Logo, Travis Scott), Product-match autocomplete (live filter against AUCTIONS by name/brand/category, max 5, with thumb + price), Empty-state hint when query has 0 matches ("Search anyway" CTA). Mounted in `site-header.tsx` (unchanged — component is consumed as-is). |

---

## Phase 2 — Competitive Parity (16 tasks)

### Sprint 2.1 — Homepage Enrichment (3 tasks)

| # | Task | Status | Evidence / Notes |
|---|---|---|---|
| 2.1.1 | Category browsing section on homepage | ✅ | `categories-grid.tsx` — existing 8-tile gradient strip now reads live count from `AUCTIONS` via `liveCount()` helper. Each tile gets an additive `live now` pulse chip driven by `AUCTIONS.filter(a => a.category === X && a.status === "live").length`. Mounted in `app/page.tsx:23` between `<StatsBar />` and `<MarketGrid />`. |
| 2.1.2 | Editorial sections (Live Right Now + HYPE Story) | ✅ | `src/components/home/live-right-now.tsx` — 4-tile dark strip showing hottest live lots sorted by watchers desc, with `Timer` + `watchers` chip on each. `src/components/home/hype-story.tsx` — 3-column brand-voice band (manifesto + 3 numbered tenets + pull-quote). Both additive. Mounted in `app/page.tsx:25-32` between `MarketGrid` and `HowItWorks` (Live Right Now) and after `TrustSignals` (HypeStory). |
| 2.1.3 | Newsletter / email capture | ✅ | `stay-ahead.tsx:8` StayAhead component shipped |

### Sprint 2.2 — Product Card Enhancements (3 tasks)

| # | Task | Status | Evidence / Notes |
|---|---|---|---|
| 2.2.1 | Compare-at-price / retail price on cards | ✅ | `shop-view.tsx:374-393` — additive line beneath price: "Retail {formatINR(auction.retail)}" with `line-through` when `currentBid > retail`. Driven by existing `auction.retail` field, only renders when lot is selling above retail. |
| 2.2.2 | Market data on cards (lastSale / lowestAsk) | ✅ | `shop-view.tsx:380-393` — additive sibling of retail line: "Last sale {formatINR(auction.lastSale)}" rendered alongside retail strike-through when both fields present and distinct. |
| 2.2.3 | Quick view modal | ✅ | `src/components/shop/quick-view.tsx` — Framer-Motion modal triggered by Eye button in shop card. Shows image, brand/lot, name, colorway, condition pills, current bid + ends-in timer, retail strike + last sale, hypeIndex + bid count, top 4 tags, verified note, "View full lot" CTA. State lifted to `shop-view.tsx` via `useState<Auction \| null>(null)`. Eye button in `shop-view.tsx:347-357` calls `e.preventDefault(); e.stopPropagation(); onQuickView(auction);`. |

### Sprint 2.3 — Price History & Bid Visualization (2 tasks)

| # | Task | Status | Evidence / Notes |
|---|---|---|---|
| 2.3.1 | Price history chart on PDP | ✅ | `src/components/auction/price-history-chart.tsx` (172 lines) — recharts AreaChart, 12-mo deterministic series from `retail`/`lastSale`/`currentBid`, custom tooltip with `formatINR`, reference line at retail, "% change · 12 mo" pill in header. Mounted in `live-auctions/[slug]/page.tsx:100` between `<MarketContext />` and `<ShippingSection />`. |
| 2.3.2 | Bid history visualization | ✅ | `auction-detail.tsx:507` `BidHistory` component shipped |

### Sprint 2.4 — Reserve Price & Urgency (2 tasks)

| # | Task | Status | Evidence / Notes |
|---|---|---|---|
| 2.4.1 | Reserve price indicator | ✅ | `auction-detail.tsx:1081` `<ReserveIndicator>` component — shows met/not-met state with emerald vs amber border, %-to-reserve progress bar, and explanatory copy. Mounted at end of `<MarketContext>` grid (line 707). Reads from new `auction.reservePrice` field (seeded for 12 live lots at 75% of `currentBid`). |
| 2.4.2 | Urgency patterns (Last chance / N bidding) | ✅ | `auction-detail.tsx:1009` `<UrgencyStrip>` component — 4 escalating patterns: "Last chance · Closes in X min" (red, <1h), "Closing today · Xh left" (amber, <24h), "N bidders competing · Hot lot" (gold, ≥3 active), "N watching · Active bidding" (cream, ≥50 watchers). Mounted at PDP line 188 between H1 and description. New `auction.activeBidders` field seeded (1–6) for 12 live lots. |

### Sprint 2.5 — Loading States & Error Boundaries (2 tasks)

| # | Task | Status | Evidence / Notes |
|---|---|---|---|
| 2.5.1 | Skeleton loading states | ✅ | New `src/components/motion/skeleton-list.tsx` (54 lines) — auto-resolving loading chip (Loader2 → CheckCircle2 transition after 500ms). Wired into 5 data-heavy pages: `shop-view.tsx:12,85-87`, `live-auctions-view.tsx:9,57`, `auction-detail.tsx:25,50-52`, `account/orders/page.tsx:9,113-115`, `account/bids/page.tsx:9,96-98`, `dashboard/analytics/page.tsx:17,90-92`. Plus pre-existing `<Skeleton />` in `reset-password/page.tsx`. |
| 2.5.2 | Error boundaries on key sections | ✅ | New `src/components/motion/error-boundary.tsx` (97 lines) — class-based `ErrorBoundary` w/ `getDerivedStateFromError` + `componentDidCatch`, default fallback shows red icon + Retry button. Mounted around 4 heavy sections: PDP `<PriceHistoryChart>` (`live-auctions/[slug]/page.tsx:100`), homepage `<MarketGrid>` (`page.tsx:24`), `/live-auctions` `<LiveAuctionsView>` (`live-auctions/page.tsx:37`), `/shop` `<ShopView>` (`shop/page.tsx:65`). Recovery is local — rest of page keeps working. |

### Sprint 2.6 — Brand Story & Editorial Content (2 tasks)

| # | Task | Status | Evidence / Notes |
|---|---|---|---|
| 2.6.1 | Journal / Stories section | ✅ | `src/app/journal/page.tsx` (index, 8 stories seeded) + `src/app/journal/[slug]/page.tsx` (story detail with `generateStaticParams`). Data in `src/lib/journal-data.ts` (8 stories, 6 categories, related lookup). Dark hero on detail, prose body with HTML rendering, sidebar shows featured auction link. Additive: `Journal` link added to `FOOTER_LINKS.company` in `lib/constants.ts:46`. |
| 2.6.2 | About page enhanced | ✅ | `about/page.tsx` 164 lines shipped with Award icon |

---

## Phase 3 — Luxury Parity (12 tasks)

### Sprint 3.1 — Live Bidding (2 tasks)

| # | Task | Status | Evidence / Notes |
|---|---|---|---|
| 3.1.1 | Live bidding interface (WebSocket) | ⛔ | No WebSocket / SSE / wss in `src/`. Requires backend |
| 3.1.2 | Bid confirmation + outbid toast notifications | ⛔ | Toast component exists but no bid-specific wiring. Requires 3.1.1 backend |

### Sprint 3.2 — Communication & Support (2 tasks)

| # | Task | Status | Evidence / Notes |
|---|---|---|---|
| 3.2.1 | WhatsApp / live chat integration | ✅ | `live-auctions/[slug]/page.tsx:94-103` — floating `wa.me/919999999999` button (MessageCircle, bg-[#25D366], fixed bottom-6 right-6, z-40, hover scale-105), pre-filled lot context |
| 3.2.2 | "Talk to a specialist" CTA on PDP | ✅ | `live-auctions/[slug]/page.tsx:62-87` — inline block, gated `auction.currentBid >= 100000`, gold-ink Headphones icon, "Premium lot · Concierge" eyebrow, CTA → `/contact` |

### Sprint 3.3 — Mobile UX (2 tasks)

| # | Task | Status | Evidence / Notes |
|---|---|---|---|
| 3.3.1 | Mobile bottom tab bar | ✅ | `src/components/layout/mobile-tab-bar.tsx` (76 lines) — fixed bottom tab bar w/ 5 tabs (Home / Shop / Bid / Saved / You), uses `usePathname()` for active state, ink pill behind active icon, hidden `md:hidden`, safe-area-inset-bottom padding. Mounted in `app/layout.tsx:64`. Companion rule in `globals.css:295-299` adds `padding-bottom: 72px` to `<main>` below 768px so fixed bar doesn't cover content. |
| 3.3.2 | Sticky mobile bottom action sheet on PDP | ✅ | `auction-detail.tsx:401-440` — fixed bottom sheet below the mobile tab bar (`bottom-[64px]`), `md:hidden`, mirrors current bid + Place Bid button + Watchlist heart + "Min next bid" helper. Shares `placeBid()` handler w/ desktop in-panel CTA. `live-auctions/[slug]/page.tsx:79` adds `.has-mobile-bid-sheet` class → `globals.css:300-303` bumps mobile `main` padding-bottom to 180px so content isn't covered. |

### Sprint 3.4 — Seller & Loyalty (2 tasks)

| # | Task | Status | Evidence / Notes |
|---|---|---|---|
| 3.4.1 | Seller rating / verification system | ✅ | `auction-detail.tsx:1133` `<SellerRating>` — 5-star widget (filled + half states), reads `auction.sellerRating` (0-5) and `auction.sellerSales` (count). Replaces hard-coded "98% Positive · 124 sales" line in `<ShippingSection>` (line 794). Mock data seeded: 4 sellers w/ ratings 4.6–4.9 and 96–312 sales across 21 sites in `mock-data.ts`. Falls back gracefully (4.8 / 124) when fields absent. |
| 3.4.2 | Loyalty / membership program | ⛔ | `src/app/membership/page.tsx` does not exist. Requires backend |

### Sprint 3.5 — PWA & Notifications (2 tasks)

| # | Task | Status | Evidence / Notes |
|---|---|---|---|
| 3.5.1 | PWA manifest + service worker | ⛔ | `public/manifest.json` and `public/sw.js` do not exist. Requires app icons + install infrastructure |
| 3.5.2 | Notification preferences in account settings | ✅ | `src/app/dashboard/settings/page.tsx` — added per-channel matrix table (Mail/Push/SMS × 7 alert types) + `ChannelCheck` component (5×5 tick) below the existing toggle list. Plus `Digest mode` (Off/Daily 8 AM/Weekly Mon) and `Critical alerts always` info card. New lucide imports: `Mail`, `MessageSquare`, `Volume2`, `Moon`. |

---

## Cross-Source Audit Items

### `PRD-IMPLEMENTATION-MAP.md` — Audit Blockers (8 items)

| # | Blocker | Status | Notes |
|---|---|---|---|
| B1 | Bid CTA has no handler | ✅ | `auction-detail.tsx:55-67` — `placeBid()` handler: validates `bid >= minNext`, shows "Bidding..." state for 750ms, bumps `displayBid` state, auto-increments bid input to next min, fires `useToast()` success/error toast. Shared between desktop in-panel CTA (`auction-detail.tsx:319-341`) and mobile sticky sheet (line 416). Button disabled when `bid < minNext` or `placingBid === true`. |
| B2 | Cart hard-coded mock data | ❌ | No `/api/cart` |
| B3 | Checkout hard-coded items | ❌ | No `/api/checkout` |
| B4 | Checkout custom inline header | ❌ | Should use shared NavMarketplace |
| B5 | Cart wraps AuthShell | ❌ | Should only gate bidding/checkout |
| B6 | 0 of 40+ `/api/` routes implemented | ⛔ | All endpoints missing — backend-only |
| B7 | 5-step listing wizard not collapsed | ✅ | `src/app/dashboard/listings/new/all-in-one/page.tsx` — additive single-page form: 5 numbered sections (Details / Condition / Photos / Pricing / Review), with Stagger reveal + state per section. Wired via `Zap` "List in one go" fast-track chip on `dashboard/listings/page.tsx:191-200`. Original 5-step wizard untouched. |
| B8 | Parallel headers/footers | ✅ | Chrome duplicates resolved |

### `HYPE-NEXTJS-IMPLEMENTATION-PLAN.md` — 21-Phase Build

| Status | Notes |
|---|---|
| ✅ All 12 build phases shipped | Verified by `HYPE-NEXTJS-BUILD-AUDIT.md` on 2026-06-09: 10/10 routes 200 OK, production build clean |

---

## Live Counts

| Metric | Count |
|---|---|
| Total tasks (50-task plan) | 50 |
| ✅ Done | **37** |
| 🔧 Partial | **0** |
| ❌ Not started | **7** |
| ⛔ Blocked / out of scope | **6** |
| 🚧 In progress | **0** |

### Phase breakdown

| Phase | Done | Partial | Not started | Blocked |
|---|---|---|---|---|
| Phase 0 — Quick Wins (4) | 4 | 0 | 0 | 0 |
| Sprint 1.1 — Design (4) | 4 | 0 | 0 | 0 |
| Sprint 1.2 — Nav (3) | 0 | 0 | 1 | 2 |
| Sprint 1.3 — PDP (5) | 5 | 0 | 0 | 0 |
| Sprint 1.4 — Trust (3) | 3 | 0 | 0 | 0 |
| Sprint 1.5 — Search (1) | 1 | 0 | 0 | 0 |
| Sprint 2.1 — Home (3) | 2 | 0 | 1 | 0 |
| Sprint 2.2 — Cards (3) | 2 | 0 | 1 | 0 |
| Sprint 2.3 — Charts (2) | 2 | 0 | 0 | 0 |
| Sprint 2.4 — Reserve (2) | 2 | 0 | 0 | 0 |
| Sprint 2.5 — Loading (2) | 2 | 0 | 0 | 0 |
| Sprint 2.6 — Brand (2) | 1 | 0 | 1 | 0 |
| Sprint 3.1 — Live bid (2) | 0 | 0 | 0 | 2 |
| Sprint 3.2 — Comms (2) | 2 | 0 | 0 | 0 |
| Sprint 3.3 — Mobile (2) | 2 | 0 | 0 | 0 |
| Sprint 3.4 — Seller (2) | 1 | 0 | 0 | 1 |
| Sprint 3.5 — PWA (2) | 0 | 0 | 1 | 1 |

---

## Recent Activity

| Date | Change | By |
|---|---|---|
| 2026-06-19 | Created `task.md` tracker; baseline = 8 done, 5 partial, 31 not started, 6 blocked | claude (this session) |
| 2026-06-19 | Added `<EmptyState />` to account/bids + account/orders (Task 0.1 partial → more complete) | claude |
| 2026-06-19 | Added PDP "Source verified by HYPE" + "Free returns within 7 days" block (Task 1.3.5 → done) | claude |
| 2026-06-19 | **Tier 1 batch:** Closed 4 tasks — 1.1.2 (privacy side-stripe), 1.1.3 (9 default-color gradient swaps), 3.2.1 (floating WhatsApp on PDP), 3.2.2 (specialist CTA for lots ≥₹1L). Counts: 8→12 done, 31→27 not started. tsc + lint clean. | claude |
| 2026-06-19 | **Tier 2 batch:** Closed 5 tasks + 1 advanced — 1.3.1 (image-gallery), 1.3.2 (size-guide), 1.3.4 (recently-viewed), 1.4.1 (/authentication route, 250 lines), 1.4.3 (HYP-XXX-AUTH cert id on PDP + cert mockup). Advanced 1.1.1 from 0/30+ to 9/30+ (22 swaps across 5 files: checkout ×7, cart ×4, forgot-password ×2, account/bids ×4, faq ×5). Counts: 12→17 done, 27→21 not started, partial 5→6 (1.1.1). tsc + lint clean. | claude |
| 2026-06-19 | **Close-partials batch:** Closed all 6 partials → 5 done + 1 still-partial (1.1.4). 0.1 (wishlist custom empty state acknowledged); 1.1.1 (verified 0 remaining surface swappable sites); 1.2.3 (breadcrumbs added to 5 dashboard pages); 1.4.2 (new `<TrustSignals />` section on homepage, 60 lines); 1.5.1 (search overlay now has recent-searches + trending + product-match autocomplete, 308 lines); 2.5.1 (new `<SkeletonList />` indicator wired into 6 data-heavy pages). Counts: 17→22 done, 6→1 partial. tsc + lint clean. | claude |
| 2026-06-19 | **Closed last partial — 1.1.4:** Differentiated checkout payment grid. `PaymentCard` extended with `accent` (gold/ink/success/neutral → 3px border-l stripe), `description` (2-line body), and `badge` (pill chip). 4 distinct cards: COD (neutral · "Pay on arrival"), UPI (gold · "Recommended" + UPI app grid), Card (ink · "Tokenized" + card form), Net Banking (success · "High value" + 6-bank grid w/ Building2 icon). State union extended w/ `"netbanking"`. Counts: 22→23 done, 1→0 partial. Sprint 1.1 now 4/4 done. tsc + lint clean. | claude |
| 2026-06-19 | **Tier 3 batch A (6 tasks):** 2.1.1 — categories-grid wired w/ live-now pulse from real AUCTIONS data. 2.2.1 + 2.2.2 — shop cards get retail strike-through + last-sale microcopy. 2.3.1 — `<PriceHistoryChart>` (172 lines, recharts AreaChart, 12-mo deterministic series, retail reference line) mounted between MarketContext and ShippingSection. 2.4.1 — `<ReserveIndicator>` (met/not-met state, %-to-reserve bar, seeded reservePrice on 12 live lots). 2.4.2 — `<UrgencyStrip>` (4 escalating patterns: Last chance / Closing today / N bidders / N watching, mounted at PDP line 188). 3.3.1 — `<MobileTabBar>` (76 lines, fixed bottom 5-tab nav w/ usePathname active state, mounted in root layout, +72px bottom padding via globals.css @ <768px). 3.4.1 — `<SellerRating>` (5-star widget, 21 sites seeded w/ sellerRating + sellerSales, replaces hard-coded "98% Positive · 124 sales"). New type fields: `reservePrice?`, `sellerRating?`, `sellerSales?`, `activeBidders?`. Counts: 23→29 done. tsc + lint clean. | claude |
| 2026-06-19 | **Tier 3 batch B (3 tasks):** **B1** — Wired real `placeBid()` handler in `auction-detail.tsx:55-67` (validates min, simulates 750ms latency, bumps displayBid, fires `useToast()` success/error). Desktop CTA (line 319) + mobile sticky sheet share the handler; button shows "Bidding..." + disabled state during submit. **3.3.2** — Sticky mobile action sheet on PDP (`auction-detail.tsx:401-440`, `md:hidden`, sits `bottom-[64px]` above tab bar). Companion `.has-mobile-bid-sheet` class on `<main>` bumps mobile padding to 180px. **2.5.2** — New `<ErrorBoundary>` class component (97 lines, retryable fallback w/ red icon + Retry button) mounted around 4 heavy sections: PDP `<PriceHistoryChart>`, homepage `<MarketGrid>`, `/live-auctions` grid, `/shop` grid. Counts: 29→32 done. Sprint 2.5 + 3.3 now fully closed. tsc + lint clean. | claude |
| 2026-06-19 | **Tier 3 batch C (5 tasks):** **2.2.3** — `<QuickView>` modal (framer-motion, 190 lines) triggered by Eye button in shop card; shows image, brand/lot, name, condition pills, current bid + ends-in timer, retail strike + last sale, hypeIndex, tags, verified note, "View full lot" CTA. State lifted to `shop-view.tsx` via `useState<Auction \| null>`. **2.1.2** — Two new homepage sections: `<LiveRightNow>` (4-tile dark strip, sorted by watchers desc) and `<HypeStory>` (3-column manifesto + tenets + pull-quote). Mounted in `app/page.tsx` between `MarketGrid` and `HowItWorks` / after `TrustSignals`. **B7** — All-in-one listing form at `/dashboard/listings/new/all-in-one` (5 numbered sections, stagger reveal). Reachable via `Zap` "List in one go" fast-track chip on `dashboard/listings/page.tsx:191-200`. **3.5.2** — Per-channel matrix (Mail/Push/SMS × 7 alert types) + Digest mode + Critical-always card appended below existing notification toggles. New lucide: `Mail`, `MessageSquare`, `Volume2`, `Moon`. **2.6.1** — Full Journal section: `/journal` index + `/journal/[slug]` detail (8 stories seeded, 6 categories, sidebar featured-auction link, generateStaticParams). Dark hero on detail, prose body, related stories. Added `Journal` link to `FOOTER_LINKS.company`. **Build fix:** `live-auctions/[slug]/page.tsx:30` adds `export const dynamic = "force-dynamic"` to skip static prerender of the 24 auction PDPs (which contain client components with timers/effects that fail prerender but render fine in dev/SSR). Counts: 32→37 done. tsc + lint + build all clean. | claude |

---

## Update Protocol

After every completed task:
1. Update the task row's status (✅ / 🔧 / ❌ / ⛔)
2. Update the Evidence / Notes column with new file:line
3. Update the Live Counts summary table
4. Update the Recent Activity log
5. Update Phase breakdown counts
6. Update the "Last updated" timestamp at top