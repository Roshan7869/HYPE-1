# Plan — Checkpoint 0: Foundation Cleanup (C+ → B-)

**Goal:** Standardize HYPE's design-system foundation: remove arbitrary `text-[*px]` classes, replace raw hex colors with tokens, enforce `.wrap` on non-bleed pages, fix the font-token description, and roll out grain texture per `DESIGN.md`.

---

## State Analysis (verified)

| Metric | Count | Notes |
|---|---|---|
| Arbitrary `text-[*px]` classes | **1,470** | across `src/**/*.tsx`, `*.ts`, `*.css` |
| Raw `#hex` usages outside `tokens.ts` | **227** | gradients, inline styles, SVG/Recharts fills |
| `.wrap` usages | 144 | good adoption but uneven on newer pages |
| Custom `px-*` page padding | ~40 | mostly page containers that should use `.wrap` |
| `bg-grain` / `bg-grain-dark` usage | 6 | under-utilized vs. roadmap scope |
| Font mapping | correct | `--font-disp` already points to Hanken Grotesk; `tokens.ts` comment still says Instrument Serif |

**Branch:** `main`  
**Recent commits:** motion wiring across buyer/account/dashboard/auth flows.

---

## Risks

1. **Mass replacement can break dynamic class names** — codemod must only touch literal `text-[Npx]` tokens inside class strings, not arbitrary JS.
2. **Recharts/SVG colors need semantic tokens** — may require adding a small data-viz palette.
3. **Visual regressions are likely** — screenshots before/after required.
4. **Build memory pressure** — production build must run with `NODE_OPTIONS=--max-old-space-size=8192`.

---

## Resource Map

- **Cluster:** `frontend_ui` (NEXUS affinity 0.49, confidence MEDIUM)
- **Skills:** `frontend-ui-engineering`, `design-html`, `careful`
- **Agents:** `designer`
- **Tools:** custom Bash codemod, `Read`/`Edit`, `npx tsc --noEmit`, `npm run lint`, `NODE_OPTIONS=--max-old-space-size=8192 npm run build`, Playwright screenshots

---

## Dependency Graph

```
Level 0 ───┬── L0-T1: Extend type scale + fix font token comment
           ├── L0-T2: Build codemod mapping table for arbitrary text sizes
           ├── L0-T3: Audit raw hex inventory and define hex→token map
           └── L0-T4: Audit `px-*` page containers and define wrap/keep-bleed list

Level 1 ───┬── L1-T1: Run codemod to replace all `text-[*px]` with mapped tokens
           ├── L1-T2: Replace raw hex colors per map (gradients, inline styles, charts, SVG)
           ├── L1-T3: Standardize `.wrap` on public pages; keep full-bleed heroes
           └── L1-T4: Roll out `bg-grain` / `bg-grain-dark` to hero, editorial, about, footer

Level 2 ───┬── L2-T1: Type-check, lint, production build
           ├── L2-T2: Visual QA (home, shop, cart, checkout, about, account/orders, dashboard/analytics)
           └── L2-T3: Update PAGE-STATUS.md + write audit notes
```

---

## Mapping Decisions

### Type-scale additions

Add these named sizes to `src/lib/tokens.ts` and expose them in `tailwind.config.ts`:

| New token | Size | Purpose |
|---|---|---|
| `2xs` | 10px | micro labels, captions |
| `hero` | 28px | hero sub-headlines |
| `hero-md` | 30px | large card headlines |
| `headline` | 36px | section headlines |
| `display-sm` | 44px | display 2 |
| `display` | 48px | display 3 |
| `poster-md` | 64px | mid-poster type |

### Arbitrary `text-[Npx]` → token mapping

