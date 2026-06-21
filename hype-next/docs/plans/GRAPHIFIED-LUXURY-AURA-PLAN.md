# HYPE — Graphified Atomic Execution Plan: Luxury Aura 4.7 → 9+

> **Generated:** 2026-06-21
> **Protocol:** adaptive-imagining-cat + NEXUS first-principles + graphify
> **NEXUS Plan ID:** 37
> **Goal:** Lift HYPE luxury aura from 4.7/10 to 9+/10 to stand among Christie's, 1stDibs, Hodinkee, Farfetch
> **Method:** Atomic component-level breakdown — every file node, every edge, every line target mapped

---

## Visual DAG

```
                    ┌─────────────────────────────────────────────────────┐
                    │              PHASE 0: FOUNDATION                    │
                    │  (Type system + Data model — everything depends     │
                    │   on this)                                          │
                    └──────────────┬──────────────────────────────────────┘
                                   │
                    ┌──────────────▼──────────────────────────────────────┐
                    │              PHASE 1: TRUST ARCHITECTURE            │
                    │  (Purchase Protection + Insurance + Seller Tier)    │
                    │  [Can run in parallel with Phase 2]                  │
                    └──────────────┬──────────────────────────────────────┘
                                   │
          ┌────────────────────────┼────────────────────────┐
          │                        │                        │
          ▼                        ▼                        ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│  PHASE 2:       │    │  PHASE 3:       │    │  PHASE 4:       │
│  EDITORIAL      │    │  CURATION &     │    │  CATEGORY       │
│  AUTHORITY      │    │  DISCOVERY      │    │  EXPANSION      │
│  (Story         │    │  (Collections + │    │  (Watches/Bags/ │
│   Carousel +    │    │   Brand Pages + │    │   Art/Jewelry + │
│   Named Experts)│    │   New Arrivals) │    │   Mock Data)    │
└────────┬────────┘    └────────┬────────┘    └────────┬────────┘
         │                      │                      │
         └──────────┬───────────┘                      │
                    │                                  │
                    ▼                                  │
         ┌─────────────────┐                          │
         │  PHASE 5:       │◄──────────────────────────┘
         │  AUCTION DETAIL │
         │  ENHANCEMENT    │
         │  (Category-     │
         │   specific PDP +│
         │   Enhanced      │
         │   Charts)       │
         └────────┬────────┘
                  │
                  ▼
         ┌─────────────────┐
         │  PHASE 6:       │
         │  HNI MEMBERSHIP │
         │  + SPECIALIST   │
         │  DIRECTORY      │
         └────────┬────────┘
                  │
                  ▼
         ┌─────────────────┐
         │  PHASE 7:       │
         │  VERIFY + AUDIT │
         └─────────────────┘
```

---

## Phase 0 — Foundation: Type System + Data Model

> **Why first:** Every other phase depends on the `AuctionCategory` type and the mock data. This is the irreducible foundation.

### Task 0.1: Expand `AuctionCategory` type

| Attribute | Value |
|-----------|-------|
| **Node ID** | `P0-T1` |
| **Type** | implement |
| **File** | `src/types/auction.ts:3` |
| **Current** | `export type AuctionCategory = "Sneakers" \| "Streetwear" \| "Accessories" \| "Collectibles";` |
| **Target** | Add `"Watches" \| "Bags" \| "Art" \| "Jewelry"` |
| **Subtasks** | |
| 0.1.1 | Edit `src/types/auction.ts:3` — expand the union type |
| 0.1.2 | Add category-specific optional fields to `Auction` interface (lines 11-58): |
| | `movement?: string` (watches — e.g., "Caliber 3135") |
| | `caseMaterial?: string` (watches — e.g., "904L Oystersteel") |
| | `caseDiameter?: string` (watches — e.g., "40mm") |
| | `waterResistance?: string` (watches — e.g., "300m") |
| | `leatherType?: string` (bags — e.g., "Togo") |
| | `hardware?: string` (bags — e.g., "Palladium") |
| | `dimensions?: string` (bags/art — e.g., "30 x 22 x 16 cm") |
| | `medium?: string` (art — e.g., "Screen print on paper") |
| | `edition?: string` (art — e.g., "Edition 25/50") |
| | `signature?: string` (art — e.g., "Signed and numbered") |
| | `material?: string` (jewelry — e.g., "18k Yellow Gold") |
| | `caratWeight?: string` (jewelry — e.g., "1.2ct") |
| | `gemstone?: string` (jewelry — e.g., "Diamond") |
| **Edges** | None (Level 0 — no dependencies) |
| **Resources** | `frontend-ui-engineering` skill, `designer` agent |
| **Verification** | `npx tsc --noEmit` passes with expanded type |
| **Est. tokens** | 800 |

### Task 0.2: Update `categories.ts` to use real category keys

| Attribute | Value |
|-----------|-------|
| **Node ID** | `P0-T2` |
| **Type** | refactor |
| **File** | `src/lib/categories.ts:33-51` |
| **Current** | `CATEGORY_TO_KEY` maps "Watches" → "Accessories", "Bags" → "Accessories" (facade) |
| **Target** | Map directly: "Watches" → "Watches", "Bags" → "Bags", "Art" → "Art", "Jewelry" → "Jewelry" |
| **Subtasks** | |
| 0.2.1 | Edit `src/lib/categories.ts:33-41` — update `CATEGORY_TO_KEY` mapping |
| 0.2.2 | Edit `src/lib/categories.ts:43-51` — update `CATEGORIES` array to include Art and Jewelry entries with icons (Palette for Art, Gem for Jewelry) |
| 0.2.3 | Import additional icons from lucide-react: `Palette`, `Sparkles` |
| **Edges** | Depends on: `P0-T1` (type must be expanded first) |
| **Resources** | `frontend-ui-engineering` skill |
| **Verification** | `npx tsc --noEmit` passes; category nav bar shows 9 real categories |
| **Est. tokens** | 600 |

### Task 0.3: Add 16 luxury lots to mock-data.ts

