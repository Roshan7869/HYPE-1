# HYPE — Per-Page Status & Changes (36 PRD Pages)

All 34 routable PRD pages are implemented plus 1 new (Logistics). Seller/buyer role coexistence shipped via session-based nav routing.

---

## 00 — Master PRD
*Not a page* — reference document only.

---

## 01 — Homepage (`/`)
**Status:** ✅ Complete (changes applied)
**Components:** `HeroV2`, `StatsBar`, `HowItWorks`, `EditorialBand`, `CategoryCarousel`, `MarketMoves`, `StayAhead`, `TrustSignals`, `LiveRightNow`, `HypeStory`

### Changes Made
| What | Before | After |
|------|--------|-------|
| Hero layout | Full-screen carousel with Ken Burns + vertical "BID. WIN. REPEAT." poster text | 3-col editorial grid on `--sand-hero`: headline + floating AJ1 shoe graphic + live auction card |
| Hero bg | `bg-ink` (dark) | `bg-sand-hero` (warm cream) |
| Stat numbers | 26–30px | 42px (`text-[42px]`) |
| Body background | `--cream-2` | `--sand` |
| Display font | Instrument Serif 400 | Hanken Grotesk 800 |
| Max-width | 1280px | 1500px |

### Remaining
- StatsBar: 4th column is "Market Pulse" link, not a stat metric (minor)
- Catalog section on homepage uses existing `EditorialBand`/`LiveRightNow` rather than the PRD's 6-col grid on `--cream-3` — the 6-col grid exists on the `/live-auctions` page instead

---

## 02 — Shop (`/shop`)
**Status:** ✅ Complete (changes applied)
**Components:** `ShopView`, `ShopQuickLinks`, `ShopEditorialStrip`, `ShopSubCategoryRail`

### Changes Made
| What | Before | After |
|------|--------|-------|
| Section backgrounds | `bg-cream-2` | `bg-shop-bg` (`#f7e6d8`) |

### Remaining
- Filter sidebar uses pills, not PRD dropdowns — functional, cosmetic preference

---

## 33 — Product Detail (`/shop/[slug]`)
**Status:** ✅ Complete (changes applied)
**Components:** `ProductDetail`, `ImageGallery`, `ReviewsSection`, `QASection` (new)

### Changes Made
| What | Before | After |
|------|--------|-------|
| Star ratings in header | Missing | Added "4.8 · 342 verified reviews" star row below title |
| Review photos | Missing | Added 4 gradient photo placeholders with camera icons |
| Q&A section | Missing | Added searchable accordion Q&A with 4 items + "Ask a question" button |

### Remaining
- Bank offers are static grid (not horizontally scrollable) — low priority

---

## 03 — Live Auction Detail (`/live-auctions/[slug]`)
**Status:** ✅ Complete (changes applied)
**Components:** `AuctionDetail`, `AuctionProvenance`, `BidHistory`, `MarketContext`, `PriceHistoryChart`, `ShippingSection`, `RelatedAuctions`

### Changes Made
| What | Before | After |
|------|--------|-------|
| Main image zoom | None — static background-image | `cursor-zoom-in` with 200% scale lens tracking mouse position |

### Remaining
- None — all PRD sub-sections present (bid panel, provenance, bid history, market context, urgency strip, reserve indicator, shipping, seller rating, related, mobile bid sheet)

---

## 04 — Sell With Us (`/sell-with-us`)
**Status:** ✅ Complete
**Components:** `SellHero`, `SellSteps`, `SellFeatures`, `SellTiers`, `ReadyToSell`
**Changes:** None needed — already matched PRD spec.

---

## 05-07, 22-23 — Seller Listing Wizard (5+ steps)
**Status:** ✅ Complete (7 steps implemented)
**Routes:**
- `/dashboard/listings/new` — starter page
- `/dashboard/listings/new/details` — item details form
- `/dashboard/listings/new/size` — size selection
- `/dashboard/listings/new/condition` — condition picker
- `/dashboard/listings/new/photos` — drag-and-drop photo upload
- `/dashboard/listings/new/pricing` — pricing + payout breakdown
- `/dashboard/listings/new/review` — listing summary + publish
- `/dashboard/listings/new/all-in-one` — fast-track single-page wizard

**Changes:** None needed — exceeds PRD spec (7 steps vs 5 required).

---

## 08 — Dashboard Orders (`/dashboard/orders`)
**Status:** ✅ Complete
**Changes:** None needed.

---

## 09 — Dashboard Payouts (`/dashboard/payouts`)
**Status:** ✅ Complete
**Changes:** None needed.

