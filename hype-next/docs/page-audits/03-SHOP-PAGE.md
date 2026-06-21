# Page 03 — Shop Page (`/shop`) — `src/app/shop/page.tsx`

**Status:** ✅ PARTIAL — Background fixed to shop-bg, filter layout pending
**Components:** `ShopView`, `ShopQuickLinks`, `ShopEditorialStrip`, `ShopSubCategoryRail`, `FiltersSidebar`, `ProductCardV2`

---

## PRD / Reference Spec

### Layout Structure
```
Background: --shop-bg (#f7e6d8) — peachy warm tone

├── Editorial Header (bg: --cream-2)
│   ├── Left: "The Shop · Everything on the floor" + H1 "Find your next grail." + description
│   └── Right: 3 stat tiles (Live/Upcoming/Sold) + 3 trending mini-tiles
│
├── Quick Links (ShopQuickLinks) — 4 pills: Live, Upcoming, Sold, Sell With Us
│
├── Sub-Category Pill Rail (ShopSubCategoryRail) — horizontal scrolling pills
│
├── Live Lots Section (bg: --cream-2)
│   ├── Header: "On the floor · X lots" + "Live & upcoming" + category count pills
│   └── Grid: FilterSidebar (240px) + Product Grid (4-col lg)
│
└── Editorial Strip (ShopEditorialStrip) — set tiles, brand row, trust strip, recently sold
```

### Filter Sidebar (PRD)
```
Left sidebar, 240px fixed
Sections: Category, Brand (searchable), Size (grid), Condition, Price (range + min/max inputs)
"Clear all" button when filters active
Counts shown per option
```

### Product Grid (PRD)
```
4-col on lg (grid-cols-4)
ProductCardV2 variant="shop-dark" (dark cards on light bg)
8 per page, pagination
Grid/List view toggle
Sort dropdown: Newest, Price Low→High, Price High→Low, Ending Soon
Search input in toolbar
```

---

## Current Implementation Gaps

| Area | Current | PRD | Gap |
|------|---------|-----|-----|
| **Background** | `bg-cream-2` on main | `--shop-bg` (#f7e6d8) | **Wrong bg color** |
| **Side Margins** | `wrap` = 1280px max, 48px padding | `wrap` = 1500px max, 48px padding | **Huge margins** (1280 vs 1500) |
| **Filter Sidebar** | Exists, 240px | Exists, 240px | ✓ OK but verify counts/styling |
| **Product Grid** | 2/3/4 col responsive | 4-col fixed lg | Close |
| **Quick Links** | ShopQuickLinks exists | 4 pills | Verify |
| **Sub-Category Rail** | ShopSubCategoryRail exists | Horizontal pills | Verify |
| **Editorial Strip** | ShopEditorialStrip exists | Set tiles + brands + trust | Verify |

---

## Specific Issues

### 1. Huge Side Margins
- `wrap` max-width is 1280px (tokens.ts) vs PRD 1500px
- Fix: Update `--maxw` to 1500px in design tokens (Phase 0)

### 2. Wrong Background
- Shop page uses `bg-cream-2` throughout
- PRD: `--shop-bg` (#f7e6d8) for page, `--cream-2` for sections
- Fix: Add `--shop-bg` token, apply to shop page main

### 3. Filter Sidebar Counts
- Current hardcoded counts: [214, 158, 92, 41] for categories
- Should derive from actual auction data

### 4. ProductCardV2 shop-dark variant
- Verify it renders correctly on shop-bg background
- Currently designed for darker backgrounds

---

## Tasks

### Phase 1: Background & Container (Depends on Design Tokens)
- [ ] Add `--shop-bg: #f7e6d8` to tokens.ts + globals.css
- [ ] Update `--maxw` to 1500px
- [ ] Apply `bg-shop-bg` to shop page main wrapper
- [ ] Keep editorial sections on `bg-cream-2` as PRD specifies

### Phase 2: Shop Page Layout (shop/page.tsx)
- [ ] Change main background to `bg-shop-bg`
- [ ] Verify editorial header structure matches PRD
- [ ] Right column: 3 stat tiles + trending mini-tiles
- [ ] Quick links: verify 4 pills (Live, Upcoming, Sold, Sell With Us)
- [ ] Sub-category rail: verify horizontal scrolling pills

### Phase 3: ShopView + Filters
- [ ] FilterSidebar: verify all sections (Category, Brand, Size, Condition, Price)
- [ ] Brand search input works
- [ ] Size grid: 4-col, correct sizes
- [ ] Price: range pills + min/max inputs
- [ ] Clear all button when filters active
- [ ] Counts: derive from actual auction data (not hardcoded)
- [ ] Toolbar: search input + sort dropdown + grid/list toggle
- [ ] Pagination: 8 per page, correct styling

### Phase 4: Product Cards
- [ ] ProductCardV2 variant="shop-dark" on shop-bg
- [ ] Verify hover crossfade works
- [ ] Quick view modal triggers
- [ ] Price formatting: Indian numbering (lakh/crore)

### Phase 5: Editorial Strip
- [ ] ShopEditorialStrip: set tiles, brand row, trust strip, recently sold
- [ ] Verify responsive behavior

### Phase 6: Responsive
- [ ] @media (max-width: 1100px): sidebar collapses to drawer
- [ ] Grid: 2-col tablet, 1-col mobile
- [ ] Filter toolbar stacks

---

## Dependencies
- **Requires:** 00-DESIGN-SYSTEM-FOUNDATION (tokens, max-width, shop-bg)
- **Blocks:** None

---

## Files to Modify
- `src/app/shop/page.tsx` — background, structure
- `src/components/shop/shop-view.tsx` — toolbar, grid, pagination
- `src/components/shop/filters-sidebar.tsx` — dynamic counts, styling
- `src/components/shop/shop-quick-links.tsx` — verify 4 pills
- `src/components/shop/shop-sub-category-rail.tsx` — verify pills
- `src/components/shop/shop-editorial-strip.tsx` — verify content