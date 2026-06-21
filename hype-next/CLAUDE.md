# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Next.js dev server (http://localhost:3000)
npm run build    # production build
npm run start    # serve production build
npm run lint     # next lint (eslint-config-next + next/typescript)
npx tsc --noEmit # standalone typecheck (no test runner is configured)
```

No test framework is installed — there are no `test`/`unit` scripts and no `*.test.*` files. Do not invent test commands; if asked to test, use `npm run lint` + `npx tsc --noEmit` as the baseline gate, or scaffold a runner first.

The dev server is sometimes run on a custom port (`nohup npx next dev -p 3030` / `:3001`); match whatever port is already running rather than always assuming 3000.

## Stack

Next.js **14.2.35 App Router** · React 18 · TypeScript (strict) · Tailwind 3 · framer-motion · SWR · lucide-react · recharts · lenis (smooth scroll). `next.config.mjs` transpiles `framer-motion`. Path alias `@/*` → `./src/*`.

## Architecture

### Data layer — this is a mock-backed demo, NOT a real backend
The catalog is hardcoded in `src/lib/mock-data.ts` (`AUCTIONS` array, ~24 lots with Unsplash image URLs + gradient palettes). All read paths resolve against this in-memory array.

Stateful operations (cart, wishlist, bids, checkout, orders, session) persist to a **file-based runtime store** at `.runtime-store/store.json` (gitignored) via `src/lib/runtime-store.ts` — a `"server-only"` module that reads/writes JSON on disk and falls back to an in-memory `Map` when the filesystem is unavailable (serverless). Mutations go through `updateStore(key, fn)` (immutable spread, never mutate in place).

The **only API routes actually implemented** live under `src/app/api/`: `cart`, `cart/[itemId]`, `bids`, `checkout`, `wishlist`, `orders`, `auth/session`. They all import `readStore`/`updateStore` and validate against `AUCTIONS`.

`api-routes.md` describes a much larger aspirational backend (auth/register, /api/auctions, /api/seller, /api/payments, /api/addresses, WebSockets, etc.) **that is not implemented**. Treat `api-routes.md` as a spec wishlist, not reality — verify a route exists in `src/app/api/` before coding against it.

Client data fetching: `useSession()` (`src/hooks/use-session.ts`) hits `/api/auth/session` and returns `{ user, isLoading, isAuthenticated }`. Components consume the session via this hook rather than props. Cart/wishlist counts are reflected through `FloatingCartWishlist` + the mobile tab bar.

### Route structure (`src/app`)
App Router pages: `live-auctions` (listing + `[slug]` PDP), `shop`, `cart`, `checkout`, `order/[id]`, `account/{orders,bids,wishlist,profile}`, `dashboard/{analytics,listings,orders,payouts,settings}`, `login`/`signup`/`authentication`/`forgot-password`/`reset-password`, `membership`, `sell-with-us`, `about`, `contact`, `faq`, `journal/[slug]`, `privacy`, `terms`.

Seller listing creation is a multi-step wizard under `dashboard/listings/new/{details,photos,size,condition,pricing,review,all-in-one}`.

**PDP gotcha:** `src/app/live-auctions/[slug]/page.tsx` sets `export const dynamic = "force-dynamic"`. This is intentional — the PDPs embed client components with timers/effects that break Next 14's static prerender. Do not remove it. `generateStaticParams` + `generateMetadata` still run; pages SSR + hydrate normally.

### Root layout (`src/app/layout.tsx`)
Composes global providers in this order: `SmoothScrollProvider` (lenis) → `ToastProvider` (motion) → `<Suspense><PageTransition>{children}</PageTransition></Suspense>` → `AgentationWrapper` (dev-only overlay from the `agentation` package) → `MobileTabBar` → `FloatingCartWishlist` → `MegaMenuShell` → `PwaRegister`. Fonts are attached as CSS variables on `<html>` (`--font-disp`, `--font-body`, `--font-poster`).

### Component organization (`src/components`)
- `ui/` — primitives (button, card, input, label, badge, separator, textarea, skeleton) using `cn()`.
- `motion/` — framer-motion primitive library with a single barrel `index.ts`. Import from `@/components/motion` (e.g. `MotionCard`, `CountUp`, `Stagger`, `StaggerItem`, `Stepper`, `Modal`, `Tabs`, `Accordion`, `ToastProvider/useToast`, `PageTransition`, `ErrorState`, `EmptyState`, `Skeleton`). Prefer these over hand-rolling motion.
- `layout/` — chrome: `site-header`, `footer`, `mega-menu`, `mobile-tab-bar`, `floating-cart-wishlist`, `account-menu`, `auth-shell`, `breadcrumb`, `sidebar`, `nav-marketplace`, `search-trigger`.
- `auction/`, `shop/`, `checkout/`, `account/`, `dashboard/`, `sell/`, `home/`, `auth/`, `membership/` — feature-scoped.
- `shared/` — cross-cutting: `image-gallery`, `product-image`, `live-badge`, `timer`, `parallax`, `scroll-reveal`, `recently-viewed`, `size-guide`, `status-timeline`, `animated-counter`, `glass-card`, `client-only`.
- `providers/` — `smooth-scroll-provider`.

### Design system
Design tokens are defined in `src/lib/tokens.ts` (`colors`, `radius`, `maxWidths`, `type`, `shadows`) and consumed by `tailwind.config.ts`. **Edit tokens in `tokens.ts`, not in the tailwind config** — the config just maps them. The aesthetic is warm-luxury (cream/sand/ink/champagne gold); full rationale in `DESIGN.md`. Key rules: no pure `#000`/`#fff` (all neutrals are warm-tinted), champagne gold is the only accent (reserved for trust signals: verified/live/eyebrow), live red is functional-only (timers/danger), hairlines use 3 opacity tiers only. Type scale is semantic (`xs…4xl`), 4pt base.

Fonts (`src/lib/fonts.ts`): Instrument Serif (display, local woff2), Hanken Grotesk (body, Google), Anton (poster, local woff2) — referenced via `fontDisp`/`fontBody`/`fontPoster` and `font-disp`/`font-body`/`font-poster` Tailwind families.

### Utilities (`src/lib/utils.ts`)
`cn()` (clsx + tailwind-merge), `formatINR`, `formatNumber`, `formatCompact` (Indian numbering — lakh/crore), `formatTime`, `splitTimer`, `clamp`. Use these for money/time — never hand-roll INR formatting.

### Cart/wishlist event sync
`src/lib/cart-wishlist-events.ts` emits/consumes custom events so the floating badges and tab bar update across navigations without a full refetch.

## Conventions

- **Additive-only UI/UX work.** This project's gap-audit scope is additive — never propose removing shipped UI/UX, only add what's missing. When asked to "improve" a screen, layer new behavior on top rather than rewriting existing surfaces.
- **Immutable updates** — `updateStore` and all store mutations use spread; mirror that pattern in any new state code.
- **Server-only store** — `runtime-store.ts` imports `"server-only"`. Never import it into client components; reach it only from `route.ts` handlers.
- **Motion imports** — pull framer-motion wrappers from `@/components/motion`, not directly from `framer-motion`, when a primitive exists.
- **Prettier** config: double quotes, semis, 2-space, trailing-comma `all`, printWidth 100, with `prettier-plugin-tailwindcss` — match this in edits.