# UI/UX Page And Component Audit

Date: 2026-06-21

Scope: `src/app` pages, shared layout, product, auction, auth, account, dashboard, admin, and motion/UI primitives. This is a code-level UI/UX audit, not a final visual QA pass in a browser.

## Executive Summary

The project builds and lints cleanly, and the core visual language is already consistent: premium typography, restrained commerce palette, strong cards, clear CTAs, and good use of product imagery. Production readiness risks are now mostly in UX architecture, accessibility semantics, mobile density, mock-state behavior, and bundle size.

Highest-priority issues:

1. Several large pages are fully client components where only small islands need state. This increases JS, hydration work, and console/runtime risk.
2. Checkout, auth, account, and profile pages use custom button-based checkbox/radio controls in places where native inputs would improve accessibility and form behavior.
3. Product detail routes are the heaviest routes: `/shop/[slug]` is about 315 kB first-load JS and `/live-auctions/[slug]` is about 305 kB.
4. Dashboard analytics/payouts include Recharts in route bundles, producing high first-load JS for dashboard pages.
5. Many flows are convincing demos but still mock-driven: checkout order data, auth errors, profile saves, cart state, warehouse/admin actions.
6. Motion is generally polished, but frequently used controls still rely on broad `transition-all`, hover translation, and Framer Motion wrappers that can feel heavy on dense operational screens.

## Verification Snapshot

- `npm run lint`: passed.
- `npm run build`: passed.
- Build generated 161 static pages.
- Notable first-load JS:
  - `/shop/[slug]`: 315 kB
  - `/live-auctions/[slug]`: 305 kB
  - `/dashboard/analytics`: 267 kB
  - `/dashboard/payouts`: 258 kB
  - `/`: 190 kB
  - `/checkout`: 187 kB
  - `/cart`: 186 kB

## Systemic Component Findings

| Area | Before | After | Why |
| --- | --- | --- | --- |
| Client boundaries | Full pages marked `"use client"` for form or tab state | Keep pages/server shells as Server Components and move state into smaller client components | Less hydration, better page performance, fewer browser-only failure points |
| Form controls | Custom `button role="checkbox"` and button-style radio selectors | Use native `input type="checkbox"` / `input type="radio"` visually hidden with styled labels | Better keyboard, screen reader, browser validation, and form submit semantics |
| Dense operational UI | Repeated hover shadow and translate effects on dashboard cards | Reduce hover motion on tables/settings; keep feedback to color/border/pressed states | Dashboards are repeated-use tools and should feel calm and fast |
| Motion properties | Many `transition-all` and Framer Motion enter wrappers | Transition exact properties and reserve Framer Motion for interactions needing orchestration | Avoid accidental layout animation and reduce main-thread work |
| Product cards | Whole cards link to detail while CTA text says action such as Add to Bag / Place Bid | Make card primary link explicit and make quick actions real buttons | Avoid misleading action labels and improve conversion clarity |
| Header/search | Header depends on several client hooks and event-based search focus | Keep header shell stable, isolate search/account/cart islands | Header appears on nearly every page, so hydration cost compounds |
| Mobile nav | Bottom tab bar plus sticky header plus category nav can compress vertical space | Audit mobile viewport spacing route by route and add bottom padding where CTAs sit near the tab bar | Prevent CTA occlusion and crowded first viewport |
| Mock actions | Buttons show "coming soon" toasts or local-only mutations | Disable unavailable actions or route to real forms/API states | Prevent production users from thinking data was saved |

## Page-By-Page Audit

