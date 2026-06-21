# Responsive Screenshot Regression Report

**Date:** 20 Jun 2026  
**Base URL:** http://localhost:3030  
**Tool:** Playwright CLI (`npx playwright screenshot`)  
**Viewports:** Desktop `1440×900`, Mobile `390×844`

---

## Summary

| Page | Desktop | Mobile | HTTP | Notes |
|---|---|---|---|---|
| Home `/` | ✅ | ✅ | 200 | Hero, stats bar, sections render |
| Shop `/shop` | ✅ | ✅ | 200 | Curator's note visible above editorial header |
| PDP `/live-auctions/ax-001` | ✅ | ✅ | 200 | Certificate preview modal trigger present |
| Cart `/cart` | ✅ | ✅ | 200 | Empty-state path captured |
| Checkout `/checkout` | ✅ | ✅ | 200 | Empty-state path captured |
| About `/about` | ✅ | ✅ | 200 | Page renders |
| Dashboard `/dashboard/analytics` | ✅ | ✅ | 200 | Warm color remap applied |
| Admin `/admin` | ✅ | ✅ | 200 | Token colors + active states applied |
| Admin Analytics `/admin/analytics` | ✅ | ✅ | 200 | Token colors + active states applied |
| Admin Catalog `/admin/catalog` | ✅ | ✅ | 200 | Token colors + active states applied |
| Admin Disputes `/admin/disputes` | ✅ | ✅ | 200 | Token colors + active states applied |
| Admin Onboarding `/admin/onboarding` | ✅ | ✅ | 200 | Token colors + active states applied |
| Admin Settings `/admin/settings` | ✅ | ✅ | 200 | Token colors + active states applied |
| Warehouse `/warehouse` | ✅ | ✅ | 200 | Motion primitives + token colors applied |
| Dashboard Logistics `/dashboard/logistics` | ✅ | ✅ | 200 | Motion primitives + token colors applied |
| Dashboard All-in-one `/dashboard/listings/new/all-in-one` | ✅ | ✅ | 200 | Motion primitives + token colors applied |
| Journal `/journal` | ✅ | ✅ | 200 | Token typography + active states applied |
| Journal Story `/journal/inside-the-mojave-collection` | ✅ | ✅ | 200 | Token typography + active states applied |
| Order Confirmation `/order/ORD-10928` | ✅ | ✅ | 200 | SiteHeader/Footer/Breadcrumb shell + tokens |
| Sell With Us `/sell-with-us` | ✅ | ✅ | 200 | text-white → text-cream-2 applied |

All requested surfaces returned HTTP 200 and produced full-page screenshots.

---

## Screenshot Assets

Files are stored under `.qa/screenshots/` and are gitignored by default.

### Prior baseline

| File | Page | Viewport |
|---|---|---|
| `.qa/screenshots/home-desktop.png` | Home | Desktop |
| `.qa/screenshots/home-mobile.png` | Home | Mobile |
| `.qa/screenshots/shop-desktop.png` | Shop | Desktop |
| `.qa/screenshots/shop-mobile.png` | Shop | Mobile |
| `.qa/screenshots/live-auctions-ax-001-desktop.png` | PDP | Desktop |
| `.qa/screenshots/live-auctions-ax-001-mobile.png` | PDP | Mobile |
| `.qa/screenshots/cart-desktop.png` | Cart | Desktop |
| `.qa/screenshots/cart-mobile.png` | Cart | Mobile |
| `.qa/screenshots/checkout-desktop.png` | Checkout | Desktop |
| `.qa/screenshots/checkout-mobile.png` | Checkout | Mobile |
| `.qa/screenshots/about-desktop.png` | About | Desktop |
| `.qa/screenshots/about-mobile.png` | About | Mobile |
| `.qa/screenshots/dashboard-analytics-desktop.png` | Dashboard Analytics | Desktop |
| `.qa/screenshots/dashboard-analytics-mobile.png` | Dashboard Analytics | Mobile |

### Premium-pass follow-up (this run)

