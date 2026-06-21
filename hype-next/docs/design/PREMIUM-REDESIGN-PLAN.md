# HYPE Premium UI/UX Redesign — Execution Plan (Updated)

```yaml
goal: "Ship a brand-grade luxury marketplace finish: RUH-style editorial hero is live, /shop/[slug] Buy Now PDP is built. Now apply a premium consistency/varnish pass across the remaining public, account, dashboard, and auth pages so every screen feels like one intentional HYPE product."
created: "2026-06-20T07:15:00Z"
project: hype-next
status: "Phase 4 executed; Phase 5 verification in progress; Phase 6 audit pending"
resource_discovery:
  cluster: frontend_ui
  cluster_affinity: 0.4063
  skills:
    - ds-luxury (score 0.642)
    - skill-after-hours-editorial-template (score 0.639)
    - ds-nike (score 0.580)
  tools:
    - browse
    - design-html
    - qa
  references:
    - RUH project: /home/roshan/Downloads/ruh-editorial-jewel-main/src/components/BillboardHero.tsx
    - PRD docs: /home/roshan/Music/HYPE-1 (1)/prd
```

## What is already shipped (do not rebuild)

- `src/components/home/hero-v2.tsx` — full-bleed editorial carousel with oversized product name, rotated "Bid. Win. Repeat." tagline, floating chapter cards, glass lot panel, autoplay with pause-on-hover/focus/touch.
- `src/app/page.tsx` — homepage now renders `HeroV2`.
- `src/components/shop/product-detail.tsx` — Buy Now PDP shell (gallery, size grid, PIN validator, bank offers, authenticity banner, specs, reviews, recommendations, mobile sticky buy bar).
- `src/app/shop/[slug]/page.tsx` — static `/shop/[slug]` route.
- `src/components/shop/shop-view.tsx` — product cards now link to `/shop/${slug}`.
- Build, lint, and typecheck pass (only pre-existing warnings in `trending-carousel.tsx`).

## Phase 4 — Premium consistency/varnish pass

### Design rules that apply to every remaining page

1. **One page shell.** Every page uses the same `wrap` width, breadcrumb pattern, section rhythm, and footer. No page invents its own header/footer spacing.
2. **One card language.** White cards on `bg-sand`/`bg-cream-2`, `rounded-hype-lg`/`rounded-[20px]`, `border-line`, shadow only on hover or for floating panels. Remove arbitrary colors.
3. **One motion language.** Entry animations via `fadeUp`/`stagger` from `@/lib/motion`. Hover: lift `-translate-y-1`, subtle shadow, image `scale-[1.03]`–`scale-[1.06]`. No hand-rolled random easings.
4. **One type hierarchy.** Display: `font-disp`. Body: `font-body`. Eyebrows: `text-[12px]` uppercase `tracking-[0.18em]`. Section titles: `text-[32px]` bold. No one-off sizes.
5. **Additive only.** Keep old components as fallback files; swap imports or add new sections on top.
6. **No new frameworks.** Stay in Next.js 14 + Tailwind 3 + framer-motion. Use existing tokens in `src/lib/tokens.ts`.

### P4-L0 — Shared primitives (no page deps, build first)

| ID | Task | Output files | Guardrails |
|---|---|---|---|
| P4-L0-T1 | Create a unified `ProductCardV2` component that supports both **shop dark theme** (PRD 02) and **auction live theme**. Include image zoom, HYPE Verified pill, wishlist toggle, watching count, hover-revealed CTA. | `src/components/shared/product-card-v2.tsx` | Uses real `ProductImage`; no emojis; links to `/shop/${slug}` for Buy Now and `/live-auctions/${slug}` for live lots. |
| P4-L0-T2 | Add RUH-style motion helpers: `editorialReveal`, `kenBurns`, `glassPanel` to `@/lib/motion` if missing. | `src/lib/motion.ts` | Reuses existing `reduceMotion` and `ease` tokens. |
| P4-L0-T3 | Verify `Breadcrumb`, `AccountShell`, `DashboardShell`, `AuthShell` use the same spacing/radii. Patch any drift. | `src/components/layout/breadcrumb.tsx`, `src/components/account/account-shell.tsx`, `src/components/layout/sidebar.tsx`, `src/components/layout/auth-shell.tsx` | No layout rewrites; only token alignment. |
| P4-L0-T4 | Fix pre-existing `trending-carousel.tsx` dependency warnings so they do not pollute verification. | `src/components/home/trending-carousel.tsx` | No behavior change; just satisfy `react-hooks/exhaustive-deps`. |

### P4-L1 — Public pages (highest traffic, parallel)

