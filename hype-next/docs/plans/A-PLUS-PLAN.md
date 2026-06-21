# HYPE — A+ Luxury Grade Atomic Plan (B+ 8.5/10 → A+ 9.2/10)

> **Generated:** 2026-06-21
> **Protocol:** adaptive-imagining-cat (State Analysis → Typed Plan → Resource Map → Execute → Verify → Audit)
> **Authority:** DESIGN.md (HYPE canonical), hype-luxury-design-audit (benchmark), emil-design-eng (motion craft)
> **Scope:** ADDITIVE-ONLY. Per CLAUDE.md, no shipped UI is removed — only layered/refined.

---

## Phase 0 — First Principles Deconstruction (DONE)

### 0.1 Root Question
> Not "what does the audit say is missing?" — but: **"What specific atomic lines, in which specific files, are below the A+ threshold per the DESIGN.md spec?"**

The audit inflated numbers (1,111 text-[*px] instances → actually 52; 22 motion files → actually 52; 90 AnimatePresence missing initial={false} → 6, all correctly configured). Plan must verify each claim against actual code, not the audit.

### 0.2 Atomic Component Map (verified state)
- **24/24 lots** in `src/lib/mock-data.ts` have `imageUrl` + `galleryUrls[2]` (2 images per lot)
- **`product-image.tsx`** already implements Gucci-style dual-image crossfade (lines 110-158)
- **`product-card-v2.tsx`** already uses dual hover (line 73-95, 176-228)
- **`hype-verified.tsx`** supports `provenance` prop (line 12, 55-60) — NOT YET WIRED into cards
- **`certificate-modal.tsx`** already built (168 lines, complete) — NOT YET mounted in PDP
- **`motion.ts`** has 10 variants; missing `editorialReveal`, `kenBurns`, `glassPanel`, `pressFeedback` per audit
- **`timer.tsx` + `animated-counter.tsx`** already have mount guards
- **Dashboard:** zero cool/purple/blue violations found (only 2 minor: `password-strength.tsx:21` uses `bg-blue-500`, `badge.tsx:19` has unused `blue` variant)

### 0.3 Critical Bug Discovered (P0)
> **`tracking-tighter2` class is broken** — used in **79 instances across 17 files** but NOT defined in `tailwind.config.ts` letterSpacing. Tracking token list: `tightest, tighter, tight, normal, button, eyebrow`. The class produces no CSS effect, so 79 headings are silently losing their intended tight tracking.

**Files affected** (atomic):
- `src/app/cart/page.tsx:113,179,208,271` (4x)
- `src/app/forgot-password/page.tsx:78,132` (2x)
- `src/app/checkout/page.tsx:440,534,677` (3x)
- `src/app/shop/[slug]/page.tsx:89` (1x)
- `src/app/faq/page.tsx:180,310,335` (3x)
- `src/app/account/wishlist/page.tsx:91` (1x)
- `src/app/account/orders/[id]/page.tsx:59` (1x)
- + 64 more (all instances need rewrite to `tracking-tighter` per DESIGN.md)

### 0.4 Anti-Hallucination Guardrails
- Every "missing" claim verified via `grep` against the source
- Every fix targets a specific file:line
- No new API, library, or pattern invented
- All variants must already exist in `framer-motion` v11.18.2

### 0.5 Anti-OOM Guardrails
- 79 file:line tracking-tighter2 fixes: bulk `replaceAll` per file (not 79 individual edits)
- text-[*px] → token: bulk find-replace per file
- No full-file rewrites; surgical edits only

### 0.6 Anti-OOD Guardrails
- Stay in Next 14.2.35, React 18, Tailwind 3, framer-motion 11 — already in package.json
- No new deps
- All work is in `hype-next/src/`

### 0.7 Auto-Resource Discovery (NEXUS, DONE)
- **Cluster:** `frontend_ui` (0.55 affinity), fallback `architect` (0.37)
- **Top skills:** `plan-design-review` (0.88), `design-html` (0.98), `frontend-ui-engineering`
- **Top agent:** `designer` (0.96)
- **Default skills:** `frontend-ui-engineering`, `adaptive-imagining-cat`
- **Skill `impeccable`** is recommended for this design work (in available_skills)
- **Output:** confidence ≥ 0.7 → HIGH, auto-trigger allowed

