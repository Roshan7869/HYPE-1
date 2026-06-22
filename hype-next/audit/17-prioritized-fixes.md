# 17 — Prioritized Fix List & Top 10

## All Issues by Priority

### P0 — Blocks Users or Breaks Trust

| # | Issue | Page | Category | Fix Effort |
|---|-------|------|----------|------------|
| P0-001 | Heart (wishlist) button is dead — no action on any product card | All pages with product cards | Functionality | 2h |
| P0-002 | "Add to Cart" button on product cards doesn't work | Shop, Wishlist | Functionality | 1h |
| P0-003 | Quick View button does nothing on home page | Home | Functionality | 1h |
| P0-004 | Login form doesn't log in — simulated only | Login | Functionality | Backend |
| P0-005 | Signup form doesn't create account — simulated only | Signup | Functionality | Backend |
| P0-006 | Google OAuth button is decorative (no onClick) | Login, Signup | Functionality | Backend |
| P0-007 | No "Forgot password" link on login | Login | Navigation | 30min |
| P0-008 | Checkout "Place Order" is simulated — no payment gateway | Checkout | Functionality | Backend |
| P0-009 | No guest checkout option | Checkout | Functionality | 1h |
| P0-010 | Contact form submission is simulated | Contact | Functionality | Backend |
| P0-011 | Sell form submission is simulated | Sell With Us | Functionality | Backend |
| P0-012 | No language switcher exists (no i18n) | Global | Multi-language | 2-3 days |
| P0-013 | No newsletter signup in footer | Footer | Functionality | 1h |
| P0-014 | Search icon in header doesn't open search | Header | Functionality | 2h |
| P0-015 | Hover image swap fails without galleryUrls | Product Card | Functionality | 1h (data fix) |
| P0-016 | Banned blue/purple colors in gradients & avatars | Multiple | Design System | 2h |

### P1 — Strong UX Improvements

| # | Issue | Page | Category | Fix Effort |
|---|-------|------|----------|------------|
| P1-001 | 1,111+ arbitrary `text-[*px]` violations across codebase | All | Design System | 4h |
| P1-002 | Shop page has too much text — should be product grid first | Shop | Visual | 2h |
| P1-003 | Large CTA buttons on home duplicate nav links | Home | Navigation | 1h |
| P1-004 | No "Move to Cart" on wishlist items | Wishlist | Functionality | 1h |
| P1-005 | All account form submissions are simulated | Profile | Functionality | Backend |
| P1-006 | Avatar upload button does nothing | Profile | Functionality | 2h |
| P1-007 | No trust signals at checkout payment step | Checkout | Trust | 1h |
| P1-008 | No bid count on auction cards | Product Card | Visual | 30min |
| P1-009 | Social icons in footer use wrong icon shapes | Footer | Visual | 30min |
| P1-010 | Sidebar links to /dashboard/orders (duplicate route) | Sidebar | Navigation | 30min |
| P1-011 | About/Contact need to be in footer (verify) | Footer | Navigation | 30min |
| P1-012 | Mobile menu lacks account links | Header | Navigation | 30min |
| P1-013 | No address autocomplete on checkout | Checkout | Functionality | 2h |
| P1-014 | No card number formatting/validation | Checkout | Functionality | 1h |
| P1-015 | No promo code input on cart/checkout | Cart | Functionality | 1h |
| P1-016 | No shipping calculator (pincode-based) | Cart | Functionality | 2h |
| P1-017 | Legacy `hype-blue`/`hype-pink` aliases in tokens.ts | Tokens | Design System | 1h |
| P1-018 | No consignor dashboard/status tracking | Sell With Us | Functionality | 1 day |
| P1-019 | No image upload on sell form | Sell With Us | Functionality | 2h |
| P1-020 | No item category/brand selection on sell form | Sell With Us | Functionality | 1h |
| P1-021 | Inconsistent CTA language across pages | All | Copy | 1h |
| P1-022 | OTP step in signup doesn't send real OTP | Signup | Functionality | Backend |
| P1-023 | No terms/privacy checkbox on signup | Signup | Legal | 30min |
| P1-024 | Address deletion has no confirmation | Profile | Functionality | 30min |
| P1-025 | tracking-[0.1Xem] arbitrary violations (10+ instances) | Multiple | Design System | 30min |
| P1-026 | No "Back to Cart" from checkout | Checkout | Navigation | 15min |
| P1-027 | No FAQ section on contact page | Contact | Functionality | 1h |
| P1-028 | No live chat option | Contact | Functionality | 2h |
| P1-029 | Recently Viewed uses wishlist data instead of actual history | Wishlist | Functionality | 1h |

### P2 — Enhancements and Polish

| # | Issue | Page | Category |
|---|-------|------|----------|
| P2-001 | No "Back to top" floating button | All | Navigation |
| P2-002 | Announcement bar is static (should rotate/dismiss) | Header | Functionality |
| P2-003 | No product recommendations on cart | Cart | Functionality |
| P2-004 | No wishlist sharing | Wishlist | Functionality |
| P2-005 | No wishlist folders/categories | Wishlist | Functionality |
| P2-006 | No price drop notifications on wishlist | Wishlist | Functionality |
| P2-007 | No express checkout (Apple Pay/Google Pay) | Checkout | Functionality |
| P2-008 | Checkout steps not clickable | Checkout | Navigation |
| P2-009 | No social proof on auth pages | Login, Signup | Trust |
| P2-010 | No "Login as guest" option | Login | Functionality |
| P2-011 | No team photos on About | About | Visual |
| P2-012 | No press/media mentions | About | Trust |
| P2-013 | No consignor testimonials | Sell With Us | Trust |
| P2-014 | No fee/commission disclosure | Sell With Us | Trust |
| P2-015 | No "Recent Sales" showcase on sell page | Sell With Us | Visual |
| P2-016 | Notification toggles use raw checkboxes | Profile | Visual |
| P2-017 | No 2FA setup flow | Profile | Functionality |
| P2-018 | No "Download my data" (GDPR) | Profile | Legal |
| P2-019 | No map on contact page | Contact | Visual |
| P2-020 | No department-specific contact options | Contact | Functionality |

