# HYPE — Master Implementation Plan

> **Sources**: [[GAP-ANALYSIS]] + [[hype-next-impeccable-audit]] + [[hype-prd-vs-shipped-gaps]] + [[hype-next-design-playbook]] + [[ecommerce-kaari-design-system]] + [[open-design-craft]] + [[open-design-skills]]
> **Benchmarks**: Gucci, Nike, Louis Vuitton, Christie's, Sotheby's, Nykaa Fashion, StockX, GOAT
> **Date**: June 19, 2026
> **Design System Lock**: Palette, typography, nav bar, buttons, tokens are LOCKED per [[hype-prd-vs-shipped-gaps]]. Only additive changes and targeted fixes.

---

## How to Read This Plan

Each task includes:
- **Gap ID** — Links to [[GAP-ANALYSIS]] section
- **Severity** — 🔴 Critical / 🟡 Important / 🟢 Nice-to-Have
- **Files** — Exact file paths to modify
- **Nexus Resources** — Wiki links for design patterns, craft rules, skills
- **Benchmark Reference** — How Christie's/Gucci/StockX do it
- **Implementation** — Concrete steps with code patterns
- **Estimate** — Rough effort level

---

# PHASE 1 — Foundation (Critical Gaps + Existing Audit Fixes)

**Goal**: Fix all P0 design violations, add critical e-commerce functionality, and establish trust signals.

**Total tasks**: 18 tasks | **Impact**: Removes blockers, enables core conversion flows

---

## Sprint 1.1 — Design System Integrity (Fix Existing P0 Violations)

These are the hard violations identified in [[hype-next-impeccable-audit]]. Pure class-name swaps, zero design changes.