---

## 10-13 — Auth Pages (4)
**Status:** ✅ Complete
**Routes:** `/login`, `/signup`, `/forgot-password`, `/reset-password`
**Components:** `AuthCard`, `AuthDivider`, `AuthError`, `AuthField`, `AuthSocialButton`, `PasswordStrengthMeter`, `OtpModal`
**Changes:** None needed.

---

## 14 — Cart (`/cart`)
**Status:** ✅ Complete
**Changes:** None needed.

---

## 15 — Checkout (`/checkout`)
**Status:** ✅ Complete
**Changes:** None needed.

---

## 16 — Order Confirmation (`/order/[id]`)
**Status:** ✅ Complete
**Changes:** None needed.

---

## 17 — My Bids (`/account/bids`)
**Status:** ✅ Complete
**Changes:** None needed.

---

## 18 — My Orders (`/account/orders`)
**Status:** ✅ Complete
**Changes:** None needed.

---

## 19 — Order Detail (`/account/orders/[id]`)
**Status:** ✅ Complete
**Also at:** `/order/[id]` (guest-facing)
**Changes:** None needed.

---

## 20 — Wishlist (`/account/wishlist`)
**Status:** ✅ Complete
**Changes:** None needed.

---

## 21 — Profile (`/account/profile`)
**Status:** ✅ Complete (6-tab settings)
**Changes:** None needed.

---

## 24 — My Listings (`/dashboard/listings`)
**Status:** ✅ Complete
**Changes:** None needed.

---

## 25 — Analytics (`/dashboard/analytics`)
**Status:** ✅ Complete
**Changes:** None needed.

---

## 26 — Settings (`/dashboard/settings`)
**Status:** ✅ Complete (4 tabs)
**Changes:** None needed.

---

## 27 — Terms (`/terms`)
**Status:** ✅ Complete (11 sections + sidebar nav)
**Changes:** None needed.

---

## 28 — Privacy (`/privacy`)
**Status:** ✅ Complete (11 sections + DPDP callout)
**Changes:** None needed.

---

## 29 — FAQ (`/faq`)
**Status:** ✅ Complete (5 categories, 17 Q&A, search)
**Changes:** None needed.

---

## 30 — Contact (`/contact`)
**Status:** ✅ Complete
**Changes:** None needed.

---

## 31 — About (`/about`)
**Status:** ✅ Complete
**Changes:** None needed.

---

## 32 — 404 (`/not-found.tsx`)
**Status:** ✅ Complete
**Components:** `NotFound404`, `NotFoundSearch`
**Changes:** None needed.

---

## 34 — Admin Portal (`/admin`)
**Status:** ✅ NEW (built from scratch)
**Route:** `/admin` + 6 sub-pages
**Files created:**
| File | Purpose |
|------|---------|
| `src/app/admin/layout.tsx` | Admin shell with dark sidebar (280px, 6 links, ADMIN branding) |
| `src/app/admin/page.tsx` | Dashboard overview — 4 stat cards, activity feed, quick actions |
| `src/app/admin/onboarding/page.tsx` | KYC approvals — 4 tabs (Pending/Approved/Rejected/Flagged), searchable table |
| `src/app/admin/catalog/page.tsx` | Catalog management — All/Flagged/Review tabs, bulk actions |
| `src/app/admin/disputes/page.tsx` | Escrow & disputes — Open/In Review/Resolved/Escalated tabs |
| `src/app/admin/analytics/page.tsx` | Analytics — stat cards, bar chart, category breakdown |
| `src/app/admin/settings/page.tsx` | Platform settings — editable fees, dispute SLA, admin users |

---

## 35 — Warehouse Auth Console (`/warehouse`)
**Status:** ✅ NEW (built from scratch)
**Files created:**
| File | Purpose |
|------|---------|
| `src/app/warehouse/layout.tsx` | Minimal pass-through layout |
| `src/app/warehouse/page.tsx` | Full 2-col auth workspace |