---

## Top 10 Issues to Fix First

### 1. Wire Product Card Interactivity (P0-001, P0-002, P0-003, P0-015)
**Impact:** Shop, Bid, Browse
**Effort:** 4h

The Heart button, Add to Cart, and Quick View are dead buttons on every product card across the entire site. This is the #1 functional gap. Fix:
- Heart → dispatch wishlist toggle event
- Add to Cart → dispatch cart add event + toast
- Quick View → self-contained modal state (not parent-dependent)
- galleryUrls → add secondary images to all mock data items

### 2. Implement Multi-Language (P0-012)
**Impact:** Multi-language clarity, market reach
**Effort:** 2-3 days

Install next-intl, extract ~500 strings, create Hindi translations, add language switcher. Without this, the site cannot serve non-English-speaking Indian users.

### 3. Make Shop Page Product-Centric (P1-002, P1-003)
**Impact:** Ability to shop, perceived premium feel
**Effort:** 3h

Remove textual content blocks from shop page. Move live stats and trending lots to compact utility bars. Product grid should be the primary content (70%+ of viewport). Remove home page CTA buttons that duplicate nav links.

### 4. Replace All Arbitrary Text Sizes with Tokens (P1-001)
**Impact:** Design system consistency, perceived quality
**Effort:** 4h

14+ files use `text-[clamp(...)]` or `text-[*px]`. Replace with the extended type scale from tokens.ts (text-display-sm, text-headline, etc.). This is the largest design system violation.

### 5. Add Newsletter to Footer + Fix Social Icons (P0-013, P1-009)
**Impact:** Trust, communication
**Effort:** 1.5h

Footer has no newsletter signup. Social icons use wrong shapes (Camera for Instagram). Add newsletter form, use proper brand icons.

### 6. Wire Search Overlay (P0-014)
**Impact:** Discovery, shop experience
**Effort:** 2h

Search icon in header is dead. Add a search overlay with:
- Autocomplete suggestions
- Recent searches
- Category filters
- Product preview cards

### 7. Add Trust Signals to Checkout (P1-007)
**Impact:** Trust, conversion rate
**Effort:** 1h

Payment step has no SSL badge, no "secured payment" text, no card brand logos. Add trust bar below payment methods.

### 8. Remove Banned Colors + Legacy Aliases (P0-016, P1-017)
**Impact:** Design system integrity, luxury feel
**Effort:** 3h

Blue/purple gradients in live-auctions-view, blue/purple avatars in auction-detail. Remove `hype-blue`/`hype-pink` from tokens.ts. Audit all mock-data palette fields.

### 9. Fix Sidebar Duplicate Route + Add Account Links to Mobile (P1-010, P1-012)
**Impact:** Navigation clarity
**Effort:** 1h

Sidebar links to `/dashboard/orders` instead of `/account/orders`. Mobile menu has no account links. Fix both.

### 10. Wire "Forgot Password" + Remove Dead OAuth Button (P0-007, P0-006)
**Impact:** Trust, auth flow
**Effort:** 30min (forgot link) + backend (OAuth)

Add "Forgot password?" link to login. Remove or hide Google OAuth button until it's implemented — a dead button erodes trust.

---

## Expected Impact

| Fix | Ability to Shop/Bid | Luxury Feel | Multi-Language |
|-----|---------------------|------------|----------------|
| Product card interactivity | +30% | +10% | — |
| Multi-language | +10% | +5% | +100% |
| Product-centric shop | +20% | +15% | — |
| Token cleanup | — | +10% | — |
| Newsletter + social icons | — | +5% | — |
| Search overlay | +15% | +5% | — |
| Checkout trust signals | +10% | +10% | — |
| Banned color removal | — | +10% | — |
| Navigation fixes | +5% | +5% | — |
| Auth fixes | +5% | +5% | — |
| **Total** | **+95%** | **+75%** | **+100%** |

## Grade Projection

| Area | Current | After P0 | After P0+P1 | Target |
|------|---------|----------|-------------|--------|
| Visual Design | B+ | A- | A | A+ |
| Functionality | C | B | A- | A |
| Navigation | B | B+ | A | A+ |
| Multi-language | F | D | A | A |
| Trust | C | B+ | A | A+ |
| Product-centricity | C+ | B+ | A | A+ |
| **Overall** | **B+** | **B+** | **A-** | **A+ (9.2/10)** |

The path from B+ to A+ requires:
1. All P0 fixes (1 week with backend)
2. All P1 fixes (1-2 weeks)
3. Multi-language implementation (2-3 days dedicated)
4. Continuous product-centric refinement

**Current Grade: B+ (8.0/10)**
**Target Grade: A+ (9.2/10)**
**Gap: 1.2 points across 6 dimensions**