### Task 1.1.1 — Kill Pure Black/White in Checkout + Error Pages
**Gap**: [[GAP-ANALYSIS]] §7.3 (Color Usage Inconsistency) + [[hype-next-impeccable-audit]] P0-1
**Severity**: 🔴 Critical
**Nexus Resources**: [[open-design-craft]] → Color: Palette Structure, [[ecommerce-kaari-design-system]] → Brand Color Palette
**Benchmark**: Gucci uses off-black (#1a1a1a) and off-white (#faf9f6), never pure #000/#fff

**Files to fix**:
- `src/app/error.tsx:27,33` — `bg-black` → `bg-ink`, `text-white` → `text-cream-2`
- `src/app/checkout/page.tsx:122,132,151,195,227,272,311,344` — `bg-white` → `bg-cream-2`, `text-white` → `text-cream-2`

**Pattern**:
```bash
# Find all violations
grep -rEn "(bg-black|bg-white|text-black|text-white)" src/app/error.tsx src/app/checkout/page.tsx

# Swap: bg-white → bg-cream-2, text-white → text-cream-2, bg-black → bg-ink
# Exception: bg-white on bg-ink overlays is intentional (keep those)
```

**Effort**: 15 min | **Risk**: Near-zero

### Task 1.1.2 — Remove Side-Stripe Border on Privacy Page
**Gap**: [[GAP-ANALYSIS]] §7.3 + [[hype-next-impeccable-audit]] P0-2
**Severity**: 🔴 Critical
**Nexus Resources**: [[open-design-craft]] → Anti-AI-Slop Sin #5 (colored left-border accent)

**File**: `src/app/privacy/page.tsx:62`

**Current**:
```tsx
<div className="rounded-r-lg border-l-4 border-green-600 bg-green-50 p-5">
```

**Fix** — Replace with full hairline + cream paper-mist treatment (matching `MarketMoves.tsx:9` pattern):
```tsx
<div className="rounded-lg border border-line/60 bg-cream-3/60 p-5">
  <div className="flex items-start gap-3">
    <ShieldCheck className="h-5 w-5 text-hype-green-ink flex-none mt-0.5" />
    <div>
      <h3 className="font-semibold text-ink">Data Protection & DPDP Act, 2023</h3>
      ...
    </div>
  </div>
</div>
```

**Effort**: 5 min

### Task 1.1.3 — Kill Tailwind Default Gradients in Cart/Account/Dashboard
**Gap**: [[GAP-ANALYSIS]] §7.3 + [[hype-next-impeccable-audit]] P0-3
**Severity**: 🔴 Critical
**Nexus Resources**: [[open-design-craft]] → Anti-AI-Slop Sin #2 (two-stop trust gradient), [[ecommerce-kaari-design-system]] → Brand Color Palette
**Benchmark**: StockX uses solid gray placeholders, never Tailwind stone gradients

**Files to fix** (~27 instances):
- `src/app/cart/page.tsx:42,53,64,201` — `bg-gradient-to-br from-stone-X to-stone-Y`
- `src/app/account/wishlist/page.tsx:80,116`
- `src/app/account/bids/page.tsx:129`
- `src/app/account/orders/[id]/page.tsx:97`
- `src/app/account/orders/page.tsx:184`
- `src/app/account/profile/page.tsx:332` — `from-ink to-zinc-800`
- `src/app/order/[id]/page.tsx:75`
- `src/app/dashboard/analytics/page.tsx:339`
- `src/app/dashboard/settings/page.tsx:527,609,611` — amber/sunset gradients
- `src/app/dashboard/listings/page.tsx:283`
- `src/app/dashboard/listings/new/photos/page.tsx:173`
- `src/app/checkout/page.tsx:236`

**Fix pattern** — Three options per instance:
1. Product placeholders: `bg-cream-3` flat fill with typographic initial
2. Highlight items: `bg-gold/10` with gold accent
3. Avatars: Use brand initials on `bg-champagne` or `bg-sand`

**Example swap**:
```tsx
// ❌ Before: Generic Tailwind stone gradient
<div className="rounded-xl bg-gradient-to-br from-stone-200 to-stone-400" />

// ✅ After: Warm-cream flat fill with brand initial
<div className="rounded-xl bg-cream-3 flex items-center justify-center">
  <span className="font-disp text-[44px] text-ink-muted">{product.brand[0]}</span>
</div>
```

**Effort**: 1 hr | **Risk**: Low (visual only)

### Task 1.1.4 — Break Identical Card Grid in Checkout Payment Options
**Gap**: [[GAP-ANALYSIS]] §7.3 + [[hype-next-impeccable-audit]] P0-4
**Severity**: 🔴 Critical
**Nexus Resources**: [[open-design-craft]] → Anti-AI-Slop Sin (identical card grids), [[ecommerce-kaari-shop-page]] → Layout patterns
**Benchmark**: Christie's uses expandable accordion rows for payment methods, not boxed cards

**File**: `src/app/checkout/page.tsx:132-200`

**Fix** — Replace 3-4 identical payment tiles with `MarketMoves.tsx` pattern (horizontal text rows with hairline dividers) or a single expanded panel + collapsed rows.

**Effort**: 30 min

---

## Sprint 1.2 — Header & Navigation Essentials

### Task 1.2.1 — Add Cart + Wishlist Icons to Header
**Gap**: [[GAP-ANALYSIS]] §2.2 (Missing Header Icons)
**Severity**: 🔴 Critical
**Nexus Resources**: [[hype-next-design-playbook]] → Components already defined, [[ecommerce-kaari-mobile-patterns]] → Sticky elements
**Benchmark**: All benchmarked sites have Cart + Wishlist in header with count badges

**File**: `src/components/layout/site-header.tsx`

**Add after SearchTrigger**:
```tsx
import { ShoppingCart, Heart } from "lucide-react";

// In the header actions div, after SearchTrigger:
<Link href="/cart" className="relative flex h-9 w-9 items-center justify-center rounded-full transition-all duration-200 hover:bg-line-light/30">
  <ShoppingCart className="h-4 w-4 text-cream-2/70" />
  {cartCount > 0 && (
    <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-hype-red text-[9px] font-bold text-cream-2">
      {cartCount}
    </span>
  )}
</Link>
<Link href="/account/wishlist" className="relative flex h-9 w-9 items-center justify-center rounded-full transition-all duration-200 hover:bg-line-light/30">
  <Heart className="h-4 w-4 text-cream-2/70" />
  {wishlistCount > 0 && (
    <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-gold text-[9px] font-bold text-ink">
      {wishlistCount}
    </span>
  )}
</Link>
```

**Effort**: 20 min | **Dependency**: Cart/wishlist state management

### Task 1.2.2 — Build Mega-Menu for Categories
**Gap**: [[GAP-ANALYSIS]] §2.1 (No Mega-Menu)
**Severity**: 🔴 Critical
**Nexus Resources**: [[ecommerce-kaari-shop-page]] → Dynamic categories from DB, [[open-design-craft]] → State Coverage
**Benchmark**: Nike mega-nav with Men/Women/Kids + subcategories; Nykaa full mega-menu

**File**: `src/components/layout/site-header.tsx` (modify nav link rendering)

**Pattern** — On hover of "Shop" or "Live Auctions", show a dropdown panel:
```tsx
// Mega-menu panel (appears on hover of Shop/Live Auctions nav link)
<div className="absolute top-full left-0 z-50 w-full border-t border-line-light/40 bg-ink/98 backdrop-blur-md">
  <div className="wrap grid grid-cols-4 gap-8 py-8">
    {/* Column 1: Categories */}
    <div>
      <span className="eyebrow text-[10px] text-cream-2/40">Categories</span>
      <div className="mt-3 flex flex-col gap-2">
        {CATEGORIES.map(cat => (
          <Link href={`/shop?category=${cat.slug}`}
            className="group flex items-center gap-2 text-[13px] text-cream-2/70 hover:text-cream-2">
            <cat.icon className="h-4 w-4 text-gold/60" />
            {cat.label}
          </Link>
        ))}
      </div>
    </div>
    {/* Column 2: Top Brands */}
    <div>
      <span className="eyebrow text-[10px] text-cream-2/40">Top Brands</span>
      <div className="mt-3 grid grid-cols-2 gap-1">
        {TOP_BRANDS.map(brand => (
          <Link href={`/shop?brand=${brand}`}
            className="text-[12px] text-cream-2/55 hover:text-cream-2 px-2 py-1 rounded">
            {brand}
          </Link>
        ))}
      </div>
    </div>
    {/* Column 3: Quick Links */}
    <div>
      <span className="eyebrow text-[10px] text-cream-2/40">Quick Links</span>
      <div className="mt-3 flex flex-col gap-2">
        <Link href="/shop?price=lt_25000" className="text-[13px] text-cream-2/70 hover:text-cream-2">Under ₹25K</Link>
        <Link href="/shop?price=lt_50000" className="text-[13px] text-cream-2/70 hover:text-cream-2">Under ₹50K</Link>
        <Link href="/live-auctions?status=live" className="text-[13px] text-gold-dark hover:text-gold">
          <span className="inline-flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-hype-red animate-pulse" /> Live Now</span>
        </Link>
      </div>
    </div>
    {/* Column 4: Featured lot image */}
    <div className="relative overflow-hidden rounded-md">
      <div className="aspect-[3/4] bg-cream-3" style={{ backgroundImage: `url(${featuredLot.imageUrl})` }} />
      <div className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-ink/80 to-transparent">
        <p className="font-disp text-[14px] text-cream-2">{featuredLot.name}</p>
        <p className="text-[10px] text-gold">{formatINR(featuredLot.currentBid)}</p>
      </div>
    </div>
  </div>
</div>
```

**Effort**: 1.5 hr | **Risk**: Medium (needs hover state management)

### Task 1.2.3 — Add Breadcrumb Navigation
**Gap**: [[GAP-ANALYSIS]] §2.3 (No Breadcrumb Navigation)
**Severity**: 🟡 Important
**Nexus Resources**: [[ecommerce-kaari-shop-page]] → URL search params patterns
**Benchmark**: All benchmarked sites use breadcrumbs on product/category pages

**Note**: `src/components/layout/breadcrumb.tsx` already exists. Wire it into:
- `src/app/live-auctions/[slug]/page.tsx`
- `src/app/shop/page.tsx`
- `src/app/account/*/page.tsx`
- `src/app/dashboard/*/page.tsx`

**Pattern**:
```tsx
<Breadcrumb items={[
  { label: "Home", href: "/" },
  { label: "Sneakers", href: "/shop?category=sneakers" },
  { label: "Jordan", href: "/shop?brand=Jordan" },
  { label: product.name },
]} />
```

**Effort**: 30 min (wire into 6-8 pages)

---

## Sprint 1.3 — Product Detail Page Essentials

### Task 1.3.1 — Build Image Gallery with Zoom
**Gap**: [[GAP-ANALYSIS]] §4.1 (Missing Image Gallery/Zoom)
**Severity**: 🔴 Critical
**Nexus Resources**: [[open-design-craft]] → Accessibility Baseline, [[open-design-skills]] → `saas-landing` (gallery patterns)
**Benchmark**: Gucci has 5-8 high-res images with click-to-zoom; Christie's has zoom + multiple angles

**File**: New `src/components/shared/image-gallery.tsx`

**Implementation**:
```tsx
"use client";
import { useState } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { cn } from "@/lib/utils";

export function ImageGallery({ images, productName }: { images: string[]; productName: string }) {
  const [active, setActive] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  return (
    <div className="relative">
      {/* Main image */}
      <div className="relative aspect-[4/5] overflow-hidden rounded-md border border-line/40 bg-cream-3 cursor-zoom-in"
           onClick={() => setZoomed(true)}>
        <img src={images[active]} alt={`${productName} - view ${active + 1}`}
             className="h-full w-full object-cover transition-transform duration-500 hover:scale-105" />
        <ZoomIn className="absolute bottom-3 right-3 h-5 w-5 text-ink/40" />
      </div>

      {/* Thumbnail strip */}
      {images.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto scrollbar-hide">
          {images.map((img, i) => (
            <button key={i} onClick={() => setActive(i)}
              className={cn("h-16 w-16 flex-none overflow-hidden rounded border-2 transition-all",
                i === active ? "border-gold" : "border-line/40 hover:border-line")}>
              <img src={img} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}

      {/* Zoom modal */}
      {zoomed && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/90 backdrop-blur-sm"
             onClick={() => setZoomed(false)}>
          <button onClick={() => setZoomed(false)} className="absolute top-6 right-6 text-cream-2">
            <X className="h-6 w-6" />
          </button>
          <img src={images[active]} alt={`${productName} zoomed`}
               className="max-h-[90vh] max-w-[90vw] object-contain" />
          {/* Nav arrows */}
          {images.length > 1 && (
            <>
              <button onClick={(e) => { e.stopPropagation(); setActive((a) => Math.max(0, a - 1)); }}
                className="absolute left-4 rounded-full bg-cream-2/90 p-2">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button onClick={(e) => { e.stopPropagation(); setActive((a) => Math.min(images.length - 1, a + 1)); }}
                className="absolute right-4 rounded-full bg-cream-2/90 p-2">
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
```

**Effort**: 1 hr | **Dependency**: Multiple product images per lot

### Task 1.3.2 — Add Size Guide Modal
**Gap**: [[GAP-ANALYSIS]] §4.2 (No Size Guide)
**Severity**: 🔴 Critical
**Nexus Resources**: [[ecommerce-kaari-design-system]] → Typography patterns
**Benchmark**: Nike has a comprehensive size chart modal; all footwear sites require this

**File**: New `src/components/shared/size-guide.tsx`

**Implementation** — Modal with size conversion table (US/UK/EU/CM):
```tsx
// Trigger button on PDP:
<button onClick={() => setOpen(true)}
  className="text-[11px] uppercase tracking-eyebrow text-ink-muted underline underline-offset-2 hover:text-ink">
  Size Guide
</button>

// Modal content:
<div className="space-y-4">
  <h3 className="font-disp text-[20px] text-ink">Size Guide</h3>
  <div className="flex gap-2">
    {["Sneakers", "Apparel"].map(tab => (
      <button key={tab} className={cn("px-3 py-1 rounded-full text-[10px] uppercase tracking-eyebrow",
        active === tab ? "bg-ink text-cream-2" : "bg-cream-3 text-ink-muted")}>
        {tab}
      </button>
    ))}
  </div>
  <table className="w-full text-[12px]">
    <thead><tr className="border-b border-line/60 text-ink-muted">
      <th className="py-2 text-left">US</th><th>UK</th><th>EU</th><th>CM</th>
    </tr></thead>
    <tbody>{SIZE_DATA.map(row => (
      <tr key={row.us} className="border-b border-line/30 text-ink">
        <td className="py-2">{row.us}</td><td>{row.uk}</td><td>{row.eu}</td><td>{row.cm}</td>
      </tr>
    ))}</tbody>
  </table>
  <p className="text-[11px] text-ink-dim italic">Fits true to size. If between sizes, size up.</p>
</div>
```

**Effort**: 45 min

### Task 1.3.3 — Add Related Products Carousel
**Gap**: [[GAP-ANALYSIS]] §4.4 (Missing Related Products)
**Severity**: 🔴 Critical
**Nexus Resources**: [[ecommerce-kaari-shop-page]] → Product grid patterns, [[hype-prd-vs-shipped-gaps]] → P0-4 (Provenance section)
**Benchmark**: Gucci shows "More Like This" carousel at bottom of every PDP; Christie's shows "Related Lots"

**Note**: `getRelatedAuctions()` helper already exists in `src/lib/mock-data.ts`. Wire it into the PDP.

**File**: `src/components/auction/auction-detail.tsx` (add at bottom, before footer)

```tsx
// Add a "More Like This" section:
<section className="mt-12 border-t border-line/60 pt-10">
  <h3 className="font-disp text-[24px] text-ink">More Like This</h3>
  <div className="mt-5 grid grid-cols-2 md:grid-cols-4 gap-3">
    {getRelatedAuctions(currentAuction.id).map(auction => (
      <ProductCard key={auction.id} auction={auction} view="grid" />
    ))}
  </div>
</section>
```

**Effort**: 20 min

### Task 1.3.4 — Add Recently Viewed Items
**Gap**: [[GAP-ANALYSIS]] §1.3 (Missing Recently Viewed) + §4 (Product Listing)
**Severity**: 🔴 Critical
**Nexus Resources**: [[ecommerce-kaari-mobile-patterns]] → Horizontally scrollable pills
**Benchmark**: Gucci, LV, Nike all show recently viewed at bottom of homepage and PDP

**File**: New `src/components/shared/recently-viewed.tsx`

**Implementation** — localStorage-based tracker + horizontal scroll section:
```tsx
// Hook to track viewed items
export function useRecentlyViewed() {
  const addViewed = (id: string) => {
    const stored = JSON.parse(localStorage.getItem("hype-recently-viewed") || "[]");
    const updated = [id, ...stored.filter((x: string) => x !== id)].slice(0, 12);
    localStorage.setItem("hype-recently-viewed", JSON.stringify(updated));
  };
  const getViewed = () => JSON.parse(localStorage.getItem("hype-recently-viewed") || "[]");
  return { addViewed, getViewed };
}

// Component: horizontal scroll carousel
export function RecentlyViewed({ auctions }: { auctions: Auction[] }) {
  if (auctions.length === 0) return null;
  return (
    <section className="mt-12 border-t border-line/60 pt-10">
      <h3 className="font-disp text-[22px] text-ink">Recently Viewed</h3>
      <div className="mt-5 flex gap-3 overflow-x-auto scrollbar-hide pb-2">
        {auctions.map(a => (
          <div key={a.id} className="w-[200px] flex-none">
            <ProductCard auction={a} view="grid" />
          </div>
        ))}
      </div>
    </section>
  );
}
```

**Wire into**:
- `src/app/page.tsx` (bottom of homepage)
- `src/app/live-auctions/[slug]/page.tsx` (bottom of PDP)
- `src/app/shop/page.tsx` (top of shop page)

**Effort**: 45 min

### Task 1.3.5 — Add Return Policy Visibility on PDP
**Gap**: [[GAP-ANALYSIS]] §4.6 (Missing Return Policy)
**Severity**: 🟡 Important
**Nexus Resources**: [[hype-prd-vs-shipped-gaps]] → P2 microcopy additions
**Benchmark**: Luxury e-commerce best practice — return policy must be visible on PDP

**File**: `src/components/auction/auction-detail.tsx` (near bid button)

**Add**:
```tsx
<div className="mt-4 flex items-center gap-2 text-[11px] text-ink-muted">
  <ShieldCheck className="h-3.5 w-3.5 text-gold" />
  <span>Free returns within 7 days of delivery</span>
  <Link href="/terms" className="underline underline-offset-2 hover:text-ink">Read policy</Link>
</div>
```

**Effort**: 5 min

---

## Sprint 1.4 — Authentication & Trust Foundation

### Task 1.4.1 — Create Authentication Process Page
**Gap**: [[GAP-ANALYSIS]] §6.4 (Missing Authentication Page)
**Severity**: 🔴 Critical
**Nexus Resources**: [[open-design-skills]] → `blog-post` (long-form layout), [[open-design-craft]] → Typography Hierarchy Editorial
**Benchmark**: GOAT has a dedicated authentication page with photos and step-by-step process; StockX shows verification process

**File**: New `src/app/authentication/page.tsx`

**Structure**:
1. Hero: "Every item. Verified by humans." (serif display, warm cream bg)
2. 4-step process with photos:
   - Step 1: Item arrives at HYPE Mumbai facility
   - Step 2: Physical inspection by specialist (photos of authenticator)
   - Step 3: Technology verification (UV light, stitching analysis, etc.)
   - Step 4: HYPE seal + certificate issued
3. Meet the team: Photos + bios of authenticators
4. Technology section: Methods used (UV, stitching analysis, material testing)
5. Guarantee: "If we miss it, we buy it back."

**Effort**: 1.5 hr (mostly content + layout)

### Task 1.4.2 — Add Trust Signals to Homepage
**Gap**: [[GAP-ANALYSIS]] §11.1 (Missing Trust Signals)
**Severity**: 🔴 Critical
**Nexus Resources**: [[hype-prd-vs-shipped-gaps]] → P1 social proof additions
**Benchmark**: StockX shows "10M+ items sold"; Christie's shows heritage dates; all sites show press logos

**File**: `src/app/page.tsx` (add section between HowItWorks and Footer)

**Add**:
```tsx
{/* Trust bar */}
<section className="border-t border-line/60 py-12 bg-cream-2">
  <div className="wrap">
    {/* Stats row — extend existing StatsShowcase */}
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
      <div>
        <p className="font-disp text-[36px] text-ink">12K+</p>
        <p className="eyebrow text-[10px] text-ink-muted">Active Collectors</p>
      </div>
      <div>
        <p className="font-disp text-[36px] text-ink">₹2.4 CR+</p>
        <p className="eyebrow text-[10px] text-ink-muted">Monthly Volume</p>
      </div>
      <div>
        <p className="font-disp text-[36px] text-ink">99.2%</p>
        <p className="eyebrow text-[10px] text-ink-muted">Authenticity Rate</p>
      </div>
      <div>
        <p className="font-disp text-[36px] text-ink">48hr</p>
        <p className="eyebrow text-[10px] text-ink-muted">Avg. Delivery</p>
      </div>
    </div>

    {/* Press logos */}
    <div className="mt-10 pt-8 border-t border-line/40">
      <p className="eyebrow text-[10px] text-ink-dim text-center mb-4">As featured in</p>
      <div className="flex items-center justify-center gap-8 opacity-40">
        {/* Logo placeholders — replace with actual press logos */}
        {["Economic Times", "Mint", "GQ India", "Hypebeast", "Sneaker News"].map(name => (
          <span key={name} className="text-[12px] font-semibold uppercase tracking-eyebrow text-ink-dim">{name}</span>
        ))}
      </div>
    </div>

    {/* Payment + security badges */}
    <div className="mt-8 flex items-center justify-center gap-4 text-[11px] text-ink-muted">
      <span className="flex items-center gap-1.5"><Lock className="h-3 w-3" /> 256-bit SSL</span>
      <span className="h-3 w-px bg-line/40" />
      <span>Verified by Razorpay</span>
      <span className="h-3 w-px bg-line/40" />
      <span>RBI Compliant</span>
    </div>
  </div>
</section>
```

**Effort**: 45 min

### Task 1.4.3 — Add Authentication Certificate Preview on PDP
**Gap**: [[GAP-ANALYSIS]] §4.7 (No Authentication Certificate)
**Severity**: 🟡 Important
**Nexus Resources**: [[hype-prd-vs-shipped-gaps]] → P0-4 (Provenance section additions)
**Benchmark**: GOAT shows authentication tag; StockX shows verification card

**File**: `src/components/auction/auction-detail.tsx`

**Add** a small certificate card in the Provenance section:
```tsx
<div className="rounded-md border border-gold/20 bg-cream-3/40 p-4">
  <div className="flex items-center gap-2 mb-3">
    <ShieldCheck className="h-4 w-4 text-gold" />
    <span className="eyebrow text-[10px] text-ink">HYPE Authentication Certificate</span>
  </div>
  <div className="grid grid-cols-2 gap-3 text-[11px]">
    <div><span className="text-ink-dim">Certificate No.</span><p className="text-ink font-medium">HYP-{auction.id.toUpperCase()}-AUTH</p></div>
    <div><span className="text-ink-dim">Authenticated by</span><p className="text-ink font-medium">{auction.authenticator}</p></div>
    <div><span className="text-ink-dim">Date</span><p className="text-ink font-medium">{authDate}</p></div>
    <div><span className="text-ink-dim">Location</span><p className="text-ink font-medium">Mumbai, India</p></div>
  </div>
</div>
```

**Effort**: 20 min

---

## Sprint 1.5 — Search with Autocomplete

### Task 1.5.1 — Build Search Overlay with Autocomplete
**Gap**: [[GAP-ANALYSIS]] §2.4 (Missing Search with Autocomplete)
**Severity**: 🟡 Important
**Nexus Resources**: [[ecommerce-kaari-shop-page]] → URL search params patterns, [[open-design-craft]] → Form Validation
**Benchmark**: Gucci has predictive search with product thumbnails; Nike has trending searches

**File**: Modify `src/components/layout/search-trigger.tsx`

**Add**:
- Recent searches (localStorage)
- Trending searches (static list for now)
- Product suggestions with thumbnails (top 5 matching results)
- Category suggestions
- Keyboard navigation (arrow keys, Enter to select)

**Effort**: 1.5 hr

---

# PHASE 2 — Competitive Parity (Important Gaps)

**Goal**: Match standard e-commerce features that all benchmarked sites have.

**Total tasks**: 16 tasks

---

## Sprint 2.1 — Homepage Enrichment

### Task 2.1.1 — Add Category Browsing Section to Homepage
**Gap**: [[GAP-ANALYSIS]] §1.1 (Missing Category Navigation on Homepage)
**Severity**: 🔴 Critical
**Nexus Resources**: [[ecommerce-kaari-shop-page]] → Dynamic categories, [[hype-next-design-playbook]] → CategoriesGrid component, [[ecommerce-kaari-mobile-patterns]] → Product grid breakpoints
**Benchmark**: Gucci shows portrait cards for Handbags, Shoes, Sneakers; Nykaa has icon-based carousel

**File**: `src/app/page.tsx`

**Add** the existing `CategoriesGrid` component between hero and TrendingCarousel, styled as editorial cards:
```tsx
{/* Category browse section — below hero */}
<section className="border-t border-line/60 py-14">
  <div className="wrap">
    <div className="flex items-end justify-between mb-8">
      <div>
        <p className="eyebrow text-[10px] text-ink-dim">Browse</p>
        <h2 className="font-disp text-[32px] text-ink">Explore the Floor</h2>
      </div>
      <Link href="/shop" className="text-[11px] uppercase tracking-eyebrow text-ink-muted underline underline-offset-2 hover:text-ink">
        View all →
      </Link>
    </div>
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3">
      {CATEGORIES.map(cat => (
        <Link key={cat.slug} href={`/shop?category=${cat.slug}`}
          className="group relative aspect-[3/4] overflow-hidden rounded-md border border-line/40 transition-all hover:-translate-y-[2px] hover:shadow-lg"
          style={{ background: cat.gradient }}>
          <div className="absolute inset-0 bg-grain pointer-events-none" />
          <div className="absolute bottom-0 inset-x-0 p-4">
            <cat.icon className="h-5 w-5 text-cream-2/60 mb-2" />
            <p className="font-disp text-[18px] text-cream-2">{cat.label}</p>
            <p className="text-[10px] text-cream-2/50 mt-1">{cat.count} lots</p>
          </div>
        </Link>
      ))}
    </div>
  </div>
</section>
```

**Effort**: 45 min

### Task 2.1.2 — Add Multiple Editorial Sections to Homepage
**Gap**: [[GAP-ANALYSIS]] §1.2 (Single Hero Limits Brand Storytelling)
**Severity**: 🟡 Important
**Nexus Resources**: [[hype-next-design-playbook]] → Anti-AI-Slop rules, [[hype-prd-vs-shipped-gaps]] → P1 decorative additions, [[open-design-craft]] → Typography Hierarchy Editorial
**Benchmark**: Gucci has 3-4 campaign sections; Nike has 5-6 story blocks

**Add to homepage**:
1. **"Live Right Now"** — Grid of 4-6 live lots with countdown (extend TrendingCarousel)
2. **"How HYPE Works"** — 3-step visual flow (enhance existing HowItWorks with icons per [[hype-prd-vs-shipped-gaps]] P1)
3. **"The HYPE Story"** — Brand narrative with archival imagery (link to /about)

**Effort**: 1.5 hr

### Task 2.1.3 — Add Newsletter / Email Capture
**Gap**: [[GAP-ANALYSIS]] §12.3 (No Email Capture)
**Severity**: 🟡 Important
**Nexus Resources**: [[hype-prd-vs-shipped-gaps]] → P1 Stay Ahead microcopy, [[open-design-skills]] → `waitlist-page` (email capture pattern)

**Enhance** the existing StayAhead component with:
- Better microcopy: "No spam. Unsubscribe anytime." (already suggested in PRD gaps)
- Email validation
- Success state with confirmation message

**Effort**: 20 min

---

## Sprint 2.2 — Product Card Enhancements

### Task 2.2.1 — Add Compare-at-Price / Retail Price to Cards
**Gap**: [[GAP-ANALYSIS]] §3.2 (No Compare-at-Price)
**Severity**: 🟡 Important
**Nexus Resources**: [[ecommerce-kaari-design-system]] → Price Display pattern, [[open-design-craft]] → Color: Accent Discipline
**Benchmark**: StockX shows "Retail: $170" vs "Last Sale: $1,450"; Nykaa shows strikethrough MRP

**File**: `src/components/shop/shop-view.tsx` (ProductCard component)

**Add** below current bid on product cards:
```tsx
{auction.retail && (
  <div className="mt-1 text-[10px] text-ink-dim">
    Retail: <span className="line-through">{formatINR(auction.retail)}</span>
    <span className="ml-1.5 text-gold-dark">+{Math.round(((auction.currentBid - auction.retail) / auction.retail) * 100)}%</span>
  </div>
)}
```

**Effort**: 15 min

### Task 2.2.2 — Add Market Data to Cards
**Gap**: [[GAP-ANALYSIS]] §3.5 (No Market Data on Cards)
**Severity**: 🟡 Important
**Benchmark**: StockX shows last sale, ask/bid spread on every card

**File**: `src/components/shop/shop-view.tsx` (ProductCard)

**Add** a small data line on grid-view cards:
```tsx
{auction.lastSale && (
  <p className="mt-1 text-[9px] text-ink-dim">
    Last sale: {formatINR(auction.lastSale)}
    {auction.lowestAsk && <span> · Ask: {formatINR(auction.lowestAsk)}</span>}
  </p>
)}
```

**Effort**: 10 min

### Task 2.2.3 — Add Quick View Modal
**Gap**: [[GAP-ANALYSIS]] §3.4 (Missing Quick View)
**Severity**: 🟡 Important
**Nexus Resources**: [[open-design-craft]] → State Coverage, [[open-design-skills]] → `saas-landing` (modal patterns)
**Benchmark**: Nykaa Fashion and Nike both have quick view on hover

**File**: New `src/components/shop/quick-view.tsx`

**Trigger**: Appears on product card hover (desktop only) as a small "Quick View" button overlay.

**Modal content**:
- Product image (large)
- Name, brand, condition, size
- Current bid + timer
- "Place Bid" button
- Link to full detail page

**Effort**: 1 hr

---

## Sprint 2.3 — Price History & Bid Visualization

### Task 2.3.1 — Add Price History Chart to PDP
**Gap**: [[GAP-ANALYSIS]] §4.3 (Missing Price History Chart)
**Severity**: 🟡 Important
**Nexus Resources**: [[open-design-skills]] → `trading-analysis-dashboard-template` (chart patterns), [[open-design-craft]] → Color: Palette Structure
**Benchmark**: StockX has a full price history graph with 52-week data; this is a key differentiator

**Note**: Recharts is already a dependency. Auction type has market data fields.

**File**: New `src/components/auction/price-history-chart.tsx`

**Implementation**:
```tsx
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from "recharts";
import { formatINR } from "@/lib/utils";

export function PriceHistoryChart({ data, retail }: { data: { month: string; price: number }[]; retail?: number }) {
  return (
    <div className="rounded-md border border-line/60 bg-cream-2 p-5">
      <h4 className="font-disp text-[16px] text-ink mb-4">Price History</h4>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={data}>
          <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#6B645A" }} axisLine={false} tickLine={false} />
          <YAxis tickFormatter={(v) => formatINR(v)} tick={{ fontSize: 10, fill: "#6B645A" }} axisLine={false} tickLine={false} />
          <Tooltip formatter={(v: number) => formatINR(v)} contentStyle={{ background: "#FAF7F1", border: "1px solid #D6C8B4", borderRadius: "8px", fontSize: "12px" }} />
          {retail && <ReferenceLine y={retail} stroke="#C09A4E" strokeDasharray="3 3" label={{ value: "Retail", position: "right", fill: "#C09A4E", fontSize: 10 }} />}
          <Line type="monotone" dataKey="price" stroke="#0A0908" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
```

**Wire into**: `src/components/auction/auction-detail.tsx` (between bid section and provenance)

**Effort**: 45 min

### Task 2.3.2 — Add Bid History Visualization
**Gap**: [[GAP-ANALYSIS]] §4.5 (Missing Bid History Visualization)
**Severity**: 🟡 Important
**Benchmark**: Christie's shows bid history timeline; StockX shows sales history

**File**: `src/components/auction/auction-detail.tsx`

**Add** a bid history section using the existing `auction.bidHistory` array:
```tsx
<div className="rounded-md border border-line/60 bg-cream-2 p-5">
  <h4 className="font-disp text-[16px] text-ink mb-4">Bid History</h4>
  <div className="space-y-3">
    {auction.bidHistory.map((bid, i) => (
      <div key={i} className="flex items-center justify-between text-[12px]">
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded-full bg-cream-3 flex items-center justify-center text-[9px] font-bold text-ink-muted">
            {bid.bidder[0]}
          </div>
          <span className="text-ink">{bid.bidder}</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-medium text-ink">{formatINR(bid.amount)}</span>
          <span className="text-ink-dim">{bid.time}</span>
        </div>
      </div>
    ))}
  </div>
</div>
```

**Effort**: 30 min

---

## Sprint 2.4 — Reserve Price & Urgency Patterns

### Task 2.4.1 — Add Reserve Price Indicator
**Gap**: [[GAP-ANALYSIS]] §5.2 (Missing Reserve Not Met)
**Severity**: 🟡 Important
**Benchmark**: Christie's and Sotheby's show reserve status on live lots

**File**: `src/components/auction/auction-detail.tsx` (near timer/current bid)

**Add**:
```tsx
{!auction.reserveMet && (
  <div className="flex items-center gap-2 rounded-full border border-warning/30 bg-warning/10 px-3 py-1.5">
    <span className="h-1.5 w-1.5 rounded-full bg-warning animate-pulse" />
    <span className="text-[10px] uppercase tracking-eyebrow text-warning">Reserve not yet met</span>
  </div>
)}
```

**Also add** on product cards in shop view (small amber dot).

**Effort**: 15 min

### Task 2.4.2 — Add Urgency Patterns to Live Lots
**Gap**: [[GAP-ANALYSIS]] §12.2 (Missing Urgency Patterns)
**Severity**: 🟡 Important
**Benchmark**: StockX shows "3 people bidding right now"; Christie's shows real-time bidder count

**Enhance** product cards and PDP with:
- "Ending in X minutes" red urgency when < 10 min remaining
- "N people bidding right now" indicator
- Bid activity pulse animation on live lots
- "Last chance" badge on lots closing within 10 minutes

**Effort**: 30 min

---

## Sprint 2.5 — Loading States & Error Boundaries

### Task 2.5.1 — Add Skeleton Loading States
**Gap**: [[GAP-ANALYSIS]] §9.1 (Missing Skeleton Loading) + §12.2
**Severity**: 🟡 Important
**Nexus Resources**: [[ecommerce-kaari-shop-page]] → Loading Skeletons pattern, [[open-design-craft]] → State Coverage
**Benchmark**: All modern e-commerce sites show skeleton cards during loading

**Note**: `src/components/motion/skeleton.tsx` and `src/components/ui/skeleton.tsx` already exist.

**Wire skeletons into**:
- `src/app/shop/page.tsx` — Product grid skeleton (8 cards)
- `src/app/live-auctions/[slug]/page.tsx` — PDP skeleton
- `src/app/live-auctions/page.tsx` — Auction list skeleton
- `src/app/account/*/page.tsx` — Account page skeletons

**Pattern**:
```tsx
{loading ? (
  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
    {Array.from({ length: 8 }).map((_, i) => (
      <div key={i} className="space-y-3">
        <div className="aspect-[4/5] rounded-md bg-cream-3 shimmer" />
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-1/2" />
        <Skeleton className="h-5 w-1/3" />
      </div>
    ))}
  </div>
) : (
  /* actual content */
)}
```

**Effort**: 1 hr

### Task 2.5.2 — Add Error Boundaries to Key Sections
**Gap**: [[GAP-ANALYSIS]] §9.3 (Missing Error Boundaries)
**Severity**: 🟡 Important
**Nexus Resources**: [[open-design-craft]] → State Coverage

**Note**: `src/app/error.tsx` and `ErrorState` motion component already exist.

**Add** React error boundaries around:
- Product grid section
- Individual product cards
- Auction detail sections
- Dashboard widgets

**Effort**: 45 min

---

## Sprint 2.6 — Brand Story & Editorial Content

### Task 2.6.1 — Create Journal / Stories Section
**Gap**: [[GAP-ANALYSIS]] §6.2 (Missing Editorial Content) + §6.1 (Brand Story)
**Severity**: 🟡 Important
**Nexus Resources**: [[open-design-skills]] → `blog-post` (long-form article layout), [[open-design-craft]] → Typography Hierarchy Editorial
**Benchmark**: Gucci has campaign stories; Nike has "Nike Style By" editorial; Nykaa has Style Files

**File**: New `src/app/journal/page.tsx` + `src/app/journal/[slug]/page.tsx`

**Content types**:
- Collecting guides ("How to authenticate Air Jordan 1s")
- Market insights ("Sneaker resale market Q2 2026")
- Style lookbooks ("5 ways to style your grail pair")
- Authentication education
- Brand heritage pieces

**Effort**: 2 hr (layout + 3 mock articles)

### Task 2.6.2 — Enhance About Page with Brand Narrative
**Gap**: [[GAP-ANALYSIS]] §6.1 (Brand Story)
**Severity**: 🟡 Important
**Nexus Resources**: [[hype-prd-vs-shipped-gaps]] → P0-5 (404 page eyebrow pattern for brand voice)

**Enhance** `src/app/about/page.tsx` with:
- Full brand heritage narrative
- Mission statement with editorial typography
- Team photos with bios
- Timeline of HYPE milestones
- Link from homepage "The HYPE Story" section

**Effort**: 1 hr

---

# PHASE 3 — Luxury Parity (Elevating Features)

**Goal**: Match luxury-brand features that differentiate premium experiences.

**Total tasks**: 12 tasks

---

## Sprint 3.1 — Live Bidding Experience

### Task 3.1.1 — Build Live Bidding Interface
**Gap**: [[GAP-ANALYSIS]] §5.1 (No Live Bidding Interface)
**Severity**: 🔴 Critical
**Nexus Resources**: [[open-design-skills]] → `trading-analysis-dashboard-template` (real-time data patterns), [[open-design-craft]] → Animation Discipline
**Benchmark**: Christie's has live bidding room with paddle; StockX has real-time bid/ask interface

**This is the biggest feature gap.** Requires:

1. **WebSocket connection** for real-time updates
2. **Bid increment buttons** (+₹500, +₹1000, +₹2000, custom amount)
3. **Bid confirmation modal** with animation
4. **Maximum bid / proxy bidding** feature
5. **Real-time "outbid" toast notifications**
6. **Live bidder count and activity feed**

**File**: New `src/components/auction/live-bidding.tsx`

**Core interface**:
```tsx
export function LiveBidding({ auction }: { auction: Auction }) {
  const [currentBid, setCurrentBid] = useState(auction.currentBid);
  const [bidAmount, setBidAmount] = useState(auction.currentBid + auction.minIncrement);
  const [bidHistory, setBidHistory] = useState(auction.bidHistory);

  // WebSocket for real-time updates
  useEffect(() => {
    const ws = new WebSocket(`ws://api.hype.com/bids/${auction.id}`);
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.type === "new_bid") {
        setCurrentBid(data.amount);
        setBidHistory(prev => [data, ...prev]);
        toast({ title: "New bid placed", description: `${formatINR(data.amount)}` });
      }
      if (data.type === "outbid") {
        toast({ title: "You've been outbid!", variant: "destructive" });
      }
    };
    return () => ws.close();
  }, [auction.id]);

  return (
    <div className="space-y-4">
      {/* Current bid display */}
      <div className="text-center">
        <p className="text-[10px] uppercase tracking-eyebrow text-ink-dim">Current Bid</p>
        <p className="font-disp text-[48px] text-ink tabular-nums">{formatINR(currentBid)}</p>
      </div>

      {/* Quick increment buttons */}
      <div className="flex gap-2">
        {[500, 1000, 2000, 5000].map(inc => (
          <button key={inc} onClick={() => setBidAmount(currentBid + inc)}
            className="flex-1 rounded-md border border-line/70 bg-cream-2 py-2 text-[12px] font-medium text-ink hover:border-gold/40 transition-all">
            +{formatINR(inc)}
          </button>
        ))}
      </div>

      {/* Custom amount + Place Bid */}
      <div className="flex gap-2">
        <input type="number" value={bidAmount} onChange={(e) => setBidAmount(Number(e.target.value))}
          className="flex-1 rounded-md border border-line/70 bg-cream-2 px-4 py-3 text-[16px] font-disp text-ink outline-none focus:border-gold/40" />
        <button onClick={handlePlaceBid}
          className="rounded-full bg-ink px-8 py-3 text-[11px] uppercase tracking-button text-cream-2 hover:shadow-gold transition-all">
          Place Bid
        </button>
      </div>

      {/* Max bid toggle */}
      <div className="flex items-center gap-2 text-[11px] text-ink-muted">
        <input type="checkbox" id="maxBid" className="rounded border-line/70" />
        <label htmlFor="maxBid">Set as maximum bid (auto-bid up to this amount)</label>
      </div>
    </div>
  );
}
```

**Effort**: 4-6 hr (major feature) | **Dependency**: WebSocket backend

### Task 3.1.2 — Add Bid Confirmation & Toast Notifications
**Gap**: [[GAP-ANALYSIS]] §5.1 (No bid confirmation, no outbid notifications)
**Severity**: 🟡 Important
**Nexus Resources**: [[open-design-craft]] → Animation Discipline (motion should be moderate, not bouncy)

**Add**:
- Bid confirmation modal with animation (shows bid amount, asks for confirmation)
- Success toast: "Bid placed! ₹X on [Product Name]"
- Outbid toast: "You've been outbid on [Product Name]. Current bid: ₹X"
- Activity feed sidebar showing recent bids on this lot

**Effort**: 1 hr

---

## Sprint 3.2 — Communication & Support

### Task 3.2.1 — Add WhatsApp / Live Chat Integration
**Gap**: [[GAP-ANALYSIS]] §8.1 (No Personal Advisor) + §12.2
**Severity**: 🟡 Important
**Nexus Resources**: [[hype-prd-vs-shipped-gaps]] → P2 microcopy (MessageCircle icon)
**Benchmark**: Gucci has WhatsApp support; Christie's has specialist consultations

**Add** a floating WhatsApp button on:
- Product detail pages (for high-value items > ₹50K)
- Sell With Us page
- Contact page

```tsx
// Floating WhatsApp button
<a href="https://wa.me/91XXXXXXXXXX?text=Hi%2C%20I%20have%20a%20question%20about%20a%20lot"
   target="_blank"
   className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-lg hover:shadow-xl transition-all hover:-translate-y-[2px]">
  <MessageCircle className="h-6 w-6" />