| Page | Primary Files | Status | Main UI/UX Issues | Recommended Fix |
| --- | --- | --- | --- | --- |
| Home `/` | `src/app/page.tsx`, `components/home/*` | Good visual direction | Many home sections create a long marketing stack; first-load JS is 190 kB | Lazy load below-fold interactive sections and ensure the first viewport has one clear primary action |
| Shop `/shop` | `src/app/shop/page.tsx`, `components/shop/shop-view.tsx` | Strong merchandising page | Dense header + quick links + subcategory rail can push actual products down | Keep filters/search visible earlier; collapse secondary editorial modules on mobile |
| Product `/shop/[slug]` | `src/app/shop/[slug]/page.tsx`, `components/shop/product-detail.tsx` | Good PDP structure | 315 kB first-load JS; product detail is a large client island | Split gallery, size guide, pincode, recommendations, and recently viewed into lazy client islands |
| Live Auctions `/live-auctions` | `src/app/live-auctions/page.tsx`, `live-auctions-view.tsx` | Clear auction entry | Client filtering/sorting likely owns most interaction | Keep list shell server-rendered and hydrate only filters/sort |
| Auction Detail `/live-auctions/[slug]` | `src/app/live-auctions/[slug]/page.tsx`, `components/auction/*` | Rich detail page | 305 kB first-load JS; bid panel, chart, comparable sales, modal all ship together | Dynamically import charts, certificate modal, comparable sales, and recently viewed |
| Cart `/cart` | `src/app/cart/page.tsx` | Good empty/filled states | Local mock cart only; item count event uses item length, not quantity; full page client-rendered | Server-render cart shell; move quantity/remove to cart client component backed by API/store |
| Checkout `/checkout` | `src/app/checkout/page.tsx` | Complete visual checkout | 843-line client page; custom address/payment selectors; mock redirect; many states in one component | Split into address, payment, summary, add-address modal; use native radios and real form submission/API states |
| Order Confirmation `/order/[id]` | `src/app/order/[id]/page.tsx` | Clear confirmation | Static mock order content for any ID | Fetch real order by ID and add unavailable/error state |
| Login `/login` | `src/app/login/page.tsx`, `components/auth/*` | Clean auth UI | Always returns invalid credentials; custom checkbox | Use server action/API auth; native checkbox; add field-level error `aria-describedby` |
| Signup `/signup` | `src/app/signup/page.tsx`, `otp-modal.tsx` | Strong validation experience | Full page client; custom terms checkbox; OTP is local-only | Extract signup form client island and wire OTP to backend |
| Forgot Password `/forgot-password` | `src/app/forgot-password/page.tsx` | Likely adequate | Similar auth mock-state risk | Add real submission state, success state, resend cooldown |
| Reset Password `/reset-password` | `src/app/reset-password/page.tsx` | Detailed form | 282-line client page for token/password state | Validate token server-side; isolate password form |
| Authentication `/authentication` | `src/app/authentication/page.tsx` | Rich trust page | 324-line page may be more marketing than task-driven | Make verification CTA and process steps immediately scannable |
| Account Profile `/account/profile` | `src/app/account/profile/page.tsx` | Comprehensive settings | 407-line client component; many "coming soon" toast actions; custom tab buttons need tab semantics | Use `role="tablist"`/`tab`; split sections; wire actions or mark unavailable |
| Account Orders `/account/orders` | `src/app/account/orders/page.tsx` | Good account list | Mock order data; likely client-heavy | Server-render list, add empty/loading/error states backed by data |
| Account Order Detail `/account/orders/[id]` | `src/app/account/orders/[id]/page.tsx` | Useful tracking view | Mock order detail for any ID | Fetch real order and handle not found |
| Account Wishlist `/account/wishlist` | `src/app/account/wishlist/page.tsx` | Simple useful page | Needs persistent wishlist integration | Use real wishlist API/store and optimistic removal |
| Account Bids `/account/bids` | `src/app/account/bids/page.tsx` | Useful bidder summary | Mock state/actions | Add live status, outbid CTA, and empty state |
| Dashboard redirect `/dashboard` | `src/app/dashboard/page.tsx` | Minimal | 5-line redirect/static page is fine | Ensure route behavior matches seller auth rules |
| Dashboard Listings `/dashboard/listings` | `src/app/dashboard/listings/page.tsx` | Feature-rich | 450-line page; table/cards likely dense client state | Extract filters/table/actions; add bulk-action accessibility |
| New Listing Landing | `dashboard/listings/new/page.tsx` | Clear start | Mostly static | Ensure CTA order matches seller workflow priority |
| Listing Details | `dashboard/listings/new/details/page.tsx` | Good form route | Needs validation and persistence | Use native form semantics and server action/API save |
| Listing Condition | `dashboard/listings/new/condition/page.tsx` | Good guided step | Custom option cards need radio semantics | Use radio inputs in cards |
| Listing Size | `dashboard/listings/new/size/page.tsx` | Detailed | Same option-card semantic risk | Use radio/combobox semantics and validation |
| Listing Photos | `dashboard/listings/new/photos/page.tsx` | Strong upload UX visually | 322-line page; likely local-only upload | Add drag/drop keyboard fallback, file errors, progress, and real upload handling |
| Listing Pricing | `dashboard/listings/new/pricing/page.tsx` | Useful pricing logic | 401-line page; financial inputs need precision | Add input constraints, fee transparency, validation, and persisted draft state |
| Listing Review | `dashboard/listings/new/review/page.tsx` | Good final step | Needs real submit/publish flow | Add confirmation/error state and publish result |
| Listing All-In-One | `dashboard/listings/new/all-in-one/page.tsx` | Convenient | 459-line client page duplicates step flow complexity | Choose either wizard or all-in-one as primary; avoid maintaining both as separate logic |
| Dashboard Orders | `dashboard/orders/page.tsx` | Good operational surface | 420-line page; repeated dashboard hover effects | Reduce motion, add table semantics, real status transitions |
| Dashboard Analytics | `dashboard/analytics/page.tsx` | Visually rich | 267 kB first-load due to charts; skeleton always appears after delay even on static data | Dynamic import charts and remove fake loading once real data exists |
| Dashboard Payouts | `dashboard/payouts/page.tsx` | Good finance dashboard | 258 kB first-load likely chart/client cost | Lazy load charts/export controls and add real payout states |
| Dashboard Settings | `dashboard/settings/page.tsx` | Comprehensive | 770-line client page, largest dashboard page | Split into settings sections, native form controls, server-backed saves |
| Dashboard Logistics | `dashboard/logistics/page.tsx` | Useful ops route | Clipboard and logistics actions need permission/error states | Add copy success/failure feedback and real shipment state |
| Admin Home | `admin/page.tsx` | Good overview | Mock admin metrics | Add real role gate and data loading/error states |
| Admin Catalog | `admin/catalog/page.tsx` | Useful inventory UI | Needs production table/action semantics | Add filters, row actions, keyboard focus, real mutations |
| Admin Analytics | `admin/analytics/page.tsx` | Adequate | Same chart/bundle concerns | Lazy load chart widgets |
| Admin Onboarding | `admin/onboarding/page.tsx` | Adequate | Mock review actions | Add status transitions and audit log |
| Admin Disputes | `admin/disputes/page.tsx` | Adequate | Needs severity/status clarity | Add clear triage states and SLA indicators |
| Admin Settings | `admin/settings/page.tsx` | Adequate | Settings need persistence and validation | Split forms and wire save states |
| Warehouse `/warehouse` | `src/app/warehouse/page.tsx` | Large ops surface | 460-line client page; print action only; likely missing role/data boundaries | Split scan, queue, detail, print label; add keyboard scanner flow and API states |
| About `/about` | `src/app/about/page.tsx` | Strong editorial | 260 lines for static content | Can remain static; reduce client dependencies if any |
| Contact `/contact` | `src/app/contact/page.tsx` | Good support page | Form likely mock-only | Wire submission, error, success, and `aria-live` |
| FAQ `/faq` | `src/app/faq/page.tsx` | Rich FAQ | 425-line client page; accordion motion and search all in one | Split search/accordion client island; use semantic disclosure pattern |
| Privacy `/privacy` | `src/app/privacy/page.tsx` | Static | Good candidate for server-only content | Keep static and add last-updated metadata |
| Terms `/terms` | `src/app/terms/page.tsx` | Static | Good candidate for server-only content | Keep static and add legal review date |
| Sell With Us `/sell-with-us` | `src/app/sell-with-us/page.tsx` | Simple | Only 37 lines, likely component-driven | Ensure primary seller CTA is visible above fold |
| Brands `/brands` | `src/app/brands/page.tsx` | Good browse entry | Needs search/filter if brand list grows | Add alphabet/filter only when data grows |
| Brand Detail `/brands/[slug]` | `src/app/brands/[slug]/page.tsx` | Good detail page | Needs product filtering consistency with shop | Reuse shop card/filter primitives |
| Journal `/journal` | `src/app/journal/page.tsx` | Editorial | Static, fine | Add tags/category filtering if content grows |
| Journal Detail `/journal/[slug]` | `src/app/journal/[slug]/page.tsx` | Good article shape | Needs related commerce CTA balance | Add product links without overpowering reading |
| Membership `/membership` | `src/app/membership/page.tsx` | Good pricing/membership page | Needs plan comparison clarity and real signup flow | Add current-plan state and CTA routing |
| Specialists `/specialists` | `src/app/specialists/page.tsx` | Good trust/support page | Needs booking action integration | Wire booking/contact CTA |
| 404 / Error | `not-found.tsx`, `error.tsx`, shared error components | Good recovery surfaces | Error logging is now dev-only in edited files | Add production reporting service before launch |

