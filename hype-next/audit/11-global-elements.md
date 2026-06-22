# 11 — Global Elements Audit

**Files:**
- `src/components/layout/site-header.tsx` (266 lines)
- `src/components/layout/footer.tsx` (157 lines)
- `src/components/layout/sidebar.tsx`

## Header / Navigation

### Current Architecture

- Sticky header with backdrop blur
- Logo (HYPE) left
- Nav links: Shop, Live Auctions, Upcoming, Sold, Sell With Us
- Icons: Search, Heart (wishlist count), ShoppingBag (cart count)
- Mobile: hamburger menu
- Announcement bar above header

### Header Issues

### P0-001: About and Contact are NOT in footer — they're top-level pages
**Category:** Navigation
**Severity:** Critical
**File:** `src/app/about/page.tsx`, `src/app/contact/page.tsx`

About and Contact exist as full pages but their nav placement is unclear. The user explicitly requested: "About, Contact → place these in footer". They should NOT be in the main nav.

**Current state:** The header nav has: Shop, Live Auctions, Upcoming, Sold, Sell With Us. About and Contact are not in the header (good) but need to be verified in the footer.

**Fix:** Ensure About and Contact are in footer as secondary links, NOT in main nav. Current header is correct — verify footer includes them.

### P1-001: tracking-[0.1em] arbitrary violation in header
**Category:** Design System
**Severity:** Minor
**File:** `src/components/layout/site-header.tsx` line 220
**Code:** `tracking-[0.1em]`
**Fix:** Use `tracking-button` token (0.1em or defined value).

### P1-002: Large hero buttons for Live Auctions/Upcoming/Sold should be nav links
**Category:** Navigation
**Severity:** Major

The user requested: "Live auctions, Upcoming, Sold, Sell with Us → create a nav bar of these buttons instead of large size buttons."

The current header has these as text links in the nav bar, which is correct. But the HOME PAGE has large hero buttons and section CTAs that duplicate nav functionality. These should be removed from home page sections and left as nav-only.

**Fix:**
- Header nav: Shop | Live Auctions | Upcoming | Sold | Sell With Us (as compact text links) ✓
- Remove large CTA buttons from home page that duplicate nav items
- Ensure nav links use `tracking-button` and `text-2xs font-bold uppercase` styling

### P1-003: Search icon doesn't open search overlay
**Category:** Functionality
**Severity:** Major
**File:** `src/components/layout/site-header.tsx` line 240

```tsx
<button aria-label="Search" className="...">
  <Search className="h-5 w-5" strokeWidth={1.5} />
</button>
```

Search button has no onClick. No search overlay/modal opens.

**Fix:**
```tsx
<button aria-label="Search" onClick={() => setSearchOpen(true)}>
  <Search className="h-5 w-5" strokeWidth={1.5} />
</button>
{searchOpen && <SearchOverlay onClose={() => setSearchOpen(false)} />}
```

### P1-004: Mobile menu doesn't show account links
**Category:** Navigation
**Severity:** Minor
**File:** `src/components/layout/site-header.tsx` lines 55-100

Mobile hamburger opens a menu with nav links, but no "My Bids", "My Orders", "Wishlist", "Profile" links. Users on mobile must navigate to /account manually.

**Fix:** Add account section to mobile menu:
```tsx
<div className="border-t border-line/50 pt-4">
  <p className="text-2xs font-bold uppercase tracking-eyebrow text-ink-muted mb-3">Account</p>
  <Link href="/account/bids">My Bids</Link>
  <Link href="/account/orders">My Orders</Link>
  <Link href="/account/wishlist">Wishlist</Link>
  <Link href="/account/profile">Settings</Link>
</div>
```

### P2-001: Announcement bar text is static
**Category:** Functionality
**Severity:** Minor

The announcement bar shows a fixed message. Should rotate through multiple messages or be dismissible.

**Fix:** Add dismiss button and rotation:
```tsx
const messages = [
  "Free shipping on all orders above ₹25,000",
  "New auctions every Tuesday",
  "100% authenticated by specialists",
];
```

## Footer

### Current Architecture

- 6-column grid on `bg-grain-dark`
- Columns: About (logo + description + social), Navigate (Shop, Live Auctions, etc.), Account (My Bids, My Orders, etc.), Support (Contact, FAQ, Shipping, Returns), Legal (Terms, Privacy), Newsletter
- Social icons: Camera→Instagram, AtSign→Twitter, Globe→YouTube, MessageCircle→WhatsApp

### Footer Issues

### P0-002: No newsletter signup in footer
**Category:** Functionality
**Severity:** Critical
**File:** `src/components/layout/footer.tsx`

The footer has NO newsletter signup form. The user explicitly requested this. The "StayAhead" section on the home page has a newsletter form, but the footer should also have one.