| Source | Target | Notes |
|---|---|---|
| 8, 9, 10 | `text-2xs` | 10px token |
| 11 | `text-xs` | exact (11px) |
| 12, 13 | `text-sm` | 13px token |
| 14, 15 | `text-base` | 15px token |
| 16, 17 | `text-md` | 17px token |
| 18, 19 | `text-lg` | 20px token, closest for 19 |
| 20 | `text-lg` | exact |
| 22, 24 | `text-xl` | 24px token |
| 26 | `text-2xl` | 32px token (acceptable jump, low count) |
| 28 | `text-hero` | new token |
| 30 | `text-hero-md` | new token |
| 32 | `text-2xl` | exact |
| 34 | `text-2xl` | nearest |
| 36 | `text-headline` | new token |
| 40 | `text-3xl` | exact (40px) |
| 42 | `text-3xl` | nearest |
| 44 | `text-display-sm` | new token |
| 46 | `text-display-sm` | nearest |
| 48 | `text-display` | new token |
| 56 | `text-4xl` | exact |
| 64 | `text-poster-md` | new token |
| 80 | `text-5xl` | exact |
| 160, 200 | keep `text-[160px]` / `text-[200px]` | poster-only giant type, add explanatory comment |

### Hex → token mapping (representative)

| Hex | Replacement |
|---|---|
| `#E6E4D5`, `#D9D6C5`, `#F2F0E9` | `cream-2` / `sand` tokens (add CSS vars if missing) |
| `#2A2724`, `#1A1815` | `ink-soft` / `ink` |
| `#E5DCC9`, `#FAF7F1` | `cream` / `cream-2` |
| `#9A9286`, `#a39a8c`, `#b8afa0`, `#6f6a60`, `#7a7468` | `ink-muted` / `ink-dim` |
| `#C09A4E` | `gold` / `warning` |
| `#cfc8bb` | `cream-2` at reduced opacity |
| `#3b6cd6`, `#b3403d` (chart) | new semantic data-viz tokens or `info`/`warning` |
| `#0A0908` (theme-color) | `ink-soft` |

---

## Phases

### P0 — Research & State Analysis ✅
Already completed; counts above are verified from the actual codebase.

### P1 — Token + Mapping Design
- Finalize the exact mapping table.
- Decide whether to add a tiny data-viz palette for dashboard charts.
- Produce the wrap/keep-bleed list.

### P2 — Typed DAG Plan (this file)
Done. Dependency graph and mappings above.

### P3 — Implementation (batched by dependency level)

**Level 0 (parallel):**
- `L0-T1` Extend `type.sizes` in `src/lib/tokens.ts` and `tailwind.config.ts`; clean `tokens.ts` header/comment.
- `L0-T2` Create a local codemod script (`/tmp/text-codemod.mjs`) with the mapping table.
- `L0-T3` Build the full hex→token replacement map.
- `L0-T4` Audit `src/app/**/page.tsx` containers and classify as `.wrap` or intentional full-bleed.

**Level 1 (sequential, each depends on Level 0):**
- `L1-T1` Run codemod across `src/` and review diff.
- `L1-T2` Replace raw hex usages per map.
- `L1-T3` Apply `.wrap` to non-bleed pages; remove redundant `px-*`.
- `L1-T4` Add `bg-grain` to hero/editorial/about sections; `bg-grain-dark` already on footer/trending/stay-ahead.

### P4 — Verification
- `npx tsc --noEmit`
- `npm run lint`
- `NODE_OPTIONS=--max-old-space-size=8192 npm run build`
- Playwright screenshots: `/`, `/shop`, `/cart`, `/checkout`, `/about`, `/account/orders`, `/dashboard/analytics`, `/live-auctions/[slug]`
- Confirm zero arbitrary `text-[*px]` (except 160/200 poster) and zero raw hex outside tokens/comments

### P5 — Audit
- Update `docs/PAGE-STATUS.md`.
- Write outcome feedback for used skills/agents via `nexus_log_outcome`.
- Save learning note to project memory.

---

## Approval Gate

Type **"go"** to start autopilot execution of Checkpoint 0.
Type **"modify"** if you want to change the mapping table or scope.
