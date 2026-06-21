# HYPE — Space Utilization Audit

**Date:** 2026-06-19
**Scope:** `hype-next/src/` (Next.js 14, Tailwind, Framer Motion)
**Framework references:** impeccable (shared design laws), spatial-design, Apple design system

---

## TL;DR

The home page is ~2,470px tall above the footer (3–4 viewports). The **hero is the worst offender** (now fixed) — a 2-row composition (products on top, headline below) that duplicates information and wastes ~50% of the viewport. Secondary issues: hero-metric template in `StatsBar`, auto-rotation + oversized cards in `TrendingCarousel`, oversized iconography in `HowItWorks`, and a full-section newsletter band.

---

## 1. Hero — `hero-products.tsx` (FIXED)

### What was wrong
The old hero was a **2-row composition** that violated every spatial design law:

| Element | Old behaviour | Space used | Problem |
|---|---|---|---|
| Top meta bar | "No. 247 · Issue 01 · Mumbai · Tokyo · N live" | ~60px | Editorial filler, zero information value |
| Featured product card | 60% width, 4:3 aspect | ~400px² | 5 overlay pills (LiveBadge, Trophy, Lot, image name, watchers) — visual clutter |
| Side strip of 3 mini cards | 40% width, stacked | ~480px² | Duplicate of main product info, auto-rotation every 7s |
| Pagination dots | Below featured card | ~30px | Redundant with rotation |
| Headline + sub + CTAs | Separate row BELOW products | ~220px | Wasted vertical space — should be overlapped on the image |
| Bottom meta bar | "Auction floor live · 12 lots · The market decides" | ~50px | More editorial filler |

**Total: ~1,200px of hero, 0px of the product image was actually full-bleed.** The user's intent ("complete screen covered with single image container, text overlapped on products") was impossible to achieve.

### What it is now
- One product image fills the entire hero (`min-h-[58vh]` mobile, `100dvh - 64px header` desktop)
- Text is **overlapped** on the image: headline + CTAs on the left, lot card (frosted glass) on the right
- No side strip, no auto-rotation, no top/bottom meta bars
- Warm cream veil on left/right edges + bottom for legibility
- Grain texture preserved
- Mobile: image fills top 58vh, headline + lot card stack below

**Space recovered: ~600px** (the separate headline row + side strip + meta bars).

---

## 2. StatsBar — `stats-bar.tsx` (hero-metric template)

**Per impeccable:** "The hero-metric template" is an **absolute ban**. "Big number, small label, supporting stats, gradient accent. SaaS cliché."

Current content:
```
247 lots | 12 live | 18% premium | Mumbai · Tokyo
────── The market decides. ──────
```

### Problems
1. **4 stats in a row** is the exact "big number + small label" pattern impeccable bans
2. The stats are **not meaningful**: "247 lots" and "12 live" are restated from the hero; "Mumbai · Tokyo" is editorial filler
3. The "The market decides." line is decorative — it appears here AND in the hero bottom strip (now removed)
4. Takes ~150px of vertical space for ~3 seconds of reading

### Recommendation
**Condense to a single editorial line** OR remove entirely. The hero already carries the "The market decides" message. If the stats are needed, make them part of the trending section header instead of a standalone band.

```
Before:  150px section, 4 stats + divider + tagline
After:   0px (removed)  OR  40px single line integrated into trending header
```

---

## 3. TrendingCarousel — `trending-carousel.tsx`

### Problems
1. **Auto-advances every 6s** — another auto-rotation (the user explicitly said "no auto rotation" in the previous turn)
2. **Cards are 460px wide on desktop** — only 2–3 visible at a time, the rest is hidden in the scroll track
3. **4 overlay pills per card** (LiveBadge, colorway, Trophy, Lot number) + 2 more in the bottom corners (image name, watchers) = 6 pills per card
4. **2 buttons per card** (Place bid + View lot) — redundant, the card itself is a link
5. The section header + carousel + dots takes ~600px vertical

### Recommendations
1. **Remove auto-advance** entirely
2. **Reduce card width to 340–380px** so 3–4 cards are visible without scrolling
3. **Remove 3 of the 6 overlay pills** — keep only LiveBadge + watchers (the most informative)
4. **Remove the "View lot" button** — the entire card is already a link
5. **Remove the section description** ("Real-time bidding on hand-authenticated pieces...") — it restates the heading

**Space recovered: ~100px** (tighter cards, no extra button row).

---

## 4. HowItWorks — `how-it-works.tsx`

### Problems
1. **48px icon circles** + **40px numbers** + **24px titles** + **14px descriptions** = 4 type sizes fighting for attention
2. The 3-column grid with `md:divide-x` dividers wastes horizontal space on tablet (641–1023px) where it still shows 3 columns but icons overflow
3. Each step takes ~200px vertical
4. The "Step" label next to each number is redundant — the number already says "01/02/03"

