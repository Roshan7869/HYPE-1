# Plan — P0 → P1 → P2 3-Week Sprint

**Goal:** Execute the refined C+→A+ priority order: fix conversion killers, inject competitive differentiation, and polish.

**Scope override:** The previous Checkpoint 0 detailed plan is superseded by this sprint order. We still keep the foundational cleanup (text tokens, hex colors, grain, wrap) but execute it as part of P0 rather than as a standalone checkpoint.

---

## P0 — Week 1: Conversion Killers

| # | Task | Details | Verification |
|---|---|---|---|
| 0.1 | Image dataset already integrated | `mock-data.ts` now uses `galleryUrls: [image_1_url, image_2_url]` | ✅ Done |
| 0.2 | Fix all `AnimatePresence` with `initial={false}` | Prevents flash-of-initial-state on route transitions; applies to `PageTransition` and any modal/drawer wrappers | Build + lint + visual QA |
| 0.3 | Add mount guards to timer/AnimatedCounter | Prevent hydration/client-only mismatches; use `useEffect` mounted flag or `ClientOnly` wrapper | Build + lint + runtime |
| 0.4 | Standardize all `text-[*px]` to token classes | Extend `tokens.ts` scale, run codemod, keep poster-only giants | Zero arbitrary `text-[*px]` except 160/200px, build passes |

---

## P1 — Week 2: Competitive Differentiation

| # | Task | Details | Verification |
|---|---|---|---|
| 1.1 | Dual-image hover crossfade on product cards | Use `galleryUrls[0]` and `galleryUrls[1]`; front image crossfades to side/alternate on hover; only on `hover: hover` media query | Screenshots + hover test |
| 1.2 | Break uniform grids with asymmetric editorial layout | Homepage/shop editorial moments: offset columns, oversized hero card, whitespace asymmetry | Visual QA |
| 1.3 | Wire "HYPE Verified" pill + provenance line | Reusable verified badge component; provenance copy on PDP | Screenshots |
| 1.4 | Dashboard color remap (purple → warm) | Replace raw purple `#3a2546`, blue `#3b6cd6` and chart hexes with token colors | Build + visual |

---

## P2 — Week 3: Polish

| # | Task | Details | Verification |
|---|---|---|---|
| 2.1 | Add curator's note editorial prefaces | Editorial copy block on category/shop landing; serif/italic display | ✅ Done |
| 2.2 | Hero stat line editorial rewrite | Rewrite homepage stat bar copy for Gen Z luxury voice | ✅ Done |
| 2.3 | Certificate preview modal | Modal from PDP showing HYPE authentication certificate | ✅ Done |
| 2.4 | Final responsive screenshot verification | Playwright capture of `/`, `/shop`, `/live-auctions/[slug]`, `/cart`, `/checkout`, `/about`, `/dashboard/analytics`, mobile + desktop | ✅ Done |

---

## Verification Gates (after each week)

1. `npx tsc --noEmit`
2. `npm run lint`
3. `NODE_OPTIONS=--max-old-space-size=8192 npm run build`
4. Playwright screenshots for changed surfaces

---

## Resources

- `emil-design-eng` skill loaded (press feedback, easing, keyboard animation rules).
- `DESIGN.md` for canonical tokens.
- `docs/design/PREMIUM-REDESIGN-PLAN.md` for prior shipped work.

## Approval Gate

Starting P0 now. Type **"stop"** to pause, or **"skip to P1/P2"** to jump ahead.