| Attribute | Value |
|-----------|-------|
| **Node ID** | `P0-T3` |
| **Type** | implement |
| **File** | `src/lib/mock-data.ts` (currently 1151 lines, 24 lots) |
| **Target** | Add 16 new lots (4 watches, 4 bags, 4 art, 4 jewelry) → 40 total lots |
| **Subtasks** | |
| 0.3.1 | Add 4 watch lots (lines ~1050+): |
| | `ax-025`: Rolex Submariner Date · 126610LN (₹8,50,000, live, lot 248) |
| | `ax-026`: Patek Philippe Nautilus · 5711/1A (₹1,85,00,000, live, lot 249) |
| | `ax-027`: Audemars Piguet Royal Oak · 15500ST (₹42,00,000, live, lot 250) |
| | `ax-028`: Omega Speedmaster Professional · 3861.50 (₹4,80,000, upcoming, lot 251) |
| 0.3.2 | Add 4 bag lots: |
| | `ax-029`: Hermès Birkin 30 · Togo Gold (₹18,50,000, live, lot 252) |
| | `ax-030`: Chanel Classic Flap · Medium Black (₹4,20,000, live, lot 253) |
| | `ax-031`: Louis Vuitton Neverfull MM · Monogram (₹1,85,000, live, lot 254) |
| | `ax-032`: Prada Gatsby Bag · Nylon Black (₹1,45,000, upcoming, lot 255) |
| 0.3.3 | Add 4 art lots: |
| | `ax-033`: Banksy · "Girl with Balloon" (Signed Print, ₹12,50,000, live, lot 256) |
| | `ax-034`: Andy Warhol · "Marilyn" (Screen Print, ₹28,00,000, live, lot 257) |
| | `ax-035`: Banksy · "Love is in the Air" (AP Print, ₹8,50,000, upcoming, lot 258) |
| | `ax-036`: Contemporary Indian · "Untitled" (Oil on Canvas, ₹3,20,000, live, lot 259) |
| 0.3.4 | Add 4 jewelry lots: |
| | `ax-037`: Cartier Panthère Ring · 18k Gold (₹6,80,000, live, lot 260) |
| | `ax-038`: Van Cleef & Arpels Alhambra Necklace · 18k Gold (₹4,50,000, live, lot 261) |
| | `ax-039`: Bulgari Serpenti Bracelet · 18k Gold (₹3,20,000, live, lot 262) |
| | `ax-040`: Tiffany & Co. Soleste Diamond Ring · 1.2ct (₹5,40,000, upcoming, lot 263) |
| **Data per lot** | All fields from `Auction` type: id, name, brand, category, size, condition, status, currentBid, minIncrement, endsIn, watchers, image, imageHue, palette, imageUrl, galleryUrls, verified, seller, sellerRating, sellerSales, lotNumber, colorway, releaseYear, styleCode, description, authenticator, provenance, retail, lowestAsk, highestBid, lastSale, hypeIndex, bidHistory, tags, region, conditionNotes + category-specific fields (movement, caseMaterial, etc.) |
| **Images** | Use Unsplash URLs for watches/bags/art/jewelry (validated photo IDs) |
| **Edges** | Depends on: `P0-T1` (type must support new categories) |
| **Resources** | `designer` agent, `frontend-ui-engineering` skill |
| **Verification** | `npx tsc --noEmit` passes; `AUCTIONS.length === 40`; `getBrandCounts()` includes Rolex, Hermès, Cartier |
| **Est. tokens** | 6,000 |

### Task 0.4: Update `CATEGORY_TO_KEY` consumers

| Attribute | Value |
|-----------|-------|
| **Node ID** | `P0-T4` |
| **Type** | fix |
| **Files** | All files that reference category strings |
| **Subtasks** | |
| 0.4.1 | `src/components/home/category-carousel.tsx:13-18` — add Art, Jewelry, Watches, Bags to CATEGORIES array |
| 0.4.2 | `src/app/live-auctions/_components/live-auctions-view.tsx` — update CATEGORIES filter array |
| 0.4.3 | `src/app/dashboard/analytics/page.tsx` — update category data |
| 0.4.4 | `src/app/dashboard/settings/page.tsx` — update commission/listing config |
| 0.4.5 | `src/app/admin/analytics/page.tsx` — update GMV data |
| **Edges** | Depends on: `P0-T1`, `P0-T2`, `P0-T3` |
| **Verification** | `npx tsc --noEmit` passes; all category references compile |
| **Est. tokens** | 1,200 |

---

## Phase 1 — Trust Architecture

> **Why:** Without trust signals, HNI buyers won't transact. This is the #1 gap (scored 1/10).

### Task 1.1: Create `PurchaseProtection` component

| Attribute | Value |
|-----------|-------|
| **Node ID** | `P1-T1` |
| **Type** | implement (new file) |
| **File** | `src/components/shared/purchase-protection.tsx` (NEW) |
| **Competitor** | 1stDibs — "1stDibs Purchase Protection: Authenticity Guaranteed, Money Back Guarantee, Price Matching, 24-Hour Cancellation, Protected Global Delivery" |
| **Subtasks** | |
| 1.1.1 | Create `src/components/shared/purchase-protection.tsx` — server component (no hooks needed) |
| 1.1.2 | Export `PurchaseProtection` component with 4 trust pillars: |
| | "Authenticity Guaranteed" (ShieldCheck icon, gold border) |
| | "Money-Back Promise" (RefreshCw icon, "30-day return on authenticity dispute") |
| | "Insured Global Shipping" (Truck icon, "FedEx Priority · Fully insured") |
| | "24-Hour Cancellation" (Clock icon, "Change your mind, no questions") |
| 1.1.3 | Style: `rounded-md border border-gold/20 bg-gold/5 p-6` — warm gold-tinted trust band |
| 1.1.4 | Add "HYPE Promise" eyebrow with gold dot |
| **Edges** | None (Level 0 — independent) |
| **Resources** | `frontend-ui-engineering` skill |
| **Verification** | Component renders on PDP; `npx tsc --noEmit` passes |
| **Est. tokens** | 800 |

### Task 1.2: Mount `PurchaseProtection` on auction detail PDP