### Recommendations
1. **Reduce icon circles to 40px** and **numbers to 32px** — they don't need to compete with the section heading
2. **Remove the "Step" label** — the number is self-explanatory
3. **Reduce vertical padding** from `py-14 md:py-20 lg:py-24` to `py-10 md:py-14 lg:py-16`
4. **Collapse to 2 columns on tablet** (use `md:grid-cols-2 lg:grid-cols-3`) — the icons are wide enough that 3 columns is tight at 768px

**Space recovered: ~80px** (tighter icons + reduced padding).

---

## 5. StayAhead — `stay-ahead.tsx`

### Problem
A **full section (~250px)** for a newsletter form. The form is a single input + button — it doesn't need its own section.

### Recommendation
**Convert to a thin band (~120px)** with inline layout, or fold it into the footer. A newsletter signup is a footer concern, not a hero concern.

```
Before:  250px section, centered text + form
After:   120px thin band  OR  0px (folded into footer)
```

---

## 6. Vertical Rhythm — Home Page

### Current section heights (desktop, 900px viewport)
| Section | Height | % of viewport |
|---|---|---|
| SiteHeader (sticky) | 64px | 7% |
| Hero (old) | ~1,200px | 133% — wraps |
| Hero (new) | ~836px (100dvh - 64px) | 93% — full viewport |
| StatsBar | ~150px | 17% |
| TrendingCarousel | ~600px | 67% |
| HowItWorks | ~400px | 44% |
| MarketMoves | ~70px | 8% |
| StayAhead | ~250px | 28% |
| Footer | ~500px | 56% |
| **Total above fold** | | |
| **Total page** | ~2,870px | 3.2 viewports |

### The squint test
Blur the page and squint. Can you identify:
- The most important element? — **Yes** (the hero image)
- The second most important? — **Unclear** (StatsBar and TrendingCarousel have similar visual weight)
- Clear groupings? — **Partially** (the dark TrendingCarousel breaks the rhythm)

**The hierarchy problem:** StatsBar (4 stats + tagline) and TrendingCarousel (section heading + 8 cards) have similar visual weight. The trending section should be the clear #2 — currently the stats bar competes with it.

---

## 7. Design System Violations (impeccable shared laws)

| Law | Violation | Location |
|---|---|---|
| **Absolute ban: hero-metric template** | 4 stats in a row with big number + small label | `stats-bar.tsx` |
| **Absolute ban: identical card grids** | TrendingCarousel cards are near-identical (same pills, same layout) | `trending-carousel.tsx` |
| **Vary spacing for rhythm** | Most sections use `py-14 md:py-20 lg:py-24` — same padding everywhere | Multiple |
| **Cards are not required** | Product cards in TrendingCarousel are wrapped in cards with border + shadow when spacing + alignment would group them | `trending-carousel.tsx` |
| **Hierarchy through multiple dimensions** | Most sections rely on size alone for hierarchy, not size + weight + color + space | Multiple |
| **No em dashes** | "Hand-authenticated at every gate. Real bids, real money, real wins." uses periods correctly — OK | `how-it-works.tsx` |
| **Use 4pt base, not 8pt** | Tailwind defaults to 4pt scale, but custom values like `py-6.5` or `gap-3.5` break the rhythm | Multiple |

---

## 8. Priority Fix List (impact-ordered)

| # | Fix | Space recovered | Effort |
|---|---|---|---|
| 1 | ✅ Hero: single image + text overlay | ~600px | **DONE** |
| 2 | Remove or condense StatsBar | ~150px | 15 min |
| 3 | Remove auto-rotation from TrendingCarousel | 0px (UX) | 5 min |
| 4 | Reduce TrendingCarousel card width + remove 3 overlay pills | ~100px | 20 min |
| 5 | Reduce HowItWorks icon circles + remove "Step" label | ~80px | 10 min |
| 6 | Condense StayAhead to thin band | ~130px | 15 min |
| 7 | Use `repeat(auto-fit, minmax(280px, 1fr))` for responsive grids | varies | 20 min |
| **Total potential** | | **~1,060px** | |

**After all fixes, the home page above the footer would be ~1,810px (2.0 viewports)** instead of 2,870px (3.2 viewports). The hero takes the full first viewport, the trending section takes the clear second viewport, and everything else is supporting content.

---

## 9. Container Query Opportunities

Per spatial-design: "Viewport queries are for page layouts. Container queries are for components."

Current code uses viewport queries (`md:`, `lg:`) for everything. Candidates for container queries:
- **Product cards** in TrendingCarousel — the card layout should adapt to its container width, not the viewport
- **Lot card** in the hero — the same card is used in different contexts (hero overlay, carousel, detail page)

Switching to container queries would make the cards truly reusable across contexts.

---

## 10. Touch Target Audit

Per spatial-design: "44px minimum" for touch targets.

| Element | Current size | Status |
|---|---|---|
| Header nav links | ~44px height | OK |
| Hero CTAs (h-12) | 48px | OK |
| Carousel arrows (h-10 w-10) | 40px | **FAIL** — bump to 44px |
| Carousel pagination dots | h-1 (3px) | **FAIL** — visual only, need larger tap area via `::before` pseudo-element |
| Bookmark button (h-12 w-12) | 48px | OK |
| Newsletter input + button | h-auto, ~48px effective | OK |