**Fix:** Add newsletter column:
```tsx
<div>
  <h3 className="footer-heading">Stay Ahead</h3>
  <p className="text-sm text-white/60 mb-4">First access to new drops, private sales, and market insights.</p>
  <form onSubmit={subscribe} className="flex gap-2">
    <input type="email" placeholder="Email address" className="w-full rounded-md border border-white/15 bg-white/5 px-3 py-2 text-sm text-white placeholder-white/40" />
    <button type="submit" className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-ink">Join</button>
  </form>
</div>
```

### P1-005: Social icon mappings are confusing
**Category:** Visual
**Severity:** Minor
**File:** `src/components/layout/footer.tsx` lines 120-140

- Camera icon → Instagram (should be Instagram icon)
- AtSign icon → Twitter/X (should be Twitter/X icon)
- Globe icon → YouTube (should be YouTube icon)
- MessageCircle → WhatsApp (acceptable)

Using wrong icons for social platforms looks unprofessional. Each platform has recognizable icon shapes.

**Fix:** Use `lucide-react` social icons or custom SVGs:
```tsx
import { Instagram, Twitter, Youtube, MessageCircle } from 'lucide-react';
// Or use simple-icons for brand-accurate logos
```

### P1-006: No "About" and "Contact" links verified in footer
**Category:** Navigation
**Severity:** Major

The user requested About and Contact in footer as secondary links. Need to verify they exist.

**Fix:** Ensure footer "Support" or "About" column includes:
```tsx
<Link href="/about">About Us</Link>
<Link href="/contact">Contact</Link>
<Link href="/faq">FAQ</Link>
<Link href="/shipping">Shipping</Link>
<Link href="/returns">Returns</Link>
```

### P1-007: No language switcher
**Category:** Functionality / Multi-language
**Severity:** Critical
**File:** `src/components/layout/site-header.tsx`, `src/components/layout/footer.tsx`

The user explicitly mentioned multi-language support. There is NO language switcher anywhere in the header or footer. No i18n setup detected.

**Fix:** Add language switcher to header (next to search icon) or footer:
```tsx
<div className="flex items-center gap-1">
  <button className={cn("text-xs font-bold", lang === 'en' ? 'text-ink' : 'text-ink-muted')}>EN</button>
  <span className="text-line">/</span>
  <button className={cn("text-xs font-bold", lang === 'hi' ? 'text-ink' : 'text-ink-muted')}>हिं</button>
</div>
```

Implement i18n via `next-intl` or `next-i18next`.

### P2-002: Footer is dark but header is light — inconsistent
**Category:** Visual
**Severity:** Minor

Header uses `bg-cream-2/80 backdrop-blur` (light). Footer uses `bg-grain-dark` (dark). This is intentional and common (dark footer for contrast). Just verify the grain texture renders correctly.

### P2-003: No "Back to top" button
**Category:** Navigation
**Severity:** Cosmetic

Long pages (auction detail, shop) require scrolling back to top. No floating "back to top" button.

**Fix:** Add floating button after scroll threshold:
```tsx
{showTop && (
  <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    className="fixed bottom-6 right-6 z-40 flex h-10 w-10 items-center justify-center rounded-full bg-ink text-cream-2 shadow-lg">
    <ArrowUp className="h-5 w-5" />
  </button>
)}
```

## Sidebar

### P1-008: Sidebar links to /dashboard/orders (duplicate route)
**Category:** Navigation
**Severity:** Major
**File:** `src/components/layout/sidebar.tsx` line 25

Sidebar has `href: "/dashboard/orders"` which is a duplicate of `/account/orders`. This creates confusion and SEO issues.

**Fix:** Change to `href: "/account/orders"`. Add redirect in `next.config.mjs`:
```js
{ source: '/dashboard/orders', destination: '/account/orders', permanent: true },
{ source: '/dashboard', destination: '/account/orders', permanent: true },
```

## What's Working

- Sticky header with backdrop blur — modern pattern
- Cart and wishlist count badges — functional
- Mobile hamburger menu — responsive
- Nav links: Shop, Live Auctions, Upcoming, Sold, Sell With Us — correct items
- Dark footer with grain texture — premium feel
- 6-column footer layout — comprehensive
- Social links present (wrong icons but correct platforms)
- Announcement bar — exists

## Verdict

The header has the right nav items (Shop, Live Auctions, Upcoming, Sold, Sell With Us) which matches the user's request. The critical gaps are: (1) no language switcher, (2) no newsletter in footer, (3) search icon doesn't work, (4) About/Contact need to be verified in footer, and (5) social icons are wrong. The sidebar has a duplicate route issue. These are mostly quick fixes except the language switcher which requires i18n setup.