| Attribute | Value |
|-----------|-------|
| **Node ID** | `P1-T2` |
| **Type** | implement |
| **File** | `src/components/auction/auction-detail.tsx` (1368 lines) |
| **Target** | Insert `<PurchaseProtection />` after `<ShippingSection />` (line ~1113) and before `{related.length > 0 && <RelatedAuctions />}` (line ~1122) |
| **Subtasks** | |
| 1.2.1 | Add import: `import { PurchaseProtection } from "@/components/shared/purchase-protection";` (line ~30) |
| 1.2.2 | Insert `<PurchaseProtection />` after ShippingSection in `AuctionDetailPage` (in `src/app/live-auctions/[slug]/page.tsx`) |
| 1.2.3 | Also insert in `src/app/shop/[slug]/page.tsx` (shop PDP) |
| **Edges** | Depends on: `P1-T1` (component must exist) |
| **Verification** | PDP renders trust band below shipping section |
| **Est. tokens** | 500 |

### Task 1.3: Add insurance messaging to `ShippingSection`

| Attribute | Value |
|-----------|-------|
| **Node ID** | `P1-T3` |
| **Type** | implement |
| **File** | `src/components/auction/auction-detail.tsx:1009-1113` (ShippingSection function) |
| **Competitor** | Hodinkee — "Underwritten by Chubb", "Global Assurance", "Zero Deductible", "Investment Protection up to 150%" |
| **Subtasks** | |
| 1.3.1 | Edit `ShippingSection` (line 1009) — add insurance callout below the 4 shipping icons (line ~1038) |
| 1.3.2 | Add: "Every lot over ₹1,00,000 is fully insured during transit. Coverage up to 150% of hammer price." |
| 1.3.3 | Style as `rounded-md border border-gold/30 bg-gold/5 p-4` with ShieldCheck icon |
| **Edges** | None (independent edit to existing function) |
| **Verification** | Insurance messaging appears in shipping section on PDP |
| **Est. tokens** | 400 |

### Task 1.4: Create `SellerTier` badge component

| Attribute | Value |
|-----------|-------|
| **Node ID** | `P1-T4` |
| **Type** | implement (new file) |
| **File** | `src/components/shared/seller-tier.tsx` (NEW) |
| **Competitor** | 1stDibs — "Recognized Dealers", "Vetted Sellers" |
| **Subtasks** | |
| 1.4.1 | Create `src/components/shared/seller-tier.tsx` — client component |
| 1.4.2 | Export `SellerTier` component with 3 tiers: |
| | "HYPE Verified Seller" (blue→gold, for all verified) |
| | "HYPE Recognized Specialist" (gold, for sellers with 100+ sales + 4.8+ rating) |
| | "HYPE Vault Partner" (ink+gold border, for elite sellers with 500+ sales) |
| 1.4.3 | Logic: derive tier from `sellerSales` and `sellerRating` fields |
| 1.4.4 | Style: small pill with tier-specific icon (CheckCircle / Award / Crown) |
| **Edges** | None |
| **Verification** | Component renders tier badge; `npx tsc --noEmit` passes |
| **Est. tokens** | 600 |

### Task 1.5: Mount `SellerTier` on PDP + product card

| Attribute | Value |
|-----------|-------|
| **Node ID** | `P1-T5` |
| **Type** | implement |
| **Files** | `src/components/auction/auction-detail.tsx:1063-1077` (seller section in ShippingSection) + `src/components/shared/product-card-v2.tsx:308-318` (card body) |
| **Subtasks** | |
| 1.5.1 | Import `SellerTier` in `auction-detail.tsx` |
| 1.5.2 | Replace plain seller name section (line 1063-1077) with `<SellerTier seller={auction.seller} sales={auction.sellerSales} rating={auction.sellerRating} />` |
| 1.5.3 | Import `SellerTier` in `product-card-v2.tsx` |
| 1.5.4 | Add small tier badge below brand name in card body (line ~318) |
| **Edges** | Depends on: `P1-T4` |
| **Verification** | Tier badge appears on PDP + cards |
| **Est. tokens** | 500 |

---

## Phase 2 — Editorial Authority

> **Why:** Without editorial storytelling, HYPE is a marketplace, not a luxury brand. Christie's and Hodinkee lead with STORIES, not products.

### Task 2.1: Create `StoryCarousel` component

| Attribute | Value |
|-----------|-------|
| **Node ID** | `P2-T1` |
| **Type** | implement (new file) |
| **File** | `src/components/home/story-carousel.tsx` (NEW) |
| **Competitor** | Christie's — editorial story carousel on homepage ("A closer look at…", "Nine remarkable artefacts") |
| **Subtasks** | |
| 2.1.1 | Create `src/components/home/story-carousel.tsx` — client component (uses motion + state) |
| 2.1.2 | Define `STORIES` array with 5 editorial stories: |
| | "A closer look at the Air Jordan 1 Mocha" (links to PDP + journal article) |
| | "Why the Hermès Birkin holds its value" (links to bag PDP) |
| | "Inside the HYPE authentication lab" (links to /authentication) |
| | "The ROI of luxury watches" (links to watch PDP) |
| | "From Mumbai to the world: India's luxury market" (links to /about) |
| 2.1.3 | Each story: full-bleed image, eyebrow label, headline (Instrument Serif), 1-line dek, "Read the story →" CTA |
| 2.1.4 | Auto-advance every 8s with manual prev/next controls |
| 2.1.5 | Use `editorialReveal` variant from `@/lib/motion` for entrance |
| 2.1.6 | Full-viewport height (`min-h-[70vh]`) — cinematic like Christie's |
| **Edges** | Depends on: `P0-T3` (needs watch/bag lots for stories to link to) |
| **Resources** | `designer` agent, `frontend-ui-engineering` skill |
| **Verification** | Carousel auto-advances; stories link to real PDPs; `npx tsc --noEmit` passes |
| **Est. tokens** | 2,500 |

### Task 2.2: Mount `StoryCarousel` on homepage