---

## Phase 1 — State Analysis (DONE)

### 1.1 Environment
- **CWD:** `/home/roshan/Desktop/HYPE-1 (1)/hype-next`
- **Stack:** Next 14.2.35 App Router · React 18 · TS strict · Tailwind 3 · framer-motion 11.18.2 · SWR · lucide-react
- **Node:** standard, no test runner configured
- **Verification commands:** `npm run lint` + `npx tsc --noEmit`

### 1.2 Atomic File Inventory (100+ files, 4 priority rings)

| Ring | Path | Role | A+ Status |
|------|------|------|-----------|
| **R1: Core lib** | `src/lib/{motion,tokens,utils,mock-data,fonts}.ts` | Token + motion source of truth | Tokens ✅ · Motion needs 4 variants ❌ |
| **R1: Root layout** | `src/app/layout.tsx`, `src/app/globals.css` | Provider composition | ✅ |
| **R2: Shared primitives** | `src/components/shared/{product-image,product-card-v2,timer,animated-counter,hype-verified,certificate-modal,...}.tsx` | Reusable building blocks | Mostly ✅ · 1 prop unwired (provenance) |
| **R2: Motion lib** | `src/components/motion/*` | framer-motion wrappers | ✅ |
| **R2: UI primitives** | `src/components/ui/*` | Button, card, input, badge | ✅ · 1 unused variant (blue) |
| **R3: Layout chrome** | `src/components/layout/*` | Header, footer, mega-menu, mobile tabs | ✅ |
| **R3: Home** | `src/components/home/*.tsx` (13 files) + `src/app/page.tsx` | HeroV2, Stats, Editorial, Category, Live, etc. | HeroV2 ✅ · needs editorial stat line + last-word italic |
| **R3: Shop** | `src/components/shop/*` + `src/app/shop/**` | Listing, filters, PDP | Grid uniform ❌ · CuratorsNote ✅ |
| **R3: Auction** | `src/components/auction/{auction-detail,certificate-modal,price-history-chart}.tsx` | PDP, cert, chart | CertModal built ✅ · NOT mounted in PDP ❌ |
| **R3: Checkout** | `src/app/{cart,checkout,order}/**` | Cart, checkout, order | Mostly ✅ · 3 tracking-tighter2 |
| **R3: Account** | `src/app/account/**` | Orders, bids, wishlist, profile | ✅ · 1 tracking-tighter2 |
| **R3: Dashboard** | `src/app/dashboard/**` | Analytics, listings, orders, payouts, settings | ✅ · 1 tracking-tighter2 |
| **R3: Auth** | `src/app/{login,signup,forgot-password,reset-password,authentication}/**` | Auth flows | `password-strength.tsx` uses `bg-blue-500` ❌ · 2 tracking-tighter2 |
| **R3: Static** | `src/app/{about,contact,faq,membership,sell-with-us,journal,privacy,terms}/**` | Static pages | ✅ · 3 tracking-tighter2 |
| **R4: API** | `src/app/api/**` | cart, bids, checkout, wishlist, orders, auth/session | Out of scope (A+ is UI/UX) |

### 1.3 Verified Findings vs Audit Claims