| File | Page | Viewport |
|---|---|---|
| `.qa/screenshots/admin-desktop.png` | Admin | Desktop |
| `.qa/screenshots/admin-mobile.png` | Admin | Mobile |
| `.qa/screenshots/admin-analytics-desktop.png` | Admin Analytics | Desktop |
| `.qa/screenshots/admin-analytics-mobile.png` | Admin Analytics | Mobile |
| `.qa/screenshots/admin-catalog-desktop.png` | Admin Catalog | Desktop |
| `.qa/screenshots/admin-catalog-mobile.png` | Admin Catalog | Mobile |
| `.qa/screenshots/admin-disputes-desktop.png` | Admin Disputes | Desktop |
| `.qa/screenshots/admin-disputes-mobile.png` | Admin Disputes | Mobile |
| `.qa/screenshots/admin-onboarding-desktop.png` | Admin Onboarding | Desktop |
| `.qa/screenshots/admin-onboarding-mobile.png` | Admin Onboarding | Mobile |
| `.qa/screenshots/admin-settings-desktop.png` | Admin Settings | Desktop |
| `.qa/screenshots/admin-settings-mobile.png` | Admin Settings | Mobile |
| `.qa/screenshots/warehouse-desktop.png` | Warehouse | Desktop |
| `.qa/screenshots/warehouse-mobile.png` | Warehouse | Mobile |
| `.qa/screenshots/dashboard-logistics-desktop.png` | Dashboard Logistics | Desktop |
| `.qa/screenshots/dashboard-logistics-mobile.png` | Dashboard Logistics | Mobile |
| `.qa/screenshots/dashboard-listings-new-all-in-one-desktop.png` | Dashboard All-in-one | Desktop |
| `.qa/screenshots/dashboard-listings-new-all-in-one-mobile.png` | Dashboard All-in-one | Mobile |
| `.qa/screenshots/journal-desktop.png` | Journal | Desktop |
| `.qa/screenshots/journal-mobile.png` | Journal | Mobile |
| `.qa/screenshots/journal-inside-the-mojave-collection-desktop.png` | Journal Story | Desktop |
| `.qa/screenshots/journal-inside-the-mojave-collection-mobile.png` | Journal Story | Mobile |
| `.qa/screenshots/order-ORD-10928-desktop.png` | Order Confirmation | Desktop |
| `.qa/screenshots/order-ORD-10928-mobile.png` | Order Confirmation | Mobile |
| `.qa/screenshots/sell-with-us-desktop.png` | Sell With Us | Desktop |
| `.qa/screenshots/sell-with-us-mobile.png` | Sell With Us | Mobile |

---

## Method

```bash
npx playwright screenshot --viewport-size="1440,900" --wait-for-timeout=2500 --full-page <url> <file.png>
npx playwright screenshot --viewport-size="390,844" --wait-for-timeout=2500 --full-page <url> <file.png>
```

Chromium was installed via `npx playwright install chromium` into the user cache (`~/.cache/ms-playwright`) and is **not** committed to the repo.

---

## Observations

- No HTTP errors or blank screens across the captured set.
- `tsc --noEmit`, `npm run lint`, and `NODE_OPTIONS=--max-old-space-size=8192 npm run build` all pass after the premium-pass edits.
- Raw hex colors, arbitrary `tracking-[...em]`, `text-white` on dark sections, and missing `active:scale-[0.97]` feedback have been aligned across `admin/*`, `warehouse`, `dashboard/logistics`, `dashboard/listings/new/all-in-one`, `journal/*`, `order/[id]`, and `sell-sections`.
- Direct `framer-motion` imports replaced with `@/components/motion` primitives where applicable (`warehouse`, `dashboard/logistics`, `dashboard/listings/new/all-in-one`).
- Mobile shots include the bottom tab-bar safe area (`main { padding-bottom: 72px }`).
- PDP mobile shot includes the bottom bid sheet safe area (`has-mobile-bid-sheet { padding-bottom: 180px }`).
- Recommended next step: manual visual pass on the screenshots for any alignment/color regressions not caught by the automated capture.
