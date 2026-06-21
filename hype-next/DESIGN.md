# HYPE — Design System

> **Product:** India's first live auction marketplace for hype culture (sneakers, streetwear, collectibles, luxury goods).
> **Tagline:** Bid. Win. Repeat.
> **Aesthetic:** Warm luxury, cream + sand + ink-black + champagne gold. Sotheby's meets Patek meets Linear.
> **Stack:** Next.js 14 · Tailwind · framer-motion · TypeScript

---

## 1. Visual Theme

Premium auction house, not a marketplace. The interface recedes so the product, the bid, and the countdown carry the narrative. Two operating modes:

- **Showcase** (home, live auctions, auction detail) — cinematic, full-bleed imagery, one featured lot per moment
- **Transaction** (cart, checkout, dashboard) — denser, more utility, still warm

The hero-metric template, neon tech, generic SaaS cream — all banned. The only "AI slop" to avoid: side-stripe borders, gradient text, identical card grids, modal-as-first-thought.

---

## 2. Color Strategy — Restrained with a Committed Accent

Warm-tinted neutrals carry 70% of the surface. Champagne gold is the only accent, reserved for trust signals (verified, live, eyebrow dots). Live red is functional only (timers, danger).

| Token | Hex | Role |
|---|---|---|
| `ink` | `#0A0908` | Primary text, dark surfaces, buttons |
| `ink-soft` | `#161310` | Header, dashboard chrome |
| `ink-muted` | `#6B645A` | Secondary copy |
| `ink-dim` | `#9A9286` | Tertiary, helper text |
| `cream` | `#F0E9DC` | Card backgrounds |
| `cream-2` | `#FAF7F1` | Page background (default body) |
| `cream-3` | `#E5DCC9` | Alternating section bands |
| `sand` | `#D6C8B4` | Dashboard body |
| `sand-hero` | `#E0D2BC` | Hero warm cast |
| `champagne` | `#E8D5B7` | Highlight surfaces |
| `gold` | `#C09A4E` | Eyebrow dots, verified marks, focus ring |
| `gold-light` | `#E5C988` | Hover state for gold accents |
| `gold-dark` | `#8E6E33` | Bid increment labels |
| `live` | `#D94A34` | LIVE indicator, ending-soon timers |
| `success` | `#15803D` | Bid confirmed, sold |
| `warning` | `#C09A4E` | Reserve not met |
| `error` | `#B91C1C` | Failed bid, removed |
| `line` | `rgba(10,9,8,0.10)` | Default hairline (3 opacity tiers only) |

**Rule:** No pure `#000` or `#fff`. Every neutral is warm-tinted.

---

## 3. Typography

| Family | Usage | Fallback |
|---|---|---|
| Instrument Serif (`font-disp`) | Display headlines, lot titles, italic accents | Georgia, serif |
| Hanken Grotesk (`font-body`) | Body, nav, controls, metadata | system-ui, sans-serif |
| Anton (`font-poster`) | Rare, embossed "HYPE" watermarks | sans-serif |

**Type scale** (4pt base, semantic names):

| Token | Size | Use |
|---|---|---|
| `xs` | 11px | Eyebrow labels, micro metadata |
| `sm` | 13px | Secondary body, nav |
| `base` | 15px | Default body |
| `md` | 17px | Emphasized body |
| `lg` | 20px | Card title, h4 |
| `xl` | 24px | Section h3 |
| `2xl` | 32px | Section h2 |
| `3xl` | 40px | Section h1, large display |
| `4xl` | 56px | Page heading |
| `5xl` | 80px | Hero display |
| `6xl` | 96px | Hero display (clamp max) |

**Tracking** (two values for uppercase + three display values):

| Token | Value | Use |
|---|---|---|
| `eyebrow` | `0.14em` | 10-11px uppercase labels |
| `button` | `0.06em` | CTA button text |
| `tight` | `-0.02em` | Body emphasis |
| `tighter` | `-0.035em` | Display headlines |
| `tightest` | `-0.045em` | Hero display (clamp max) |

**Hierarchy rule:** ≥1.25 size ratio between adjacent levels. Hero display uses Instrument Serif italic for the last word ("Repeat.", "Live", "Sold") to add editorial rhythm.

---

## 4. Spacing & Layout

**Base unit:** 4pt (not 8pt — too coarse for 12px needs).

| Token | Value | Use |
|---|---|---|
| `1` | 4px | Micro gaps |
| `2` | 8px | Tight stack |
| `3` | 12px | Default stack |
| `4` | 16px | Section inner |
| `6` | 24px | Section padding |
| `8` | 32px | Between sections |
| `12` | 48px | Page padding (horizontal) |
| `16` | 64px | Header height |
| `24` | 96px | Major section break |

**Container:** `.wrap` = `max-width: 1280px; margin: 0 auto; padding: 0 48px` (28px on tablet, 20px on mobile).

**Grid:** 6-column for auction cards on desktop, 3 on tablet, 2 on mobile. Use `repeat(auto-fit, minmax(280px, 1fr))` for utility grids.

**Vertical rhythm:** Vary section padding (`py-12 md:py-16 lg:py-20` is forbidden monotony). Mix `py-10`, `py-14`, `py-20`, `py-24` for editorial pacing.

---

## 5. Radius (Strict 4-Tier)

No mixing. Pick one tier per context and stay there.

| Token | Value | Use |
|---|---|---|
| `sm` | 8px | Tags, small chips, timer numbers |
| `md` | 12px | Cards, inputs, buttons, lot cards |
| `lg` | 20px | Hero overlays, glass panels |
| `full` | 9999px | Pills, avatar, circular controls |

**Buttons:** All CTAs use `rounded-full` (capsule geometry is brand signature).

---

## 6. Elevation & Shadows