## Immediate Production Fix Queue

P0:

- Convert checkout address/payment controls to native radio inputs and split checkout into smaller components.
- Split heavy PDP routes with `next/dynamic` for charts, certificate modal, comparable sales, and below-fold widgets.
- Replace mock "save", "publish", "login", "checkout", and "admin action" flows with disabled states or real API-backed states before public production.
- Add role/auth checks on dashboard, admin, and warehouse routes beyond UI navigation.

P1:

- Reduce dashboard hover/motion density, especially settings, listings, orders, analytics.
- Move chart-heavy dashboard widgets behind dynamic imports.
- Improve form accessibility: `aria-describedby`, native inputs, error summaries, field-level validation.
- Audit mobile spacing with sticky header, category nav, bottom tab bar, and checkout/PDP sticky CTAs.

P2:

- Normalize page section spacing and card radius across shop/account/dashboard.
- Replace repeated page-local UI patterns with shared primitives only after the API/data model stabilizes.
- Add visual regression screenshots for home, shop, PDP, checkout, account profile, dashboard listings, dashboard analytics, admin catalog, warehouse.

## Suggested Refactor Order

1. Checkout page: split and fix semantics first because it is high conversion and currently the largest page.
2. PDP routes: dynamic imports and client-island split because they are the heaviest customer-facing routes.
3. Dashboard chart routes: dynamic import Recharts widgets to lower first-load cost.
4. Account/settings/dashboard forms: native controls and real persistence states.
5. Admin/warehouse: role gates, real action feedback, and operational table semantics.