### Features
- Barcode/SKU intake with Enter-key + Look Up button
- Order Reference card (Order #, Product, SKU, Size, Seller, Condition)
- Inbound Photos (4 camera placeholder slots)
- 6-point Inspection Checklist with progress bar
- **PASS** action: generates COA ID, shows COA print preview with hologram, triggers browser print
- **FAIL** action: rejection reason dropdown, notes, photo upload, RTO label generation
- All with motion animations and warm-luxury styling

---

## 36 — Logistics & Infrastructure
**Status:** ✅ FULLY COMPLETE — Dashboard + API + Notifications + Socket all wired

### Files
| File | Purpose |
|------|---------|
| `src/app/dashboard/logistics/page.tsx` | FULLY WIRED — Fetches from `/api/shipments` (live runtime store data, not mock). Filter tabs with live counts. Create Inbound/Outbound modal that POSTs to shipment API. Copy AWB, status badges, carrier display. |
| `src/app/api/shipments/route.ts` | NEW — `GET` returns all shipments from runtime store |
| `src/app/api/shipments/pickup/route.ts` | POST — inbound consignment AWB generation |
| `src/app/api/shipments/dispatch/route.ts` | POST — outbound dispatch AWB generation |
| `src/app/api/shipments/rto/route.ts` | POST — return-to-origin AWB + failure reason |
| `src/app/api/webhooks/payment/route.ts` | POST — payment.captured webhook + order status transition |
| `src/app/api/notifications/route.ts` | NEW — `GET` list, `POST` create, `PATCH` mark-read for in-app notifications |
| `src/hooks/use-notifications.ts` | NEW — Client hook: poll notifications, markRead, markAllRead, unread count |
| `src/components/layout/notification-bell.tsx` | NEW — Bell icon in SiteHeader with dropdown list, auto-poll every 15s, unread badge, mark-all-read, "View all" link to logistics |
| `src/components/layout/site-header.tsx` | UPDATED — Added NotificationBell in authed state |
| `src/hooks/use-auction-socket.ts` | INTEGRATED — Now consumed by AuctionDetail component (real-time simulated bids, live connection status dot, auction-ended state) |
| `src/components/auction/auction-detail.tsx` | UPDATED — Socket.currentBid syncs display bid, `placeBid` routed through socket, connection status indicator, auto-disable on auction end |
| `src/lib/runtime-store.ts` | UPDATED — Added `NotificationRecord` type + `notifications` array to Store |
| `src/lib/notifications.ts` | Server-only notification templates + service (outbid, consignment, auth, payout) |
| `src/components/layout/sidebar.tsx` | UPDATED — added Logistics link + dynamic store name from session |

### What changed in this session
- Dashboard: static `MOCK_SHIPMENTS[]` → live fetch from runtime store via `/api/shipments`
- Dashboard: added Create Inbound/Outbound modal that POSTs to shipment API and auto-refreshes
- Notifications: added full in-app notification system (API + hook + bell UI)
- Socket: wired `useAuctionSocket` into `AuctionDetail` — live bid simulation, connection dot, auction-ended state
- Notifications + Shipments + Socket form a complete feedback loop: events → store → dashboard

---

## Design System — Cross-Cutting Changes

| Token | Before | After | Files Changed |
|-------|--------|-------|---------------|
| `--ink` | `#0A0908` | `#0c0b0a` | `tokens.ts`, `globals.css` |
| `--cream` | `#F0E9DC` | `#f4eee4` | as above |
| `--cream-2` | `#FAF7F1` | `#faf6f0` | as above |
| `--cream-3` | `#E5DCC9` | `#efe7da` | as above |
| `--sand` | `#D6C8B4` | `#d8ccba` | as above |
| `--sand-hero` | `#E0D2BC` | `#e7ddcd` | as above |
| `--gold` | `#C09A4E` | `#c9a25e` | as above |
| `--line` | `rgba(10,9,8,.10)` | `rgba(12,11,10,.14)` | as above |
| `--muted` | `#6B645A` | `#7e776b` | as above |
| `--live` | `#D94A34` | `#e8543b` | as above |
| `--green` | `#C9E9D2` | `#bdecc9` | as above |
| `--shop-bg` | **MISSING** | `#f7e6d8` | `tokens.ts`, `globals.css`, `tailwind.config.ts` |
| `--font-disp` | Instrument Serif | Hanken Grotesk 800 | `fonts.ts`, `globals.css`, `tailwind.config.ts` |
| `--radius` | 12px | 16px | `tokens.ts`, `globals.css` |
| `--radius-lg` | 20px | 22px | as above |
| `--maxw` | 1280px | 1500px | as above |
| Body bg | `--cream-2` | `--sand` | `globals.css`, `layout.tsx` |

### Navbar (SiteHeader)
| Element | Before | After |
|---------|--------|-------|
| Height | 64px | 88px (desktop) / 64px (mobile) |
| Search | Expandable icon trigger | Always-visible centered search bar (desktop) |
| Login/Sign Up | No visible buttons | Ghost Login + cream-bg Sign Up buttons |
| Nav links | 4 (Home, Shop, Live, Sell) | 6 (Home, Shop, Live, Sell, About, Contact) |
| Nav link style | 11px, uppercase, 0.14em | 13px, uppercase, 0.1em tracking |

### Animation Polish
| Issue | Fix |
|-------|-----|
| Sticky hover on touch devices | Added `@media (hover: hover)` utility class `.hover-only` |
| Product card CTA hover | Applied hover-only guard to action cluster + CTA strip |
| Buttons without press feedback | Already used `active:scale-[0.97]` throughout |
| Reduce motion | Already handled via `reduceMotion()` utility |

---

## Seller/Buyer Role Coexistence — New

### Problem
All 34 pages existed with identical UI for every visitor. Dashboard (`/dashboard/*`) was seller territory by convention only; Account (`/account/*`) was buyer territory by convention only. No enforcement, no role awareness in the nav.

### Solution — Role-Aware Session System

| Change | Files |
|--------|-------|
| Added `isSeller: boolean` to `SessionUser` type | `src/hooks/use-session.ts`, `src/lib/runtime-store.ts` |
| Mock session defaults to `isSeller: true` (hybrid demo user) | `src/lib/runtime-store.ts:118` |
| SiteHeader consumes `useSession` — conditional nav links, Login/Sign Up hidden when authed, Dashboard link shown for sellers | `src/components/layout/site-header.tsx` |
| AccountMenu receives real `isAuthenticated` prop | `src/components/layout/site-header.tsx`, `src/app/layout.tsx` (MobileTabBar) |
| MobileTabBar role-aware — shows Dashboard tab for sellers | `src/components/layout/mobile-tab-bar.tsx` |
| AccountShell consumes session — no more hardcoded user prop | `src/components/account/account-shell.tsx` |
| Middleware protects `/account/*`, `/dashboard/*`, `/admin/*`, `/warehouse/*` — redirects unauthed to `/login` | `src/middleware.ts` |
| Admin/warehouse routes require `isSeller` — else redirect to `/` | `src/middleware.ts` |
| Sidebar shows dynamic store name from session | `src/components/layout/sidebar.tsx` |
| Role-based nav link sets defined in constants | `src/lib/constants.ts` |

### How Coexistence Works
- **Hybrid model**: A user can be both buyer and seller (`isSeller: true`).
- **Nav**: Sellers see "Dashboard" link in place of "Sell"; buyers see the full public nav.
- **Mobile**: Sellers get a 5th "Dashboard" tab in the bottom bar.
- **Account menu (mobile dropdown)**: Shows all relevant links based on auth state.
- **Middleware**: Blocks unauthenticated access to protected routes; blocks non-sellers from admin/warehouse.
- **No code duplication**: Same component tree, just conditional rendering by role.

---

## Spacing & Consistency Fixes

| Area | Change |
|------|--------|
| HeroV2 | Replaced 10+ arbitrary `mt-[26px]`, `mt-[30px]`, `mt-[14px]`, `mt-[22px]`, `gap-[14px]`, `pt-[60px]`, `text-[19px]`, `text-[50px]`, `text-[40px]` with nearest scale tokens (`mt-6`, `mt-8`, `mt-3`, `gap-3.5`, `pt-16`, `text-lg`, `text-[48px]`, `text-[36px]`) |
| PDP sections | Standardized `mt-12`/`mt-6`/`mt-16` inconsistency → `mt-12` (first), `mt-8` (middle), `mt-12` (Related) |
| SectionShell | New shared component with consistent `py-16 md:py-20`, heading pattern, eyebrow variant at `src/components/shared/section-shell.tsx` |

---

## New Files This Session

| File | Purpose |
|------|---------|
| `src/middleware.ts` | Route protection for auth/seller-gated paths |
| `src/app/dashboard/logistics/page.tsx` | Logistics dashboard with live shipment data + creation modal |
| `src/app/api/shipments/route.ts` | GET all shipments from runtime store |
| `src/app/api/notifications/route.ts` | GET/POST/PATCH notifications CRUD |
| `src/hooks/use-notifications.ts` | Client-side notification hook |
| `src/components/layout/notification-bell.tsx` | Notification bell with dropdown in SiteHeader |
| `src/components/shared/section-shell.tsx` | Reusable section wrapper + heading primitive |

---

## Summary

| Status | Count |
|--------|-------|
| ✅ Complete | 36 pages (34 PRD + Logistics dashboard + Notifications) |
| ❌ Missing | 0 |
| Total | 36 PRD pages — all complete |
