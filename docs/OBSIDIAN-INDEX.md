# HYPE — Obsidian Docs Index

> Master index for all markdown documentation in the HYPE project. Use this as your knowledge base when working on the site.

---

## Quick Links

| Doc | Purpose | Size |
|---|---|---|
| [`DESIGN.md`](../hype-next/DESIGN.md) | Canonical design system (tokens, type, motion, components, bans) | New |
| [`SPACE-UTILIZATION-AUDIT.md`](./SPACE-UTILIZATION-AUDIT.md) | Screen space audit with impeccable + spatial-design references | 10KB |
| [`HYPE-NEXTJS-BUILD-AUDIT.md`](./HYPE-NEXTJS-BUILD-AUDIT.md) | Layer-by-layer page audit + RSC crash root cause | 11KB |
| [`HYPE-NEXTJS-IMPLEMENTATION-PLAN.md`](./HYPE-NEXTJS-IMPLEMENTATION-PLAN.md) | Full implementation roadmap | 66KB |
| [`hype-next/FINAL-AUDIT-REPORT.md`](../hype-next/FINAL-AUDIT-REPORT.md) | Final QA report (33 pages audited) | — |
| [`hype-next/NEXUS-TRACKER.md`](../hype-next/NEXUS-TRACKER.md) | NEXUS task tracker | — |
| [`hype-next/api-routes.md`](../hype-next/api-routes.md) | API route reference | — |

---

## Project Knowledge Tree

```
HYPE-1 (1)/
├── DESIGN.md                          ← canonical design system
├── docs/
│   ├── SPACE-UTILIZATION-AUDIT.md     ← space audit (impeccable)
│   ├── HYPE-NEXTJS-BUILD-AUDIT.md     ← page-by-page audit
│   └── HYPE-NEXTJS-IMPLEMENTATION-PLAN.md
├── hype-next/
│   ├── DESIGN.md                      ← copy at project root
│   ├── FINAL-AUDIT-REPORT.md
│   ├── NEXUS-TRACKER.md
│   ├── api-routes.md
│   ├── prd/                           ← Product Requirements
│   │   ├── 00-overview/               ← vision, brand, anti-patterns
│   │   ├── 10-foundation/             ← tokens, components, animation
│   │   ├── 20-buyer-flow/             ← 7 buyer pages
│   │   ├── 30-seller-flow/            ← 8 seller pages
│   │   ├── 40-account/                ← 4 account pages
│   │   ├── 50-static/                 ← 5 static pages
│   │   └── 60-execution/              ← build order, QA gates
│   ├── src/
│   │   ├── lib/tokens.ts              ← design tokens (source of truth)
│   │   ├── lib/motion.ts              ← framer-motion presets
│   │   ├── lib/utils.ts               ← cn(), formatINR, splitTimer
│   │   ├── app/globals.css            ← CSS variables + .wrap, .glass, .bg-grain
│   │   └── components/
│   │       ├── home/                  ← hero, stats, trending, how-it-works
│   │       ├── layout/                ← site-header, footer, search, account
│   │       ├── shared/                ← product-image, live-badge, timer
│   │       └── ...
│   └── tailwind.config.ts             ← theme extends tokens
```

---

## When to Use Which Doc

| Task | Read First |
|---|---|
| New page design | `prd/00-overview/00-MASTER-PRD.md` + `DESIGN.md` |
| New component | `DESIGN.md` § 8 (Component Vocabulary) + `src/lib/tokens.ts` |
| Color or typography question | `DESIGN.md` § 2-3 + `src/lib/tokens.ts` |
| Spacing or layout question | `DESIGN.md` § 4-5 + `prd/10-foundation/` |
| Page audit or QA | `SPACE-UTILIZATION-AUDIT.md` + `HYPE-NEXTJS-BUILD-AUDIT.md` |
| Bug investigation | `HYPE-NEXTJS-BUILD-AUDIT.md` (RSC crash section) + browser console |
| API or data shape | `api-routes.md` + `src/types/auction.ts` |
| Build / deploy | `prd/60-execution/` + `NEXUS-TRACKER.md` |

---

## Design System Quick Reference

```ts
// Colors
ink.DEFAULT     // #0A0908 — primary text
cream[2]        // #FAF7F1 — page background
gold            // #C09A4E — accent
live            // #D94A34 — LIVE indicator

// Typography
font-disp       // Instrument Serif — display
font-body       // Hanken Grotesk — body
tracking-eyebrow // 0.14em — uppercase labels
tracking-button  // 0.06em — button text

// Spacing
1=4px, 2=8px, 3=12px, 4=16px, 6=24px, 8=32px, 12=48px

// Radii (strict 4-tier)
sm=8px, md=12px, lg=20px, full=9999px

// Motion
ease: cubic-bezier(0.23, 1, 0.32, 1)
dur: fast=0.15s, base=0.3s, slow=0.5s
```

---

## Pages Index (33 routes)

| Route | File | Status |
|---|---|---|
| `/` | `app/page.tsx` | Live |
| `/about` | `app/about/page.tsx` | Live |
| `/shop` | `app/shop/page.tsx` | Live |
| `/live-auctions` | `app/live-auctions/page.tsx` | Live |
| `/live-auctions/[slug]` | dynamic | Live |
| `/sell-with-us` | `app/sell-with-us/page.tsx` | Live |
| `/cart` | `app/cart/page.tsx` | Live |
| `/checkout` | `app/checkout/page.tsx` | Live |
| `/order/[id]` | dynamic | Live |
| `/account/profile` | `app/account/profile/page.tsx` | Live |
| `/account/orders` | `app/account/orders/page.tsx` | Live |
| `/account/orders/[id]` | dynamic | Live |
| `/account/wishlist` | `app/account/wishlist/page.tsx` | Live |
| `/account/bids` | `app/account/bids/page.tsx` | Live |
| `/dashboard` | `app/dashboard/page.tsx` | Live |
| `/dashboard/listings` | `app/dashboard/listings/page.tsx` | Live |
| `/dashboard/listings/new` | wizard | Live |
| `/dashboard/orders` | `app/dashboard/orders/page.tsx` | Live |
| `/dashboard/payouts` | `app/dashboard/payouts/page.tsx` | Live |
| `/dashboard/analytics` | `app/dashboard/analytics/page.tsx` | Live |
| `/dashboard/settings` | `app/dashboard/settings/page.tsx` | Live |
| `/login`, `/signup`, `/forgot-password`, `/reset-password` | auth | Live |
| `/faq`, `/contact`, `/terms`, `/privacy` | static | Live |

---

## Search Index

### Design tokens
`tokens.ts`, `tailwind.config.ts`, `globals.css`

### Components
`src/components/home/`, `src/components/shared/`, `src/components/layout/`, `src/components/auction/`, `src/components/dashboard/`

### Motion
`src/lib/motion.ts` — easing, durations, variants, reduceMotion helper

### Data
`src/lib/mock-data.ts` — auctions, `src/types/auction.ts` — TypeScript types

### Pages
`src/app/**/page.tsx` — 33 routes