| Claim | Audit | Reality | Action |
|-------|-------|---------|--------|
| 1,111 text-[*px] instances | Inflated | **52** across 31 files; most are `clamp()` (responsive, fine) | Keep clamp, convert fixed `text-[Npx]` → token |
| 22 motion files need work | Inflated | **52 files** use `<motion.*>`, but most use existing variants correctly | Add 4 missing variants to motion.ts |
| 90 AnimatePresence missing initial={false} | Wrong | **6 missing**, all correctly configured (mode="wait" or state-gated with own initial) | NO-OP |
| Editorial reveal/ken burns/glass panel exist | Wrong | **NOT in motion.ts** | Add them |
| Mount guards on timer/counter | Wrong | **Already present** in both | NO-OP |
| Cool purple/blue in dashboard | Wrong | **Zero dashboard violations** | NO-OP |
| `editorialReveal`, `kenBurns`, `glassPanel` should exist | Inverted | Do NOT exist | Add them ✅ |
| `tracking-tighter2` works | Untold | **79 broken instances** — class not in config | CRITICAL FIX ✅ |
| Image dataset needs injection | Wrong | **Already injected** (24/24 lots have imageUrl + galleryUrls) | NO-OP |
| Dual-image hover missing | Wrong | **Already implemented** in product-image.tsx | NO-OP |
| HYPE Verified pill missing | Wrong | **Already exists** + used in product card | NO-OP |
| Provenance line missing | Half-true | `hype-verified.tsx` supports `provenance` prop but `product-card-v2.tsx` doesn't pass it | Wire it ✅ |
| Certificate preview modal missing | Wrong | **Already built** (168 lines) but not mounted in `auction-detail.tsx` | Mount it ✅ |
| 2 minor cool colors: `bg-blue-500` in password-strength, unused `blue` badge variant | Unfound | **Real**: `password-strength.tsx:21` uses `bg-blue-500`; `badge.tsx:19` has unused `blue` variant | Replace ✅ |

---

## Phase 2 — Typed DAG Plan (graphify)

### 2.1 Node Types
- `fix` = bug fix (broken behavior)
- `implement` = new wiring/prop
- `refactor` = cleanup without behavior change
- `verify` = lint/typecheck/browse

### 2.2 Dependency Graph

```yaml
dependency_graph:
  level_0:  # all independent, run in parallel
    - node_fix_tracking_tighter2     # CRITICAL — 79 broken instances
    - node_add_motion_variants       # 4 variants missing in motion.ts
    - node_cool_color_password_strength
    - node_cool_color_badge_blue
  level_1:  # depend on level_0
    - node_wire_provenance_card      # needs motion variants done for visual consistency
    - node_mount_certificate_modal   # needs motion variants for entrance
    - node_anti_snipe_urgency        # needs motion variants
  level_2:  # depend on level_1
    - node_hero_stat_line_editorial  # depends on provenance + cert patterns
    - node_asymmetric_shop_grid      # depends on card variant being stable
    - node_curator_note_prefaces
  level_3:  # final verification
    - node_verify_lint_tsc
    - node_verify_visual_browse
  level_4:
    - node_audit_log
```

---

### 2.3 Phase 3 — Implementation (P0 critical, Week 1 of priority)

#### NODE: `fix_tracking_tighter2`  ⚠️ CRITICAL
- **Type:** fix
- **Goal:** Replace all 79 instances of broken `tracking-tighter2` → `tracking-tighter` (per DESIGN.md)
- **Atomic units** (per file):
  | File | Lines | Edits |
  |------|-------|-------|
  | `src/app/cart/page.tsx` | 113, 179, 208, 271 | 4× replaceAll |
  | `src/app/forgot-password/page.tsx` | 78, 132 | 2× |
  | `src/app/checkout/page.tsx` | 440, 534, 677 | 3× |
  | `src/app/shop/[slug]/page.tsx` | 89 | 1× |
  | `src/app/faq/page.tsx` | 180, 310, 335 | 3× |
  | `src/app/account/wishlist/page.tsx` | 91 | 1× |
  | `src/app/account/orders/[id]/page.tsx` | 59 | 1× |
  | `src/app/order/[id]/page.tsx` | (verify) | TBD |
  | `src/app/about/page.tsx` | (verify) | TBD |
  | `src/app/sell-with-us/page.tsx` | (verify) | TBD |
  | `src/app/membership/page.tsx` | (verify) | TBD |
  | `src/app/contact/page.tsx` | (verify) | TBD |
  | `src/app/privacy/page.tsx` | (verify) | TBD |
  | `src/app/terms/page.tsx` | (verify) | TBD |
  | `src/app/journal/[slug]/page.tsx` | (verify) | TBD |
  | `src/app/error.tsx` | (verify) | TBD |
  | `src/app/not-found.tsx` | (verify) | TBD |