Chromatic, warm-tinted. Subtle by default.

| Token | Value | Use |
|---|---|---|
| `sm` | `0 1px 2px rgba(10,9,8,0.04)` | Default card lift |
| `md` | `0 4px 16px -2px rgba(10,9,8,0.06), 0 1px 2px rgba(10,9,8,0.04)` | Hover state |
| `lg` | `0 16px 40px -8px rgba(10,9,8,0.10), 0 4px 12px -2px rgba(10,9,8,0.05)` | Featured card |
| `xl` | `0 32px 80px -16px rgba(10,9,8,0.16), 0 8px 24px -4px rgba(10,9,8,0.06)` | Modal, overlay |
| `glass` | `0 8px 32px rgba(10,9,8,0.04)` | Frosted glass panels |
| `gold` | `0 4px 16px -2px rgba(192,154,78,0.15)` | Hover on gold-accented elements |

**Glass utility** (`.glass`): `background: rgba(250,247,241,0.55); backdrop-filter: blur(24px) saturate(140%); border: 1px solid rgba(255,248,235,0.5)`.

**Rule:** If you can clearly see the shadow, it's too strong.

---

## 7. Motion

**Easing:** `cubic-bezier(0.23, 1, 0.32, 1)` for all UI transitions. Ease-out, no bounce, no elastic.

**Durations:**

| Token | Value | Use |
|---|---|---|
| `fast` | 0.15s | Hover, focus, color shifts |
| `base` | 0.3s | Default UI transition |
| `slow` | 0.5s | Page reveal, card swap |
| `slower` | 1.0s | Hero entrance |

**Reduced motion:** All animations collapse to `duration: 0.01ms` when `prefers-reduced-motion: reduce`.

**Forbidden:** Animating CSS layout properties (`width`, `height`, `top`, `left`). Use `transform` and `opacity` only.

---

## 8. Component Vocabulary

| Component | Style | Notes |
|---|---|---|
| **Button (primary)** | `bg-ink text-cream-2 rounded-full h-12 px-6` | Button-in-button: arrow inside a circle at the end |
| **Button (ghost)** | `border border-ink/15 bg-cream-2/50 backdrop-blur-sm` | Fades to `bg-cream-2/80` on hover |
| **Tag (LIVE)** | `bg-live text-white rounded-full px-2.5 py-1` | White ping animation on the dot |
| **Lot card** | `border border-line/40 bg-cream-2 rounded-md p-7` | Hover: `border-gold/30` + `shadow-lg` |
| **Glass panel** | `.glass` utility | Used for hero lot card overlay, modals |
| **Hairline** | `bg-line/40 h-px` or warm-tinted gradient | 3 opacity tiers only (soft, DEFAULT, strong) |
| **Eyebrow** | `text-[10px] uppercase tracking-eyebrow text-gold-dark` | Often paired with a gold dot |
| **Live badge** | White dot with ping animation + "LIVE" label | Used sparingly, only for live lots |

---

## 9. Layout Patterns

### Hero (home)
- Full viewport (`calc(100dvh - 64px)`)
- One product image fills the screen
- Headline "Bid. Win. Repeat." overlapped on the left
- Lot card (frosted glass) overlapped on the right
- Warm cream veil on left/right edges for text legibility
- Grain texture (`bg-grain`) for editorial feel

### Stat / Editorial line
- Replace the banned hero-metric template with a single editorial line
- Example: "247 lots · 12 live · 18% premium · Mumbai · Tokyo" with "The market decides." signature

### Auction grid
- 6 cols desktop, 3 tablet, 2 mobile
- Card aspect ratio: 4/3 (showcase) or 1/1 (thumb)
- Card content: image + brand + name + current bid + closes-in

### How-it-works
- 3 steps in a row, 40px icon circles, 32px numbers
- Connected by hairlines, not arrows
- Editorial typography, not infographic style

---

## 10. Absolute Bans

- Side-stripe borders (`border-left`/`border-right` > 1px as colored accents)
- Gradient text (`background-clip: text` with gradient)
- Glassmorphism as a default (only the hero lot card and modals)
- The hero-metric template (4 big numbers + small labels)
- Identical card grids (vary card density, some wide some narrow)
- Modals as first thought (exhaust inline / progressive disclosure first)
- Auto-rotation carousels (user-controlled only)
- Pure `#000` or pure `#fff` (always warm-tinted)
- Em dashes in copy (use commas, periods, colons, semicolons, parens)

---

## 11. Breakpoints

| Name | Width | Notes |
|---|---|---|
| Mobile | ≤640px | Single column, stacked nav, simplified cards |
| Tablet | 641–1023px | 2-3 column grids, condensed controls |
| Desktop | 1024–1240px | Full retail layouts |
| Desktop Wide | 1241–1440px | Marketing hero expansion |
| Large Desktop | 1441px+ | Maximum chapter breathing room |

**Touch targets:** 44px minimum. Buttons visually smaller use `::before` pseudo-element to expand hit area.

---

## 12. Accessibility

- `prefers-reduced-motion` — all animations collapse to 0.01ms
- Focus visible — gold outline (`#C09A4E`) with 2px offset
- Color contrast — all text meets WCAG AA on its background
- Screen reader — `aria-label` on icon-only buttons, `aria-live="polite"` on timers
- Keyboard — all interactive elements reachable via Tab, Enter activates
- Skip-to-content link on every page

---

## 13. Anti-References

- No StockX / GOAT neon tech aesthetic
- No generic SaaS cream + blue
- No "AI workflow tool" editorial typography
- No "fintech" navy + gold
- No "crypto" neon on black

**Reference brands (positive):** Christie's, Sotheby's, Aēsop, Hermès, Apple, Linear, Arc browser, Vercel dashboard, Stripe Press.
