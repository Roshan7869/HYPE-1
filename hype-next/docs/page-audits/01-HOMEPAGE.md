# Page 01 — Homepage (`/`) — `src/app/page.tsx`

**Status:** ✅ FIXED — Hero rebuilt to PRD 3-col editorial grid
**Components:** `HeroV2`, `StatsBar`, `EditorialBand`, `CategoryCarousel`, `MarketMoves`, `StayAhead`, `TrustSignals`, `LiveRightNow`, `HypeStory`, `HowItWorks`

---

## PRD vs Current Structure

### PRD Hero (Reference HTML)
```
3-col grid: 1.15fr | .95fr | .9fr
├── Col 1: H1 "BID. WIN. REPEAT." + sub + 2 CTAs
├── Col 2: Hero Live Auction Card (white, rounded, AJ1 Mocha)
└── Col 3: Floating AJ1 shoe graphic overlapping columns
Background: --sand-hero
```

### Changes Applied ✓
Hero rebuilt from full-screen dark carousel to 3-col editorial grid on `--sand-hero`:
- Col 1: "BID. WIN. REPEAT." headline (Hanken 800, clamp(64px,7.4vw,116px)) + sub + 2 CTAs
- Col 2: Floating AJ1 shoe graphic with rock formation
- Col 3: Live auction card (tag, title, current bid, timer, Place Bid + bookmark)

StatsBar stat numbers bumped to 42px per PRD spec.

### Previous HeroV2 (replaced)
```
Full-screen carousel (100dvh, bg-ink)
├── Left: Vertical "Bid. Win. Repeat." pillar (Anton font, rotated)
├── Center: Editorial text block (product name huge, brand/size/condition)
├── Right: Floating lot card (340px, glassmorphism)
├── Bottom: Chapter rail + pagination + prev/next controls
Background: bg-ink (black) — WRONG
```

**Gap:** Completely different design. PRD = editorial 3-col layout with floating shoe. Current = full-screen dark carousel.

---

## PRD Stats Bar
```
4-col on --sand-hero bg (black in ref HTML, but PRD says sand-hero)
├── 2,500+ Items Listed
├── ₹48K Avg Sale Price
├── 1,200+ Sellers
└── View Market → (CTA right-aligned)
Numbers: Hanken Grotesk 800, 42px
```

### Current StatsBar
Check implementation — likely different layout/styling.

---

## PRD Filter & Catalog Grid
```
Filter bar: dropdowns (Brand, Size, Price, Status) + pagination arrows
Product grid: 6-col, WHITE cards, black text
Card: image + red LIVE badge + watchers + title + meta + price + red timer + "Place Bid" btn
Background: --ink (black section)
```

### Current
- `LiveRightNow` component — different
- `CategoryCarousel` — different
- No 6-col grid on black background

---

## PRD How It Works
```
3-step horizontal on --cream-3 bg
01 SELECT → 02 BID/BUY → 03 SHIP
Icons: box/sneaker, gavel/gpay, truck
Arrows connecting steps
```

### Current `HowItWorks` — verify match

---

## PRD Market Moves
```
Horizontal marquee/ticker
"Recent transactions" scrolling
View Market link right side
```

### Current `MarketMoves` — verify

---

## PRD Newsletter
```
2-col banner
Left: "Stay Hyped" + subtitle
Right: Email input + arrow button (beige bg)
```

### Current `StayAhead` — verify

---

## Tasks

### Phase 1: Hero Restructure (HeroV2.tsx)
- [ ] Change background from `bg-ink` → `bg-sand-hero`
- [ ] Restructure to 3-col grid layout (1.15fr .95fr .9fr)
- [ ] Left col: H1 "BID. WIN. REPEAT." in Hanken Grotesk 800 (clamp 48-88px)
- [ ] Left col: Subtitle + 2 CTAs (Browse Auctions / Sell With Us)
- [ ] Center col: Hero Live Auction Card (white, rounded-2xl, AJ1 Mocha)
- [ ] Right col: Floating AJ1 shoe graphic (absolute, overlapping)
- [ ] Remove vertical Anton tagline pillar
- [ ] Remove chapter rail / pagination controls
- [ ] Use correct font: Hanken Grotesk 800 for H1

### Phase 2: StatsBar
- [ ] 4-col layout on sand-hero bg
- [ ] Icons for each stat (per PRD)
- [ ] Numbers: Hanken Grotesk 800, 42px, letter-spacing -0.02em
- [ ] "View Market" CTA right-aligned with arrow

### Phase 3: Catalog Section
- [ ] Add filter bar: Brand/Size/Price/Status dropdowns + pagination arrows
- [ ] 6-col product grid on `bg-ink` background
- [ ] ProductCardV2: white cards, black text, red LIVE badge
- [ ] Timer in red monospace
- [ ] Full-width "Place Bid" button

### Phase 4: HowItWorks
- [ ] 3-step on cream-3 bg
- [ ] Correct icons and connectors
- [ ] Step numbers: 01/02/03

### Phase 5: MarketMoves + StayAhead
- [ ] Horizontal scrolling ticker
- [ ] Newsletter 2-col with email input

### Phase 6: Responsive
- [ ] @media (max-width: 1100px): hero → 1 col, stats → 2 col, grid → 3→2 col
- [ ] Floating shoe stacks below text on mobile

---

## Dependencies
- **Requires:** 00-DESIGN-SYSTEM-FOUNDATION complete (tokens, fonts)
- **Blocks:** None