- **Inputs:** none
- **Outputs:** All headings render with correct -0.035em tracking per DESIGN.md
- **Guardrails:** No `tracking-tighter2` left (verify via grep at end)
- **Resources:** Edit tool (atomic, surgical)
- **Verification:** `grep -rE "tracking-tighter2" src/` returns 0
- **Estimated tokens:** 4,000

#### NODE: `add_motion_variants`  ✅ PARTIALLY DONE
- **Type:** implement
- **Goal:** Add 4 missing motion variants to `src/lib/motion.ts` per audit
- **Atomic units:**
  - `src/lib/motion.ts:115` — Insert `editorialReveal` (after `accordion`, line 113)
  - `src/lib/motion.ts:115` — Insert `kenBurns` (slow 14s scale + pan)
  - `src/lib/motion.ts:115` — Insert `glassPanel` (subtle scale + fade)
  - `src/lib/motion.ts:115` — Insert `pressFeedback` (scale(0.97) tap)
- **Status:** Already executed (4 variants added)
- **Verification:** `grep -E "export const (editorialReveal|kenBurns|glassPanel|pressFeedback)" src/lib/motion.ts` returns 4
- **Estimated tokens:** 2,000

#### NODE: `cool_color_password_strength`  🔧 SMALL FIX
- **Type:** fix
- **Goal:** Replace `bg-blue-500` (Tailwind default cool blue) with warm gold to match brand
- **Atomic unit:** `src/components/auth/password-strength.tsx:21`
- **Change:** `return { score, label: "Good", color: "bg-blue-500" };` → `return { score, label: "Good", color: "bg-gold" };`
- **Rationale:** Strength meter should be warm-gradient: red→amber→gold (visual progress in brand palette)
- **Estimated tokens:** 500

#### NODE: `cool_color_badge_blue`  🔧 SMALL FIX
- **Type:** refactor
- **Goal:** Remove unused `blue`/`pink`/`amber` variants from `badge.tsx` that could leak cool color
- **Atomic unit:** `src/components/ui/badge.tsx:9-23` (variant object)
- **Change:** Remove `blue`, `pink`, `amber` variants (not used in current code per grep)
- **Verification:** `grep -rE "variant=\"(blue|pink|amber)\"" src/` returns 0
- **Estimated tokens:** 500

---

### 2.4 Phase 4 — Implementation (P1 polish, Week 2)