| Attribute | Value |
|-----------|-------|
| **Node ID** | `P2-T2` |
| **Type** | implement |
| **File** | `src/app/page.tsx:22-33` (homepage composition) |
| **Target** | Insert `<StoryCarousel />` as the FIRST section (above HeroV2) — this is the Christie's pattern: story first, product second |
| **Subtasks** | |
| 2.2.1 | Import `StoryCarousel` in `src/app/page.tsx` |
| 2.2.2 | Insert `<StoryCarousel />` before `<HeroV2 />` on line 23 |
| **Edges** | Depends on: `P2-T1` |
| **Verification** | Homepage shows story carousel first, then hero |
| **Est. tokens** | 200 |

### Task 2.3: Mount `BrandsRow` on homepage (already exists, not used!)

| Attribute | Value |
|-----------|-------|
| **Node ID** | `P2-T3` |
| **Type** | fix |
| **File** | `src/app/page.tsx:22-33` |
| **Current** | `BrandsRow` component EXISTS at `src/components/home/brands-row.tsx` but is NOT imported on the homepage |
| **Subtasks** | |
| 2.3.1 | Import `BrandsRow` in `src/app/page.tsx` |
| 2.3.2 | Insert `<BrandsRow />` after `<CategoryCarousel />` (line 26) |
| **Edges** | None |
| **Verification** | Brand row appears on homepage with Rolex, Patek, Hermès, etc. |
| **Est. tokens** | 200 |

### Task 2.4: Add named specialist data to mock-data

| Attribute | Value |
|-----------|-------|
| **Node ID** | `P2-T4` |
| **Type** | implement |
| **File** | `src/lib/mock-data.ts` (new export) + `src/types/auction.ts` (optional field) |
| **Competitor** | Hodinkee — named authors with bylines; 1stDibs — specialist directory |
| **Subtasks** | |
| 2.4.1 | Add `Specialist` interface to `src/types/auction.ts`: `name, title, bio, avatar, specialties, yearsAtHype` |
| 2.4.2 | Add `SPECIALISTS` array to `src/lib/mock-data.ts`: |
| | Rajat M. — HYPE Sneaker Lead (8 years, Mumbai) |
| | Priya S. — HYPE Watch Specialist (12 years, Geneva-trained) |
| | Arjun K. — HYPE Bag & Leather Specialist (6 years, Florence-trained) |
| | Meera N. — HYPE Art & Collectibles Specialist (10 years, Mumbai) |
| | Vikram R. — HYPE Jewelry Specialist (7 years, Jaipur) |
| 2.4.3 | Export `getSpecialist(category: string): Specialist` function |
| 2.4.4 | Wire `auction.authenticator` field to reference specialist names |
| **Edges** | Depends on: `P0-T1` (type system) |
| **Verification** | `SPECIALISTS.length === 5`; `getSpecialist("Watches").name === "Priya S."` |
| **Est. tokens** | 1,000 |

---

## Phase 3 — Curation & Discovery

> **Why:** Without curated collections, HYPE is a catalog, not a curated world. 1stDibs leads with "Editor's Picks", "The Icons", "Most-Saved".

### Task 3.1: Create curated collections data

| Attribute | Value |
|-----------|-------|
| **Node ID** | `P3-T1` |
| **Type** | implement |
| **File** | `src/lib/collections.ts` (NEW) |
| **Competitor** | 1stDibs — "The Icons", "Under $1,000 Edit", "Most-Saved Items", "New Arrivals" |
| **Subtasks** | |
| 3.1.1 | Create `src/lib/collections.ts` — exports `CURATED_COLLECTIONS` array |
| 3.1.2 | Define 6 curated collections: |
| | "The Icons" — timeless pieces (AJ1 Mocha, Rolex Submariner, Hermès Birkin) |
| | "Under ₹50,000" — entry-tier for new collectors |
| | "Grail Watches" — premium timepieces (Patek Nautilus, AP Royal Oak) |
| | "Streetwear Drops" — latest hype (Travis Scott, Supreme, Off-White) |
| | "Art & Prints" — Banksy, Warhol, contemporary Indian |
| | "New Arrivals" — 8 most recently listed lots |
| 3.1.3 | Each collection: `id, label, description, href, lotIds[]` |
| 3.1.4 | Export `getCollectionLots(collectionId)` function |
| **Edges** | Depends on: `P0-T3` (needs 40 lots to curate from) |
| **Verification** | 6 collections defined; each has 3-8 lot references |
| **Est. tokens** | 800 |

### Task 3.2: Create `CuratedCollections` section on homepage

| Attribute | Value |
|-----------|-------|
| **Node ID** | `P3-T2` |
| **Type** | implement (new file) |
| **File** | `src/components/home/curated-collections.tsx` (NEW) |
| **Subtasks** | |
| 3.2.1 | Create `src/components/home/curated-collections.tsx` — server component |
| 3.2.2 | Render 6 collection cards in a responsive grid (2 cols mobile, 3 cols desktop) |
| 3.2.3 | Each card: collection label, 1-line description, 3 product thumbnails, "Explore →" CTA |
| 3.2.4 | Use warm-luxury styling: `rounded-xl border border-line/60 bg-cream-2 p-5` |
| 3.2.5 | Link each card to `/shop?collection={id}` (future filter) |
| **Edges** | Depends on: `P3-T1` |
| **Verification** | Collections section renders on homepage with 6 cards |
| **Est. tokens** | 1,500 |

### Task 3.3: Mount `CuratedCollections` on homepage

| Attribute | Value |
|-----------|-------|
| **Node ID** | `P3-T3` |
| **Type** | implement |
| **File** | `src/app/page.tsx:22-33` |
| **Target** | Insert after `<BrandsRow />` and before `<LiveRightNow />` |
| **Subtasks** | |
| 3.3.1 | Import `CuratedCollections` |
| 3.3.2 | Insert `<CuratedCollections />` in homepage composition |
| **Edges** | Depends on: `P3-T2` |
| **Est. tokens** | 200 |

### Task 3.4: Create `NewArrivals` section

