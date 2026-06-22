# 16 — Multi-Language & Communication Audit

## Current State

**There is NO multi-language support in the application.**

- No `next-intl` or `next-i18next` package installed
- No locale routing (`/en/`, `/hi/`)
- No language switcher in header or footer
- No translation files (`messages/en.json`, `messages/hi.json`)
- All copy is hardcoded in English in JSX components
- No `useTranslations` hook usage

## Issues

### P0-001: No language switcher exists
**Category:** Multi-language
**Severity:** Critical

The user explicitly requested multi-language support. There is zero i18n infrastructure.

**Fix:** Implement multi-language support:

1. Install next-intl:
```bash
npm install next-intl
```

2. Create translation files:
```
messages/
  en.json  — English (default)
  hi.json  — Hindi
  ta.json  — Tamil (optional)
  te.json  — Telugu (optional)
```

3. Configure middleware:
```tsx
// src/middleware.ts
import { NextIntlMiddleware } from 'next-intl/middleware';
export default NextIntlMiddleware({
  locales: ['en', 'hi'],
  defaultLocale: 'en',
  localePrefix: 'as-needed',
});
```

4. Add language switcher to header:
```tsx
<div className="flex items-center gap-1 text-xs">
  <button onClick={() => switchLocale('en')} className={cn(locale === 'en' ? 'text-ink' : 'text-ink-muted')}>EN</button>
  <span className="text-line">/</span>
  <button onClick={() => switchLocale('hi')} className={cn(locale === 'hi' ? 'text-ink' : 'text-ink-muted')}>हिं</button>
</div>
```

### P0-002: All copy is hardcoded in JSX
**Category:** Multi-language
**Severity:** Critical

Every string in every component is hardcoded:
- "Bid. Win. Repeat." (hero)
- "The Marketplace" (shop)
- "Place Bid" (auction detail)
- "Add to Cart" (product card)
- "Complete payment" (bids)
- All filter labels, sort labels, category names
- All error messages and toasts
- All form labels and placeholders

**Fix:** Extract all strings to translation files:
```tsx
// BEFORE:
<h1>Bid. Win. Repeat.</h1>

// AFTER:
import { useTranslations } from 'next-intl';
const t = useTranslations();
<h1>{t('hero.title')}</h1>

// messages/en.json
{ "hero": { "title": "Bid. Win. Repeat." } }

// messages/hi.json
{ "hero": { "title": "बोली लगाएं। जीतें। दोहराएं।" } }
```

### P1-001: No language persistence
**Category:** Multi-language
**Severity:** Major

When multi-language is implemented, the selected language must persist across pages. next-intl handles this via cookies.

**Fix:** next-intl middleware automatically sets a cookie. No additional work needed beyond configuration.

### P1-002: No language-aware number/currency formatting
**Category:** Multi-language
**Severity:** Minor

The `formatINR` function formats in Indian English (₹1,25,000). For Hindi locale, the format should potentially change (although Indian numbering system is the same across languages).

**Fix:** Use `Intl.NumberFormat` with locale:
```tsx
new Intl.NumberFormat(locale, { style: 'currency', currency: 'INR' }).format(amount);
```

### P1-003: No language-aware date formatting
**Category:** Multi-language
**Severity:** Minor

Dates are formatted in English ("24 Jun 2026"). Should be localized.

**Fix:**
```tsx
new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', year: 'numeric' }).format(date);
```

## Communication Issues

### P1-004: Inconsistent CTA language
**Category:** Copy
**Severity:** Minor

CTAs across the site use inconsistent language:
- "Place Bid" (auction detail)
- "Bid Now" (live auctions)
- "Add to Cart" (product card)
- "Buy Now" (product card buy-now mode)
- "Complete payment" (bids)
- "Continue shopping" (cart)

**Fix:** Standardize:
- Auctions: "Place Bid" (always)
- Buy-now: "Add to Cart" (always)
- Cart: "Proceed to Checkout" (always)
- After purchase: "Continue Shopping" (always)

### P1-005: No empty state copy consistency
**Category:** Copy
**Severity:** Minor

Empty states across pages use different language:
- Shop: "No products found"
- Auctions: "No {status} items right now" + "Check back soon — new drops every day"
- Wishlist: "Your wishlist is empty"
- Bids: (no empty state)

**Fix:** Standardize empty state pattern:
```
[Icon]
[Status description]
[Helpful next action]
[CTA button]
```

### P2-001: No microcopy on forms
**Category:** Copy
**Severity:** Minor

Form fields lack helpful microcopy:
- Bid input: no "Enter ₹{minNext} or more"
- Address form: no "Use your delivery pincode"
- Card number: no "16-digit number on your card"

**Fix:** Add helper text to all form fields.

## Translation Scope (Strings to Extract)

| Page | Approximate String Count |
|------|--------------------------|
| Home | 50+ |
| Shop | 40+ |
| Live Auctions | 30+ |
| Auction Detail | 60+ |
| Cart | 20+ |
| Checkout | 40+ |
| Account Bids | 30+ |
| Account Orders | 30+ |
| Account Wishlist | 15+ |
| Account Profile | 50+ |
| Login | 15+ |
| Signup | 25+ |
| Sell With Us | 30+ |
| About | 40+ |
| Contact | 20+ |
| Header/Footer | 20+ |
| **Total** | **~500 strings** |

## Verdict

Multi-language is the largest gap in the application. It requires:
1. Installing next-intl
2. Extracting ~500 strings into translation files
3. Creating Hindi (and optionally Tamil/Telugu) translations
4. Adding a language switcher
5. Testing all pages in all languages

This is a significant effort (~2-3 days for a developer) but is essential for the Indian market. The communication issues (inconsistent CTAs, missing microcopy, inconsistent empty states) are smaller fixes that should be done alongside the i18n work.