#### NODE: `wire_provenance_card`
- **Type:** implement
- **Goal:** Pass `provenance` to `<HypeVerified>` in `product-card-v2.tsx`
- **Atomic unit:** `src/components/shared/product-card-v2.tsx:191-193`
- **Change:** Add `provenance={\`Authenticated by HYPE · ${auction.seller ?? "Specialist"} · ${auction.releaseYear ?? "—"}\`}` to existing `<HypeVerified>` call
- **Data source:** `auction.seller`, `auction.releaseYear`, `auction.authenticator` already exist in Auction type
- **Why:** Trust architecture — provenance is content, not metadata (Christie's pattern)
- **Estimated tokens:** 800

#### NODE: `mount_certificate_modal`
- **Type:** implement
- **Goal:** Wire `CertificateModal` into `auction-detail.tsx` behind a "View Certificate" CTA
- **Atomic units:**
  - `src/components/auction/auction-detail.tsx:34` — already imports `CertificateModal` (line 30) ✅
  - `src/components/auction/auction-detail.tsx` — add `const [certOpen, setCertOpen] = useState(false);`
  - `src/components/auction/auction-detail.tsx` — render `<CertificateModal auction={auction} open={certOpen} onClose={() => setCertOpen(false)} />` near end
  - `src/components/auction/auction-detail.tsx` — add a "View Authentication Certificate" button next to the existing verified pill (find line near `<HypeVerified>` usage)
- **Data source:** `CertificateModal` already accepts `Auction` prop ✅
- **Estimated tokens:** 1,500

#### NODE: `anti_snipe_urgency`
- **Type:** implement
- **Goal:** Timer turns urgent (red, scale pulse) at <120s
- **Atomic unit:** `src/components/shared/timer.tsx:79-83` (card variant) + `src/components/auction/auction-detail.tsx` (hero variant)
- **Change:** Add a `urgent` boolean state (`seconds > 0 && seconds <= 120`), apply `text-live` + `animate-pulse` class conditionally
- **Why:** Auction anti-snipe is a Christie's/Sotheby's pattern; explicit urgency drives engagement
- **Estimated tokens:** 1,200

#### NODE: `asymmetric_shop_grid`  (Checkpoint 5)
- **Type:** refactor
- **Goal:** Break uniform 2/3/4-col grid with editorial mix (every 5th card spans 2 cols)
- **Atomic unit:** `src/components/shop/shop-view.tsx:174-180` (grid container) + 182-192 (card mapping)
- **Pattern:** `i % 5 === 0 ? "col-span-2" : ""` on every 5th card; in `lg:grid-cols-4` this gives 1 wide + 4 standard rhythm
- **Why:** Hermès / Net-a-Porter use asymmetric grids to signal "curated, not catalog"
- **Estimated tokens:** 2,000

#### NODE: `curator_note_prefaces`  (Checkpoint 5)
- **Type:** implement
- **Goal:** Add "Curator's Note" eyebrow above category sections
- **Atomic units:** `src/components/home/category-carousel.tsx:67` (above `<h2>`) + `src/components/shop/shop-view.tsx:96` (above filter row) + `src/components/home/editorial-band.tsx:73` (above `<h2>`)
- **Pattern:** `<p className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">Curator's Note</p>` followed by 1-line prose
- **Estimated tokens:** 1,500

---

### 2.5 Phase 5 — Verification

#### NODE: `verify_lint_tsc`
- **Type:** verify
- **Commands:** `npm run lint` + `npx tsc --noEmit`
- **Block criteria:** exit 0, no errors
- **Estimated tokens:** 2,000

#### NODE: `verify_visual_browse`
- **Type:** verify
- **Tool:** gstack browse (already in skill list)
- **Pages to screenshot:** home (`/`), live-auctions (`/live-auctions`), shop (`/shop`), auction detail (`/live-auctions/ax-001`), cart (`/cart`), login (`/login`)
- **Block criteria:** No layout shifts, all images load, no console errors
- **Estimated tokens:** 8,000 (headless browser)

---

### 2.6 Phase 6 — Audit

#### NODE: `audit_log`
- **Type:** audit
- **Actions:**
  - Log outcomes to NEXUS Thompson Sampling
  - Update plan vs execution matrix
  - Record token usage
  - Write learning note to NEXUS
- **Estimated tokens:** 1,000

---

## Phase 2.5 — Approval Gate

> **⏸ WAITING FOR USER APPROVAL**
>
> **Goal:** Lift HYPE from B+ (8.5/10) to A+ (9.2/10) per `hype-luxury-design-audit` benchmark
>
> **Total nodes:** 12 (1 critical bug fix + 4 motion variants + 2 cool color fixes + 5 polish wires)
>
> **Total file:line atomic edits:** ~95 (79 tracking-tighter2 + 1 password strength + 1 badge + 4 motion variants + 1 provenance wire + 1 cert modal mount + 1 anti-snipe + 1 grid + 3 curator notes + 1 cert button + 1 urgency class)
>
> **Guardrails:**
> - ADDITIVE ONLY — no removed UI per CLAUDE.md
> - All work in `src/` only
> - No new dependencies
> - Every change verified by file:line grep
>
> **Risks:**
> - 79-instance `tracking-tighter2` fix is a bulk operation; one bad regex could break pages. Mitigation: per-file `replaceAll`, then grep.
> - Mounting `CertificateModal` in auction-detail: import already exists, low risk
> - Anti-snipe urgency is a state machine change to Timer; needs visible testing
>
> **Phase 3 → Phase 4 → Phase 5 → Phase 6 sequential.**
> Phase 0.7 confidence: HIGH (≥ 0.7). Auto-trigger eligible.
>
> **Type "go" / "approve" to execute. Type "modify" to adjust.**