</a>
```

**Effort**: 15 min

### Task 3.2.2 — Add "Talk to a Specialist" CTA
**Gap**: [[GAP-ANALYSIS]] §8.1
**Severity**: 🟢 Nice-to-Have
**Benchmark**: Christie's offers specialist consultations for high-value lots

**Add** on PDP for lots > ₹1L:
```tsx
<div className="rounded-md border border-gold/20 bg-cream-3/30 p-4 flex items-center gap-3">
  <Headphones className="h-5 w-5 text-gold" />
  <div>
    <p className="text-[13px] font-medium text-ink">Questions about this lot?</p>
    <p className="text-[11px] text-ink-muted">Our specialists are available 9 AM – 9 PM IST</p>
  </div>
  <Link href="/contact" className="ml-auto text-[11px] uppercase tracking-eyebrow text-gold-dark underline underline-offset-2">
    Talk to specialist →
  </Link>
</div>
```

**Effort**: 15 min

---

## Sprint 3.3 — Mobile UX Improvements

### Task 3.3.1 — Add Mobile Bottom Tab Bar
**Gap**: [[GAP-ANALYSIS]] §10.1 (Mobile Navigation Too Simple)
**Severity**: 🟡 Important
**Nexus Resources**: [[ecommerce-kaari-mobile-patterns]] → All mobile patterns, [[open-design-craft]] → Accessibility Baseline (touch targets)
**Benchmark**: Nykaa Fashion has bottom tab bar (Home, Categories, Cart, Account); GOAT has (Home, Browse, Sell, Profile)

**File**: New `src/components/layout/mobile-tab-bar.tsx`

```tsx
export function MobileTabBar() {
  const pathname = usePathname();
  const tabs = [
    { label: "Home", icon: Home, href: "/" },
    { label: "Browse", icon: Search, href: "/shop" },
    { label: "Live", icon: Flame, href: "/live-auctions" },
    { label: "Cart", icon: ShoppingCart, href: "/cart" },
    { label: "Account", icon: User, href: "/account" },
  ];

  return (
    <nav className="fixed bottom-0 inset-x-0 z-50 md:hidden border-t border-line-light/40 bg-ink/95 backdrop-blur-md">
      <div className="flex items-center justify-around h-[60px]">
        {tabs.map(tab => {
          const active = pathname === tab.href || pathname.startsWith(tab.href + "/");
          return (
            <Link key={tab.href} href={tab.href}
              className="flex flex-col items-center gap-0.5 px-3 py-1">
              <tab.icon className={cn("h-5 w-5", active ? "text-gold" : "text-cream-2/50")} />
              <span className={cn("text-[9px] uppercase tracking-eyebrow", active ? "text-gold" : "text-cream-2/50")}>
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
```

**Wire into**: `src/app/layout.tsx` (conditionally render on mobile)

**Effort**: 30 min

### Task 3.3.2 — Add Sticky Bottom Action Sheet on Mobile PDP
**Gap**: [[GAP-ANALYSIS]] §10.2 (No Bottom Action Sheet)
**Severity**: 🟡 Important
**Nexus Resources**: [[ecommerce-kaari-mobile-patterns]] → Sticky elements below navbar
**Benchmark**: All mobile-first e-commerce sites have sticky bid/buy buttons

**File**: `src/components/auction/auction-detail.tsx`

**Add** a sticky bottom bar on mobile:
```tsx
{/* Mobile sticky bid bar */}
<div className="fixed bottom-[60px] inset-x-0 z-40 md:hidden border-t border-line/60 bg-cream-2/95 backdrop-blur-md px-4 py-3">
  <div className="flex items-center gap-3">
    <div className="flex-1">
      <p className="text-[9px] uppercase tracking-eyebrow text-ink-dim">Current bid</p>
      <p className="font-disp text-[20px] text-ink tabular-nums">{formatINR(auction.currentBid)}</p>
    </div>
    <Link href={`/live-auctions/${auction.id}/bid`}
      className="rounded-full bg-ink px-6 py-3 text-[11px] uppercase tracking-button text-cream-2">
      Place Bid
    </Link>
  </div>
</div>
```

**Effort**: 20 min

---

## Sprint 3.4 — Seller & Loyalty Features

### Task 3.4.1 — Build Seller Rating / Verification System
**Gap**: [[GAP-ANALYSIS]] §11.2 (No Seller Verification)
**Severity**: 🟡 Important
**Benchmark**: GOAT has seller verification badges; StockX shows seller metrics

**Add** to PDP seller info section:
- Seller verification badge (verified / top seller)
- Seller rating (stars + count)
- Response time
- Join date
- Total sales count

**Effort**: 1 hr (UI only, backend later)

### Task 3.4.2 — Design Loyalty / Membership Program
**Gap**: [[GAP-ANALYSIS]] §8.4 (Missing Loyalty Program)
**Severity**: 🟢 Nice-to-Have
**Benchmark**: Nykaa Prive (tiered membership); StockX seller tiers

**Design** (UI mock, backend later):
- Collector (0-5 purchases)
- Enthusiast (5-20 purchases) — reduced fees, early access
- Connoisseur (20+ purchases) — dedicated support, exclusive lots

**File**: New `src/app/membership/page.tsx`

**Effort**: 1.5 hr

---

## Sprint 3.5 — PWA & Notifications

### Task 3.5.1 — Add PWA Manifest & Service Worker
**Gap**: [[GAP-ANALYSIS]] §9.4 (No PWA)
**Severity**: 🟢 Nice-to-Have
**Benchmark**: Nike has PWA capabilities; GOAT is offline-friendly

**Add**:
- `public/manifest.json`
- Service worker for offline caching
- Push notification support
- Install prompt

**Effort**: 1 hr

### Task 3.5.2 — Build Notification System
**Gap**: [[GAP-ANALYSIS]] §5.4 (Missing Watchlist/Notification System)
**Severity**: 🟡 Important

**Add** notification preferences in account settings:
- Email when watched lots receive bids
- Push notification when lots close
- Price drop alerts
- New lot alerts for saved searches

**Effort**: 1.5 hr (UI + localStorage, backend later)

---

# PHASE 0 — Quick Wins (Do Before Phase 1)

These are the P0-P1 fixes from [[hype-prd-vs-shipped-gaps]] that take minutes each.

## Task 0.1 — Add Empty State Icons to Account Pages
**Source**: [[hype-prd-vs-shipped-gaps]] P0-3
**Files**: `src/app/account/wishlist/page.tsx`, `src/app/account/bids/page.tsx`, `src/app/account/orders/page.tsx`
**Add**: Heart icon (wishlist), Gavel icon (bids), Package icon (orders) above empty state text
**Effort**: 15 min total

## Task 0.2 — Add Icon Decorations to Auth Pages
**Source**: [[hype-prd-vs-shipped-gaps]] Auth section
**Files**: `src/app/login/page.tsx` (Lock icon), `src/app/signup/page.tsx` (Sparkles divider), `src/app/forgot-password/page.tsx` (KeyRound icon)
**Effort**: 10 min total

## Task 0.3 — Add Provenance Thumbnail Row to PDP
**Source**: [[hype-prd-vs-shipped-gaps]] P0-4
**File**: `src/components/auction/auction-detail.tsx` (Provenance section)
**Add**: 3 small 80x80 thumbnail squares with captions showing lot milestones
**Effort**: 20 min

## Task 0.4 — Add Microcopy Additions
**Source**: [[hype-prd-vs-shipped-gaps]] P2 section
**Files**: Multiple (stats bar subline, marquee Radio icon, bid input helper text, etc.)
**Effort**: 30 min total

---

# Complete Implementation Summary

| Phase | Tasks | Est. Effort | Impact |
|---|---|---|---|
| **Phase 0** — Quick Wins | 4 tasks | ~1.5 hr | Immediate polish, clears existing audit debt |
| **Phase 1** — Foundation | 18 tasks | ~12 hr | Critical gaps fixed, conversion flows enabled |
| **Phase 2** — Competitive Parity | 16 tasks | ~11 hr | Matches standard e-commerce features |
| **Phase 3** — Luxury Parity | 12 tasks | ~14 hr | Premium features that differentiate |
| **Total** | **50 tasks** | **~38.5 hr** | **Full competitive parity + luxury elevation** |

---

# Nexus Resource Map

Every task above maps to specific Nexus wiki resources:

| Task Category | Primary Nexus Resources |
|---|---|
| Design System Fixes | [[hype-next-impeccable-audit]], [[open-design-craft]], [[ecommerce-kaari-design-system]] |
| Navigation | [[ecommerce-kaari-shop-page]], [[ecommerce-kaari-mobile-patterns]] |
| Product Pages | [[hype-prd-vs-shipped-gaps]], [[open-design-skills]] → `saas-landing`, `dashboard` |
| Charts/Data Viz | [[open-design-skills]] → `trading-analysis-dashboard-template`, `github-dashboard` |
| Content/Editorial | [[open-design-skills]] → `blog-post`, `digital-eguide`, [[open-design-craft]] → Typography Hierarchy Editorial |
| Mobile | [[ecommerce-kaari-mobile-patterns]], [[open-design-craft]] → Accessibility Baseline |
| Forms/Inputs | [[open-design-craft]] → Form Validation, State Coverage |
| Motion | [[open-design-craft]] → Animation Discipline, [[hype-next-design-playbook]] → Motion section |
| Anti-AI-Slop | [[open-design-craft]] → Anti-AI-Slop (7 cardinal sins) |
| Design Systems Reference | [[open-design-design-systems]] (146 systems), [[awesome-design-md]] (55 brands) |

---

# Design Guardrails (DO NOT VIOLATE)

Per [[hype-next-design-playbook]] and [[hype-prd-vs-shipped-gaps]], these are LOCKED:

1. **Palette**: `--ink #0A0908`, `--cream-2 #FAF7F1`, `--gold #C09A4E` — never use Tailwind default stone/amber/zinc
2. **Typography**: Instrument Serif (display), Hanken Grotesk (body), Anton (poster) — never swap
3. **Nav bar**: `site-header.tsx` structure is locked — only add icons to it
4. **Buttons**: Button-in-button pattern with arrow — don't introduce new CTA styles
5. **Tokens**: `src/lib/tokens.ts` and `globals.css` design tokens are locked
6. **Anti-slop**: Never use emoji as icons, never use default Tailwind indigo, never use two-stop trust gradients, never use colored left-border cards, never use pure #000 or #fff
7. **Letter-spacing**: ALL CAPS must have +0.06em to +0.1em. Display 48px+ must have -0.02em to -0.03em.

---

# How to Execute

1. **Start with Phase 0** — Clear the existing audit debt (P0-P2 fixes from [[hype-next-impeccable-audit]] and [[hype-prd-vs-shipped-gaps]]). These are pure class-name swaps and icon additions that take minutes each.

2. **Phase 1, Sprint by Sprint** — Each sprint is self-contained. Sprint 1.1 (design integrity) must be done first. The remaining sprints can be parallelized.

3. **Use the Nexus wiki** — Every task links to specific wiki resources. Read the linked resource before implementing. The [[hype-next-design-playbook]] is your master index.

4. **Benchmark reference** — For each task, I've noted which benchmarked site does it well. Visit that site and study the pattern before implementing.

5. **Anti-slop audit** — After each sprint, run the grep commands from [[hype-next-impeccable-audit]] to verify no regressions:
```bash
grep -rEn "(bg-black|bg-white|text-black|text-white)" src/          # Should be 0 (except intentional overlays)
grep -rEn "border-l-[234]" src/                                       # Should be 0
grep -rEn "(from-(stone|amber|orange|rose|indigo|blue|purple))" src/  # Should be 0
grep -rEn "(✨|🚀|🎯|⚡|🔥|💡)" src/                                  # Should be 0
```

6. **Build + lint after each sprint** — Verify no TypeScript or Tailwind errors before moving to the next sprint.