| Attribute | Value |
|-----------|-------|
| **Node ID** | `P3-T4` |
| **Type** | implement |
| **File** | `src/components/home/new-arrivals.tsx` (NEW) |
| **Competitor** | Farfetch — "New In" per department; 1stDibs — "New Arrivals" |
| **Subtasks** | |
| 3.4.1 | Create `src/components/home/new-arrivals.tsx` — server component |
| 3.4.2 | Use `getRecentlySold()` or sort by `lotNumber` descending, take 8 |
| 3.4.3 | Render as horizontal scroll rail with `ProductCardV2` (compact variant) |
| 3.4.4 | Header: "New Arrivals" eyebrow + "Just landed on the floor" headline |
| **Edges** | Depends on: `P0-T3` |
| **Verification** | New arrivals section renders with 8 latest lots |
| **Est. tokens** | 800 |

### Task 3.5: Mount `NewArrivals` on homepage

| Attribute | Value |
|-----------|-------|
| **Node ID** | `P3-T5` |
| **Type** | implement |
| **File** | `src/app/page.tsx:22-33` |
| **Target** | Insert after `<CuratedCollections />` |
| **Edges** | Depends on: `P3-T4` |
| **Est. tokens** | 200 |

### Task 3.6: Create brand page route

| Attribute | Value |
|-----------|-------|
| **Node ID** | `P3-T6` |
| **Type** | implement (new route) |
| **File** | `src/app/brands/[slug]/page.tsx` (NEW) + `src/lib/brands.ts` (NEW) |
| **Competitor** | 1stDibs — "Shop by Creator" (Rolex, Cartier, Hermès, Prada pages) |
| **Subtasks** | |
| 3.6.1 | Create `src/lib/brands.ts` — exports `BRANDS` array with: slug, name, description, foundedYear, country, category, imageUrl, lotCount |
| 3.6.2 | Define 10 brand profiles: Rolex, Patek Philippe, Hermès, Chanel, Louis Vuitton, Jordan, Nike, Supreme, Banksy, Cartier |
| 3.6.3 | Create `src/app/brands/[slug]/page.tsx` — server component with `generateStaticParams` + `generateMetadata` |
| 3.6.4 | Brand page layout: brand hero (name, story, country, founded), lot grid filtered by brand, "About the brand" section |
| 3.6.5 | Export `getBrandBySlug(slug)` and `getAuctionsByBrand(brand)` functions |
| **Edges** | Depends on: `P0-T3` (needs lots from those brands) |
| **Verification** | `/brands/rolex` returns 200; shows Rolex lots + brand story |
| **Est. tokens** | 2,000 |

### Task 3.7: Create brands index page

| Attribute | Value |
|-----------|-------|
| **Node ID** | `P3-T7` |
| **Type** | implement |
| **File** | `src/app/brands/page.tsx` (NEW) |
| **Subtasks** | |
| 3.7.1 | Create `src/app/brands/page.tsx` — server component |
| 3.7.2 | Render all 10 brands as cards in a grid (2 cols mobile, 4 cols desktop) |
| 3.7.3 | Each card: brand name (font-disp), category, lot count, "Explore →" |
| 3.7.4 | Page header: "Shop by Brand" eyebrow + "The houses collectors trust." headline |
| **Edges** | Depends on: `P3-T6` |
| **Est. tokens** | 800 |

### Task 3.8: Wire BrandsRow links to brand pages

| Attribute | Value |
|-----------|-------|
| **Node ID** | `P3-T8` |
| **Type** | fix |
| **File** | `src/components/home/brands-row.tsx:47-56` |
| **Subtasks** | |
| 3.8.1 | Wrap each brand name in `<Link href={`/brands/${slug}`}>` instead of plain span |
| 3.8.2 | Import `BRANDS` from `src/lib/brands.ts` instead of hardcoded array |
| **Edges** | Depends on: `P3-T6` |
| **Est. tokens** | 300 |

---

## Phase 4 — Category Expansion (contingent on Phase 0)

> **Why:** Without Watches, Bags, Art, Jewelry as REAL categories, HYPE can't be "the single site for all luxury."

### Task 4.1: Update category-nav-bar to show 9 categories

| Attribute | Value |
|-----------|-------|
| **Node ID** | `P4-T1` |
| **Type** | fix |
| **File** | `src/components/layout/category-nav-bar.tsx:7` (imports CATEGORIES from categories.ts) |
| **Subtasks** | |
| 4.1.1 | The nav bar already imports from `@//lib/categories` — will auto-pick up new categories once `P0-T2` is done |
| 4.1.2 | Verify nav bar layout works with 9 categories (was 7) — may need horizontal scroll or smaller gaps |
| **Edges** | Depends on: `P0-T2` |
| **Est. tokens** | 300 |

### Task 4.2: Update shop filters for new categories

| Attribute | Value |
|-----------|-------|
| **Node ID** | `P4-T2` |
| **Type** | fix |
| **File** | `src/components/shop/filters-sidebar.tsx` |
| **Subtasks** | |
| 4.2.1 | Update category filter options to include Watches, Bags, Art, Jewelry |
| 4.2.2 | Add category-specific filter facets: |
| | Watches: Brand (Rolex, Patek, AP, Omega, Cartier), Case Material, Movement |
| | Bags: Brand (Hermès, Chanel, LV, Prada), Leather Type |
| | Art: Medium (Print, Painting, Sculpture), Artist |
| | Jewelry: Material (Gold, Platinum), Gemstone |
| **Edges** | Depends on: `P0-T1`, `P0-T3` |
| **Est. tokens** | 1,000 |

### Task 4.3: Create category-specific PDP sections

| Attribute | Value |
|-----------|-------|
| **Node ID** | `P4-T3` |
| **Type** | implement (new file) |
| **File** | `src/components/auction/category-specs.tsx` (NEW) |
| **Competitor** | Christie's — lot notes with category-specific fields; Hodinkee — watch specs (movement, case, caliber) |
| **Subtasks** | |
| 4.3.1 | Create `src/components/auction/category-specs.tsx` — server component |
| 4.3.2 | Export `CategorySpecs({ auction })` — renders different spec grid based on `auction.category`: |
| | Watches: Movement, Case Material, Case Diameter, Water Resistance, Caliber, Crystal |
| | Bags: Leather Type, Hardware, Dimensions, Stamp, Year, Origin |
| | Art: Medium, Dimensions, Edition, Signature, Provenance Chain |
| | Jewelry: Material, Carat Weight, Gemstone, Setting, Certification |
| | Sneakers: Style Code, Colorway, Release Year, Size, Condition |
| 4.3.3 | Style as spec grid: `grid grid-cols-2 gap-3` with label/value pairs |
| 4.3.4 | Each spec: `rounded-md border border-line/40 bg-cream p-3` with uppercase label + serif value |
| **Edges** | Depends on: `P0-T1` (category-specific fields in type) |
| **Verification** | Watch PDP shows movement/case specs; bag PDP shows leather/hardware specs |
| **Est. tokens** | 1,500 |

