# Page 02 — Navbar / SiteHeader (Global) — `src/components/layout/site-header.tsx`

**Status:** ✅ FIXED — Restructured to PRD spec
**Used on:** All marketplace pages (home, shop, live-auctions, product, sell-with-us, about, contact, auth)

---

## PRD / Reference HTML Spec

```
Height: 88px
Background: --ink (black)
Layout: max-width: 1500px, centered, padding 0 48px

Structure:
├── Left: Logo "HYPE." (Hanken Grotesk 800, 30px, letter-spacing -0.02em, white)
├── Center: Nav links (HOME, SHOP, LIVE AUCTIONS, SELL WITH US, ABOUT, CONTACT)
│   - Uppercase, 13px, weight 600, letter-spacing 0.06em
│   - Active: white + bottom border 2px white
│   - Search Bar: centered, rounded, grey bg, search icon left
│   - Placeholder: "Search auctions, items..."
├── Right: Sign In (ghost) + Register (cream bg) + Hamburger (mobile)
```

---

## Current Implementation (site-header.tsx)

```tsx
Height: 64px (h-[64px]) — WRONG (should be 88px)
Background: bg-ink/95 backdrop-blur-md — semi-transparent, not solid
Layout: wrap (maxw 1280px) — WRONG (should be 1500px)

Structure:
├── Left: Logo "HYPE" (font-disp = Instrument Serif, 26px) + SealMark — WRONG font
├── Center: Nav links (ml-auto, hidden md:flex) — NOT centered, no search bar
├── Right: Cart + Wishlist + SearchTrigger + AccountMenu — WRONG order
```

**Missing entirely:**
- Centered search bar in nav links area
- Correct nav link labels (PRD: HOME, SHOP, LIVE AUCTIONS, SELL WITH US, ABOUT, CONTACT)
- Active indicator: bottom border (current uses animated underline)
- Sign In / Register buttons on desktop right

---

## Current Nav Links (constants.ts)

```ts
NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Live Auctions", href: "/live-auctions" },
  { label: "Sell", href: "/sell-with-us" },
] // Missing: ABOUT, CONTACT
```

---

## CategoryNavBar (Second Row)

Current: Animated filmstrip with hover slideshow panel
- Continuously scrolling categories
- Center tile highlighted (gold)
- Hover → pause + snap to center + product slideshow

**PRD doesn't specify this** — it's an additive feature. Keep but verify it doesn't conflict with PRD navbar.

---

## Tasks

### SiteHeader.tsx
- [ ] Change height: `h-[64px]` → `h-[88px]`
- [ ] Change background: `bg-ink/95 backdrop-blur-md` → `bg-ink` (solid)
- [ ] Update wrap max-width: `1280px` → `1500px` (via design tokens)
- [ ] **Restructure layout to 3-zone: Left | Center (nav + search) | Right**
- [ ] Logo: font-disp → Hanken Grotesk 800, 30px, white (after font fix)
- [ ] Nav links: center them, add missing ABOUT, CONTACT
- [ ] Add centered Search Bar in nav links area:
  - Rounded full, grey bg, search icon left
  - Placeholder: "Search auctions, items..."
- [ ] Right zone: Sign In (ghost) + Register (cream) + Hamburger
- [ ] Active link: white text + bottom border 2px white (not animated underline)
- [ ] Remove Cart/Wishlist from desktop nav (move to mobile only or keep in header actions)
- [ ] Mobile drawer: add Sign In / Register links

### CategoryNavBar.tsx
- [ ] Verify it renders correctly under new 88px header
- [ ] Check z-index stacking (header z-50, category bar should be below)
- [ ] Ensure filmstrip doesn't cover search bar

### Responsive
- [ ] @media (max-width: 1100px): nav links → hamburger drawer
- [ ] Search bar accessible on mobile (in drawer or separate)
- [ ] CategoryNavBar: reduced motion stops auto-scroll

---

## Dependencies
- **Requires:** 00-DESIGN-SYSTEM-FOUNDATION (fonts, tokens, max-width)
- **Blocks:** All marketplace pages visual consistency

---

## Files to Modify
- `src/components/layout/site-header.tsx` — main restructure
- `src/lib/constants.ts` — add missing nav links
- `src/components/layout/search-trigger.tsx` — adapt for centered position
- `src/components/layout/account-menu.tsx` — adapt for right zone