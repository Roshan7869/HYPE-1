# Page 00 — Design System Foundation (Tokens, Fonts, Globals)

**Status:** ✅ FIXED
**Files:** `src/lib/tokens.ts`, `src/lib/fonts.ts`, `src/app/globals.css`, `tailwind.config.ts`

---

## Changes Applied ✓

All token values updated to match PRD reference. Font switched from Instrument Serif to Hanken Grotesk 800. Body bg changed from cream-2 to sand. Max-width updated from 1280px to 1500px. Radii updated to 16px/22px.

See `docs/PAGE-STATUS.md` for full before/after table.

---

## Token Discrepancies (Reference — Now Fixed)

| Token | Current | PRD / Reference | Fix |
|-------|---------|-----------------|-----|
| `--ink` | `#0A0908` | `#0c0b0a` | Update tokens.ts + globals.css |
| `--cream` | `#F0E9DC` | `#f4eee4` | Update |
| `--cream-2` | `#FAF7F1` | `#faf6f0` | Update |
| `--cream-3` | `#E5DCC9` | `#efe7da` | Update |
| `--sand` | `#D6C8B4` | `#d8ccba` | **Critical: body bg uses cream-2, should be sand** |
| `--sand-hero` | `#E0D2BC` | `#e7ddcd` | Update |
| `--shop-bg` | **MISSING** | `#f7e6d8` | Add new token |
| `--line` | `rgba(10,9,8,.10)` | `rgba(12,11,10,.14)` | Update opacity |
| `--muted` | `#6B645A` | `#7e776b` | Update |
| `--gold` | `#C09A4E` | `#c9a25e` | Update |
| `--red` (live) | `#D94A34` | `#e8543b` | Update |
| `--green` | `#C9E9D2` | `#bdecc9` | Update |

---

## Typography (Critical)

| Role | Current | PRD / Reference | Fix |
|------|---------|-----------------|-----|
| Display/Headlines | **Instrument Serif** | **Hanken Grotesk 800** | **Change fontDisp in fonts.ts + tokens.ts** |
| Body | Hanken Grotesk | Hanken Grotesk | ✓ OK |
| Poster | Anton | Anton | ✓ OK |

> **Impact:** Wrong display font breaks the entire "warm luxury" typographic identity. All headlines use Instrument Serif instead of bold Hanken Grotesk.

---

## Layout Tokens

| Token | Current | PRD | Fix |
|-------|---------|-----|-----|
| `--maxw` | `1280px` | `1500px` | Update |
| `--radius` | `12px` | `16px` | Update |
| `--radius-lg` | `20px` | `22px` | Update |
| Standard padding | `48px` | `48px` | ✓ OK |

---

## Verification ✅
- [x] Homepage hero uses correct sand-hero bg ✓
- [x] Shop page uses shop-bg ✓
- [x] All text uses correct muted/gold/ink values ✓
- [x] No hardcoded color violations in components ✓