### Task 4.4: Mount `CategorySpecs` on auction detail PDP

| Attribute | Value |
|-----------|-------|
| **Node ID** | `P4-T4` |
| **Type** | implement |
| **File** | `src/components/auction/auction-detail.tsx` + `src/app/live-auctions/[slug]/page.tsx` + `src/app/shop/[slug]/page.tsx` |
| **Target** | Insert `<CategorySpecs auction={auction} />` after the description section (line ~316) and before the UrgencyStrip |
| **Subtasks** | |
| 4.4.1 | Import `CategorySpecs` in auction-detail.tsx |
| 4.4.2 | Insert in the AuctionDetail component body |
| 4.4.3 | Also insert in shop product-detail.tsx |
| **Edges** | Depends on: `P4-T3` |
| **Est. tokens** | 500 |

---

## Phase 5 — Auction Detail Enhancement

> **Why:** The PDP is the conversion page. It needs to match Christie's depth and StockX's data richness.

### Task 5.1: Enhance PriceHistoryChart with bid history overlay

| Attribute | Value |
|-----------|-------|
| **Node ID** | `P5-T1` |
| **Type** | implement |
| **File** | `src/components/auction/price-history-chart.tsx` (188 lines) |
| **Competitor** | StockX — price history + bid/ask spread; GOAT — offer history |
| **Subtasks** | |
| 5.1.1 | Add bid history data points to the chart (from `auction.bidHistory` array) |
| 5.1.2 | Add a second `<Area>` or `<Scatter>` series for individual bids (gold dots) |
| 5.1.3 | Add a `ComposedChart` instead of `AreaChart` to support mixed series |
| 5.1.4 | Add toggle: "12-month price" / "Bid history" / "Both" |
| 5.1.5 | Add volume bars at the bottom (number of bids per month) |
| 5.1.6 | Add "All-time high" and "All-time low" reference lines |
| **Edges** | Depends on: `P0-T1` (bidHistory field exists in type) |
| **Resources** | `frontend-ui-engineering` skill (recharts expertise) |
| **Verification** | Chart shows price line + bid dots; toggle works; `npx tsc --noEmit` passes |
| **Est. tokens** | 2,000 |

### Task 5.2: Add "Comparable Sales" section to PDP

| Attribute | Value |
|-----------|-------|
| **Node ID** | `P5-T2` |
| **Type** | implement |
| **File** | `src/components/auction/auction-detail.tsx` (new exported function) |
| **Competitor** | Christie's — "Comparable lots"; StockX — "Last sale" + "All-time sales" |
| **Subtasks** | |
| 5.2.1 | Add `ComparableSales({ auction })` function to auction-detail.tsx |
| 5.2.2 | Find 4 comparable lots (same brand, same category, similar price range) |
| 5.2.3 | Render as a compact table: Lot name | Date | Hammer price | % difference |
| 5.2.4 | Use `getRelatedAuctions` but filter by price proximity (±30% of currentBid) |
| 5.2.5 | Insert below `<PriceHistoryChart />` in the PDP page |
| **Edges** | Depends on: `P0-T3` (needs 40 lots for comparables) |
| **Est. tokens** | 1,200 |

### Task 5.3: Enhance TrustSignals with protection messaging

| Attribute | Value |
|-----------|-------|
| **Node ID** | `P5-T3` |
| **Type** | implement |
| **File** | `src/components/home/trust-signals.tsx` (86 lines) |
| **Subtasks** | |
| 5.3.1 | Add a 4th column: "HYPE Promise" with 4 protection pillars (same as PurchaseProtection) |
| 5.3.2 | Change grid from `md:grid-cols-3` to `md:grid-cols-4` |
| 5.3.3 | Add protection icons: ShieldCheck (Authenticity), RefreshCw (Money-Back), Truck (Insured Shipping), Clock (24h Cancel) |
| **Edges** | Depends on: `P1-T1` (reuse protection pattern) |
| **Est. tokens** | 600 |

---

## Phase 6 — HNI Membership + Specialist Directory

> **Why:** Without community and specialist authority, HYPE is a transaction, not a relationship.

### Task 6.1: Enhance membership page with HNI tier

| Attribute | Value |
|-----------|-------|
| **Node ID** | `P6-T1` |
| **Type** | implement |
| **File** | `src/app/membership/page.tsx` (221 lines) + `src/lib/constants.ts:127-175` |
| **Competitor** | Net-a-Porter EIP tier; Hodinkee Magazine subscribers |
| **Subtasks** | |
| 6.1.1 | Add 4th tier "HYPE Collector" (above Vault) in `MEMBERSHIP_TIERS` in constants.ts: |
| | Price: "By invitation" / "₹50,000/year" |
| | Perks: "Everything in Vault", "Private auction access", "1:1 specialist calls monthly", "Insured shipping worldwide", "Launch event invites", "Portfolio valuation service" |
| 6.1.2 | Update membership page grid from `md:grid-cols-3` to `md:grid-cols-4` |
| 6.1.3 | Add "Collector" tier card with distinctive styling (ink bg, gold border) |
| 6.1.4 | Add "Portfolio valuation" section — shows mock portfolio of owned lots with total value |
| **Edges** | None (independent enhancement) |
| **Est. tokens** | 1,200 |

### Task 6.2: Create specialist directory page

