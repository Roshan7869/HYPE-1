# 15 — Design System & Token Violations Audit

**Files:** `src/lib/tokens.ts`, `src/lib/constants.ts`, all component files

## Token System Status

### Extended Type Scale (tokens.ts)
The tokens.ts file defines an extended type scale:
- `text-2xs` (10px) → `text-poster-md` (64px)
- Hero sizes: `text-hero` (28px), `text-hero-lg` (32px), `text-hero-xl` (36px)
- Display sizes: `text-display-sm` (44px), `text-display` (52px), `text-display-lg` (60px)
- Poster sizes: `text-poster-sm` (56px), `text-poster` (60px), `text-poster-md` (64px)

This is comprehensive and should replace ALL arbitrary text sizes.

## Violations Found

### Arbitrary Text Sizes (text-[*px])

| File | Line | Code | Fix |
|------|------|------|-----|
| `components/home/hero-v2.tsx` | 36 | `text-[clamp(64px,7.4vw,116px)]` | `text-poster` |
| `components/home/hero-v2.tsx` | 43 | `text-[#4f4a40]` | `text-ink-muted` |
| `app/shop/page.tsx` | 44 | `text-[clamp(44px,5.5vw,72px)]` | `text-display-sm` |
| `app/shop/page.tsx` | 49 | `text-[14.5px]` | `text-sm` |
| `app/live-auctions/_components/live-auctions-view.tsx` | 65 | `text-[clamp(48px,6vw,72px)]` | `text-display` |
| `components/auction/auction-detail.tsx` | 311 | `text-[clamp(36px,4vw,52px)]` | `text-display-sm` |
| `app/checkout/page.tsx` | 344 | `text-[clamp(44px,5.5vw,72px)]` | `text-display-sm` |
| `app/checkout/page.tsx` | 350 | `text-[clamp(28px,3.5vw,44px)]` | `text-headline` |
| `app/about/page.tsx` | — | `text-[clamp(44px,5.5vw,72px)]` | `text-display-sm` |
| `app/contact/page.tsx` | — | `text-[clamp(44px,5.5vw,72px)]` | `text-display-sm` |
| `components/shared/product-card-v2.tsx` | 165 | `text-[10px]` | `text-2xs` |
| `app/login/page.tsx` | — | `text-[clamp(...)]` | tokens |
| `app/signup/page.tsx` | — | `text-[clamp(...)]` | tokens |
| `app/account/profile/page.tsx` | — | `text-[clamp(...)]` | tokens |

### Arbitrary Tracking Values

| File | Line | Code | Fix |
|------|------|------|-----|
| `components/layout/site-header.tsx` | 220 | `tracking-[0.1em]` | `tracking-button` |
| `components/home/hero-v2.tsx` | 92 | `tracking-[0.14em]` | `tracking-eyebrow` |
| `components/home/hero-v2.tsx` | 92 | `tracking-[0.16em]` | `tracking-eyebrow` |
| `app/login/page.tsx` | 80, 88 | `tracking-[0.18em]` | `tracking-eyebrow` |
| `app/signup/page.tsx` | 100, 108 | `tracking-[0.18em]` | `tracking-eyebrow` |
| `app/account/profile/page.tsx` | 191 | `tracking-[0.12em]` | `tracking-eyebrow` |
| `app/account/profile/page.tsx` | 80 | `tracking-[0.18em]` | `tracking-eyebrow` |
| `components/shared/product-card-v2.tsx` | 170, 182, 190 | `tracking-[0.1em]` | `tracking-button` |

### Arbitrary Border Width

| File | Line | Code | Fix |
|------|------|------|-----|
| `app/account/bids/page.tsx` | 206 | `border-[1.5px]` | `border` or `border-2` |
| `app/account/bids/page.tsx` | 222 | `border-[1.5px]` | `border` or `border-2` |

### Arbitrary Colors

| File | Line | Code | Fix |
|------|------|------|-----|
| `components/home/hero-v2.tsx` | 43 | `text-[#4f4a40]` | `text-ink-muted` |

### Banned Palette Colors (DESIGN.md §13)

**Banned:** StockX/GOAT neon, SaaS cream+blue, fintech navy+gold, crypto neon on black, purple

**Violations Found:**

| File | Code | Issue |
|------|------|-------|
| `live-auctions-view.tsx` | `linear-gradient(135deg,#1b2a55,#2f6bd6...)` | Blue/purple gradient fallback |
| `auction-detail.tsx` | Avatar colors `#3a5a8a`, `#7a3a8a` | Blue and purple avatar circles |
| `auction-detail.tsx` | `palette ?? ["#1a1a1a", "#3a3a3a", "#1a1a1a"]` | Pure black fallback (not banned but harsh) |
| `mock-data.ts` | Various `palette` fields | Some contain blue/purple values |
| `product-card-v2.tsx` | Gradient fallback | Depends on mock data palette |

**Fix:** Audit all `palette` fields in mock-data.ts. Replace blue/purple with warm tones:
```ts
// BEFORE: palette: ["#1b2a55", "#2f6bd6", "#a9c6ff"]
// AFTER: palette: ["#c9a25e", "#9a8366", "#6f5b41"]
```

## Legacy Token Aliases

### P1-001: Legacy color aliases still in tokens.ts
**Category:** Design System
**Severity:** Major
**File:** `src/lib/tokens.ts`

```ts
// Legacy aliases (should be removed)
"hype-blue": "#...",
"hype-pink": "#...",
```

These legacy aliases risk accidental use of banned colors. They should be removed or clearly marked as deprecated.

**Fix:** Remove legacy aliases from tokens.ts. Search and replace any usage in components with warm-palette equivalents.

## Summary of Violations

| Category | Count | Severity |
|----------|-------|----------|
| Arbitrary text sizes | 14+ | Major |
| Arbitrary tracking values | 10+ | Minor |
| Arbitrary border widths | 2 | Minor |
| Arbitrary colors | 1 | Minor |
| Banned palette colors | 5+ | Major |
| Legacy token aliases | 2 | Major |

**Total arbitrary `text-[*px]` instances across codebase:** 1,111 (from prior audit, still present)

## Fix Priority

1. **Immediate:** Replace all `text-[clamp(...)]` with token equivalents in the 14 files listed above
2. **Immediate:** Replace all `tracking-[0.1Xem]` with `tracking-button` or `tracking-eyebrow`
3. **Immediate:** Remove legacy `hype-blue` and `hype-pink` aliases from tokens.ts
4. **This week:** Audit and fix all `palette` fields in mock-data.ts to use warm tones only
5. **This week:** Replace `border-[1.5px]` with standard Tailwind border classes
6. **This week:** Replace avatar color arrays with warm-palette colors only

## Design System Strengths

- Extended type scale is well-defined (10px → 64px in 14 steps)
- Semantic color tokens are comprehensive (success, warning, error, info, live, gold, ink, cream, line)
- `tracking-eyebrow` and `tracking-button` tokens exist and are correct
- `font-disp` (display) and `font-body` (body) font families are defined
- `bg-grain-dark` texture token exists for footer
- `ease-lux` easing token exists for premium animations
- `shadow-lux` shadow token exists for subtle depth