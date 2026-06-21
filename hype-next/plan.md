# Execution Plan — Seller/Buyer Coexistence + UI Fine-Tune

## Goal
Ship role-aware navigation + consistent spacing across all 34 pages, completing remaining partials.

## Dependency Graph
```
Level 0 ───┬── Add isSeller to session types & mock data
           ├── Fix HeroV2 arbitrary spacing → use scale tokens
           ├── Standardize PDP section spacing
           └── Create SectionShell primitive

Level 1 ───┬── SiteHeader: consume useSession, show role-aware nav
           ├── AccountMenu: consume useSession for real auth state
           ├── MobileTabBar: role-aware tab routing
           ├── Add middleware for route protection
           └── Apply SectionShell to all homepage sections

Level 2 ───┬── Role-based nav link sets (buyer/seller/hybrid)
           ├── Sidebar: remove hardcoded "Verified seller" badge
           └── Logistics dashboard page
```

## Phases

### P3 — Execute Level 0 (parallel batch)
- `L0-T1`: Session — add `isSeller: boolean` to `SessionUser`, mock default, API response
- `L0-T2`: HeroV2 — replace all arbitrary `mt-[26px]`, `mt-[30px]`, `mt-[14px]`, `mt-[22px]`, `gap-[14px]`, `gap-[7px]`, `pt-[60px]`, `text-[19px]`, `text-[50px]`, `text-[40px]`, `text-[34px]` with nearest scale values
- `L0-T3`: PDP — normalize `mt-12`/`mt-6`/`mt-16` to consistent `mt-10`/`mt-6`/`mt-12`
- `L0-T4`: Create `src/components/shared/section-shell.tsx` — wraps sections with consistent `py-16 md:py-20`, heading pattern, eyebrow variant

### P3 — Execute Level 1 (depends on L0)
- `L1-T1`: SiteHeader — import `useSession`, conditional render: Authed→icon button (cart/wishlist/dashboard/account menu); Unauthed→Login/Sign Up; Seller→+Dashboard link in nav
- `L1-T2`: AccountMenu — pass `isAuthenticated` from real session; add role-based menu items
- `L1-T3`: MobileTabBar — add Dashboard tab if seller
- `L1-T4`: Middleware (`src/middleware.ts`) — protect `/dashboard/*`, `/account/*`, `/admin/*`, `/warehouse/*`
- `L1-T5`: Apply SectionShell to all 10 homepage sections

### P3 — Execute Level 2 (depends on L1)
- `L2-T1`: Constants — define `BUYER_NAV_LINKS` / `SELLER_NAV_LINKS` / `HYBRID_NAV_LINKS`
- `L2-T2`: Sidebar — dynamic store name from session, remove hardcoded badges
- `L2-T3`: Logistics — dedicated dashboard page at `/dashboard/logistics` with shipment status table

### P4 — Verification
- `npx tsc --noEmit`
- `npm run lint`

### P5 — Audit
- Update PAGE-STATUS.md with all changes