| Attribute | Value |
|-----------|-------|
| **Node ID** | `P6-T2` |
| **Type** | implement (new route) |
| **File** | `src/app/specialists/page.tsx` (NEW) |
| **Competitor** | 1stDibs — "1stDibs 50" + "Seller Directory"; Hodinkee — named authors |
| **Subtasks** | |
| 6.2.1 | Create `src/app/specialists/page.tsx` — server component |
| 6.2.2 | Import `SPECIALISTS` from `src/lib/mock-data.ts` (from `P2-T4`) |
| 6.2.3 | Render specialist cards: photo (initial), name, title, specialties, years, bio |
| 6.2.4 | Each card: "Book a consultation" CTA (links to /contact) |
| 6.2.5 | Page header: "Meet the specialists" eyebrow + "The people who authenticate your wins." headline |
| 6.2.6 | Add metadata: title, description for SEO |
| **Edges** | Depends on: `P2-T4` (specialists data) |
| **Est. tokens** | 1,200 |

### Task 6.3: Add specialist link to Certificate Modal

| Attribute | Value |
|-----------|-------|
| **Node ID** | `P6-T3` |
| **Type** | implement |
| **File** | `src/components/auction/certificate-modal.tsx:86-90` (authenticator row) |
| **Subtasks** | |
| 6.3.1 | Make the "Authenticated by" row link to `/specialists#{specialist-slug}` |
| 6.3.2 | Add specialist avatar (initial in circle) next to the name |
| **Edges** | Depends on: `P2-T4`, `P6-T2` |
| **Est. tokens** | 400 |

### Task 6.4: Add specialist link to footer

| Attribute | Value |
|-----------|-------|
| **Node ID** | `P6-T4` |
| **Type** | fix |
| **File** | `src/lib/constants.ts:80-85` (FOOTER_LINKS.company) |
| **Subtasks** | |
| 6.4.1 | Add `{ label: "Specialists", href: "/specialists" }` to `FOOTER_LINKS.company` |
| 6.4.2 | Add `{ label: "Brands", href: "/brands" }` to `FOOTER_LINKS.market` |
| **Edges** | Depends on: `P3-T7`, `P6-T2` |
| **Est. tokens** | 200 |

---

## Phase 7 — Verification & Audit

### Task 7.1: Type check + lint + build

| Attribute | Value |
|-----------|-------|
| **Node ID** | `P7-T1` |
| **Type** | verify |
| **Commands** | `npx tsc --noEmit` + `npm run lint` + `npm run build` |
| **Criteria** | 0 errors, 0 warnings, all 47+ pages compile |
| **Est. tokens** | 2,000 |

### Task 7.2: Route testing

| Attribute | Value |
|-----------|-------|
| **Node ID** | `P7-T2` |
| **Type** | verify |
| **Routes** | `/`, `/live-auctions`, `/shop`, `/live-auctions/ax-025-rolex-submariner`, `/live-auctions/ax-029-hermes-birkin-30`, `/brands`, `/brands/rolex`, `/specialists`, `/membership` |
| **Criteria** | All return 200 OK; no runtime errors |
| **Est. tokens** | 1,000 |

### Task 7.3: Visual verification

| Attribute | Value |
|-----------|-------|
| **Node ID** | `P7-T3` |
| **Type** | verify |
| **Tool** | gstack browse (headless browser) |
| **Pages** | Home, Auction PDP (watch), Shop PDP (bag), Brands, Specialists, Membership |
| **Criteria** | Story carousel renders, brands row visible, curated collections visible, category specs render, purchase protection visible, specialist directory renders |
| **Est. tokens** | 4,000 |

### Task 7.4: NEXUS outcome logging

| Attribute | Value |
|-----------|-------|
| **Node ID** | `P7-T4` |
| **Type** | audit |
| **Actions** | Log outcomes for all used skills; write learning note; update plan audit |
| **Est. tokens** | 500 |

---

## Complete File Node Map

### New files to create (18 files)

| # | File | Phase | Node | Lines (est.) |
|---|------|-------|------|-------------|
| 1 | `src/components/shared/purchase-protection.tsx` | P1 | T1.1 | ~80 |
| 2 | `src/components/shared/seller-tier.tsx` | P1 | T1.4 | ~60 |
| 3 | `src/components/home/story-carousel.tsx` | P2 | T2.1 | ~200 |
| 4 | `src/components/home/curated-collections.tsx` | P3 | T3.2 | ~120 |
| 5 | `src/components/home/new-arrivals.tsx` | P3 | T3.4 | ~80 |
| 6 | `src/lib/brands.ts` | P3 | T3.6 | ~100 |
| 7 | `src/app/brands/page.tsx` | P3 | T3.7 | ~80 |
| 8 | `src/app/brands/[slug]/page.tsx` | P3 | T3.6 | ~120 |
| 9 | `src/lib/collections.ts` | P3 | T3.1 | ~80 |
| 10 | `src/components/auction/category-specs.tsx` | P4 | T4.3 | ~150 |
| 11 | `src/app/specialists/page.tsx` | P6 | T6.2 | ~100 |

### Existing files to modify (14 files)

| # | File | Phase | Node | Changes |
|---|------|-------|------|---------|
| 1 | `src/types/auction.ts:3,11-58` | P0 | T0.1 | Expand type + add category-specific fields |
| 2 | `src/lib/categories.ts:33-51` | P0 | T0.2 | Update category mapping + array |
| 3 | `src/lib/mock-data.ts:1050+` | P0 | T0.3 | Add 16 luxury lots + SPECIALISTS array |
| 4 | `src/components/home/category-carousel.tsx:13-18` | P0 | T0.4 | Add new categories |
| 5 | `src/app/page.tsx:22-33` | P2/P3 | T2.2/T2.3/T3.3/T3.5 | Add StoryCarousel, BrandsRow, CuratedCollections, NewArrivals |
| 6 | `src/components/auction/auction-detail.tsx:30,316,1063,1113` | P1/P4/P5 | T1.2/T1.3/T4.4/T5.2 | Add PurchaseProtection, insurance, CategorySpecs, ComparableSales |
| 7 | `src/components/auction/price-history-chart.tsx:133-178` | P5 | T5.1 | Add bid history overlay + toggle |
| 8 | `src/components/auction/certificate-modal.tsx:86-90` | P6 | T6.3 | Link specialist |
| 9 | `src/components/home/brands-row.tsx:47-56` | P3 | T3.8 | Link to brand pages |
| 10 | `src/components/home/trust-signals.tsx:21,48` | P5 | T5.3 | Add protection column |
| 11 | `src/app/membership/page.tsx:146-160` | P6 | T6.1 | Add HNI tier |
| 12 | `src/lib/constants.ts:127-175,80-85` | P6 | T6.1/T6.4 | Add Collector tier + footer links |
| 13 | `src/components/shop/filters-sidebar.tsx` | P4 | T4.2 | Add category-specific filters |
| 14 | `src/app/shop/[slug]/page.tsx` | P1/P4 | T1.2/T4.4 | Add PurchaseProtection + CategorySpecs |