| ID | Task | Output files | PRD / RUH source |
|---|---|---|---|
| P4-L1-T1 | **Homepage below-hero polish.** Add an editorial 50/50 band (RUH `EditorialSection`), a category mini-card carousel, and a trust/newsletter band. Keep existing stats + trending + how-it-works. | `src/app/page.tsx`, new `src/components/home/editorial-band.tsx`, `src/components/home/category-carousel.tsx` | RUH EditorialSection pattern; PRD 01 stats + catalog + newsletter. |
| P4-L1-T2 | **Shop grid premium pass.** Replace current card rendering with `ProductCardV2` (dark theme), add filter sidebar accordion, active filter pills, sort controls, result count, pagination strip. | `src/components/shop/shop-view.tsx`, `src/app/shop/page.tsx` | PRD 02. |
| P4-L1-T3 | **Live auctions listing premium pass.** Use `ProductCardV2` (live theme) with timer badge, watcher count, and hover "Place Bid" reveal. | `src/app/live-auctions/_components/live-auctions-view.tsx`, `src/app/live-auctions/page.tsx` | PRD 03; RUH hover Add-to-Bag reveal adapted for Place Bid. |
| P4-L1-T4 | **Cart premium pass.** Align to PRD 14: real product thumbnails (not emoji), 80×80 gradient image, quantity selector, trash remove animation, sticky order summary, "You May Also Like" 4-col grid. | `src/app/cart/page.tsx` | PRD 14. |
| P4-L1-T5 | **Checkout premium pass.** Convert to multi-step accordion (PRD 15), add saved address radio cards, address modal, GSTIN toggle, payment app grid, QR hint, tokenized-card form, mobile sticky place-order bar. | `src/app/checkout/page.tsx` | PRD 15. |
| P4-L1-T6 | **About premium pass.** Add motion reveals, real team avatar placeholders, values hover lift, consistent stats bar spacing. | `src/app/about/page.tsx` | PRD 31; RUH `whileInView` reveals. |
| P4-L1-T7 | **FAQ premium pass.** Add category pill tabs with icons (PRD 29), search pill focus state, FAQ cards hover, answer callout variants, "Still need help" centered card. | `src/app/faq/page.tsx` | PRD 29. |
| P4-L1-T8 | **Contact, Terms, Privacy, 404 premium pass.** Uniform hero + card layout, consistent breadcrumb, improved empty/404 illustration. | `src/app/contact/page.tsx`, `src/app/terms/page.tsx`, `src/app/privacy/page.tsx`, `src/app/not-found.tsx` | PRD 27, 28, 30, 32. |

### P4-L2 — Account pages

| ID | Task | Output files | PRD source |
|---|---|---|---|
| P4-L2-T1 | **Profile settings premium pass.** Align sidebar to PRD 21 (icons, active ink fill, hover bg), polish profile form, address cards, password strength, notification toggles, payment card, danger zone. | `src/app/account/profile/page.tsx` | PRD 21. |
| P4-L2-T2 | **My orders premium pass.** Order cards with status timeline, item thumbnails, "Track Order" / "View Details" CTAs. | `src/app/account/orders/page.tsx`, `src/app/account/orders/[id]/page.tsx` | PRD 18, 19. |
| P4-L2-T3 | **My bids premium pass.** Live bid cards with current price, bid history, outbid alert, quick-bid CTA. | `src/app/account/bids/page.tsx` | PRD 17. |
| P4-L2-T4 | **Wishlist premium pass.** Grid of `ProductCardV2`, empty state, move-to-bag CTA. | `src/app/account/wishlist/page.tsx` | PRD 20. |

### P4-L3 — Dashboard pages

| ID | Task | Output files | PRD source |
|---|---|---|---|
| P4-L3-T1 | **Analytics premium pass.** Align stat cards, date range selector, revenue/area chart, bid-activity chart, top-listings table, conversion funnel to PRD 25. | `src/app/dashboard/analytics/page.tsx` | PRD 25. |
| P4-L3-T2 | **Listings / orders / payouts / settings premium pass.** Consistent card spacing, table hover states, status badges, empty states. | `src/app/dashboard/listings/page.tsx`, `src/app/dashboard/orders/page.tsx`, `src/app/dashboard/payouts/page.tsx`, `src/app/dashboard/settings/page.tsx` | PRD 24, 08, 09, 26. |
| P4-L3-T3 | **Listing wizard premium pass.** Uniform stepper, photo upload grid, size/condition/pricing cards with hover/focus states. | `src/app/dashboard/listings/new/*` | PRD 05, 06, 07, 22, 23. |

### P4-L4 — Auth pages

| ID | Task | Output files | PRD source |
|---|---|---|---|
| P4-L4-T1 | **Login / signup / forgot-password / reset-password premium pass.** Unified glass card, consistent form label style, motion entry, error banner, social login button style. | `src/app/login/page.tsx`, `src/app/signup/page.tsx`, `src/app/forgot-password/page.tsx`, `src/app/reset-password/page.tsx`, `src/app/authentication/page.tsx` | PRD 10, 11, 12, 13. |

## Phase 5 — Verification

- P5-T1: `npx tsc --noEmit` passes.
- P5-T2: `npm run lint` passes (including the trending-carousel warnings).
- P5-T3: `npm run build` passes.
- P5-T4: Responsive screenshots via `/browse` for homepage, shop, PDP, cart, checkout, account/profile, dashboard/analytics, login, about, FAQ.
- P5-T5: Accessibility: keyboard nav on hero carousel, focus rings visible, reduced motion respected via `reduceMotion`, color contrast checked.

## Phase 6 — Audit & learnings

- P6-T1: Plan vs execution matrix.
- P6-T2: Bundle/dependency check — no new runtime deps beyond existing stack.
- P6-T3: NEXUS learning note for luxury marketplace consistency pass.
- P6-T4: Log outcomes for all used skills/resources.

## Risks

- **Scope is large.** Mitigation: execute by dependency level, page-by-page, and verify after each level.
- **Visual breakage on mobile.** Mitigation: `/browse` responsive screenshots at each level.
- **Additive-only conflict.** Mitigation: create `*-v2` components before swapping imports; old files stay untouched.

## Approval gate

Type **"go"** or **"approve"** to start Phase 4 execution.
Type **"modify"** to cut scope or reorder priorities (e.g., ship public pages first, defer dashboard).