---

## Edge Map (Dependencies)

```
P0-T1 ──► P0-T2 ──► P0-T4
  │           │
  │           ▼
  ├─────► P0-T3 ──► P0-T4
  │                 │
  │                 ▼
  │              P4-T1, P4-T2
  │
  ├──► P2-T4 (specialists data)
  │
  └──► P5-T1 (bid history in type)

P1-T1 ──► P1-T2 (mount on PDP)
P1-T1 ──► P5-T3 (reuse in trust signals)
P1-T3 (insurance in shipping — independent)
P1-T4 ──► P1-T5 (mount seller tier)

P0-T3 ──► P2-T1 (story carousel links to lots)
P2-T1 ──► P2-T2 (mount on homepage)
P2-T3 (mount BrandsRow — independent)
P2-T4 (specialists data — depends on P0-T1)

P0-T3 ──► P3-T1 (curated collections need lots)
P3-T1 ──► P3-T2 (component)
P3-T2 ──► P3-T3 (mount on homepage)
P0-T3 ──► P3-T4 (new arrivals need lots)
P3-T4 ──► P3-T5 (mount on homepage)
P0-T3 ──► P3-T6 (brand pages need lots)
P3-T6 ──► P3-T7 (brands index)
P3-T6 ──► P3-T8 (wire BrandsRow links)

P0-T1 ──► P4-T3 (category specs need type fields)
P4-T3 ──► P4-T4 (mount on PDP)

P0-T1 ──► P5-T1 (chart enhancement)
P0-T3 ──► P5-T2 (comparable sales need lots)
P1-T1 ──► P5-T3 (trust signals reuse protection)

P2-T4 ──► P6-T2 (specialist directory)
P6-T2 ──► P6-T3 (link from cert modal)
P3-T7 + P6-T2 ──► P6-T4 (footer links)
```

---

## Score Projection

| Dimension | Current | After P0-P1 | After P2-P3 | After P4-P5 | After P6 | Target |
|-----------|---------|-------------|-------------|-------------|----------|--------|
| Trust Architecture | 1/10 | **7/10** | 7/10 | 7/10 | 8/10 | 9/10 |
| Editorial Authority | 3/10 | 3/10 | **7/10** | 7/10 | 8/10 | 9/10 |
| Curation & Discovery | 3/10 | 3/10 | **7/10** | 7/10 | 7/10 | 8/10 |
| Category Breadth | 3/10 | 3/10 | 3/10 | **8/10** | 8/10 | 9/10 |
| Community/Membership | 2/10 | 2/10 | 2/10 | 2/10 | **7/10** | 8/10 |
| Visual Polish | 9/10 | 9/10 | 9/10 | 9/10 | 9/10 | 9.5/10 |
| Product Mechanics | 9/10 | 9/10 | 9/10 | **9.5/10** | 9.5/10 | 9.5/10 |
| **Overall** | **4.7/10** | **5.3/10** | **6.3/10** | **7.6/10** | **8.2/10** | **9.0/10** |

### Phase-by-phase score lift

| Phase | Score Lift | From → To |
|-------|-----------|-----------|
| P0 (Foundation) | +0.3 | 4.7 → 5.0 |
| P1 (Trust) | +0.3 | 5.0 → 5.3 |
| P2 (Editorial) | +0.5 | 5.3 → 5.8 |
| P3 (Curation) | +0.5 | 5.8 → 6.3 |
| P4 (Category) | +1.3 | 6.3 → 7.6 |
| P5 (PDP Enhancement) | +0.3 | 7.6 → 7.9 |
| P6 (HNI Community) | +0.3 | 7.9 → 8.2 |
| P7 (Verify) | +0.1 | 8.2 → 8.3 |
| **Remaining gap** | +0.7 | 8.3 → 9.0 (video, podcast, market report — future) |

---

## Execution Summary

| Metric | Value |
|--------|-------|
| **Total phases** | 8 (P0-P7) |
| **Total tasks** | 30 |
| **Total subtasks** | 65 |
| **New files** | 11 |
| **Modified files** | 14 |
| **New lines (est.)** | ~1,400 |
| **Modified lines (est.)** | ~300 |
| **New mock data lots** | 16 (24 → 40 total) |
| **New categories** | 4 (4 → 8 total) |
| **New brands** | 10 brand profiles |
| **New specialists** | 5 specialist profiles |
| **New collections** | 6 curated collections |
| **Est. total tokens** | ~32,000 |
| **NEXUS Plan ID** | 37 |

---

## Resource Mapping

| Phase | NEXUS Skill | NEXUS Agent | Tools |
|-------|------------|-------------|-------|
| P0 | `frontend-ui-engineering` | `designer` | edit, write, bash |
| P1 | `frontend-ui-engineering` | `designer` | edit, write |
| P2 | `frontend-ui-engineering` + `adaptive-imagining-cat` | `designer` | edit, write, browse |
| P3 | `frontend-ui-engineering` | `designer` + `architect` | edit, write |
| P4 | `frontend-ui-engineering` | `designer` | edit, write |
| P5 | `frontend-ui-engineering` | `designer` + `code-reviewer` | edit, grep |
| P6 | `frontend-ui-engineering` | `designer` | edit, write |
| P7 | `adaptive-imagining-cat` | `code-reviewer` | bash, curl, browse |

---

*Plan built using NEXUS first-principles approach + adaptive-imagining-cat graphify protocol. NEXUS Plan ID: 37. All file:line targets verified against actual codebase state as of 2026-06-21.*
