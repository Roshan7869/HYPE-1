# Page 10 — Sell With Us (`/sell-with-us`) — `src/app/sell-with-us/page.tsx`

**Status:** 🟡 NEEDS VERIFICATION
**Components:** `SellSections` (likely)

---

## PRD Spec (04-SELL-WITH-US.md)

### Layout
```
├── Hero: "Sell on HYPE" + subtitle + CTA "Start Selling"
├── Process Steps (3-col):
│   01 List → 02 Authenticate → 03 Get Paid
│   Each: icon + title + description
├── Features (4-col grid):
│   Verified Authentication | Global Reach | Fast Payouts | Seller Protection
├── Badge Tiers (2x2 grid):
│   ├── Identity Authenticity (green)
│   ├── Certified Settlements (amber)
│   ├── Priority Support (blue)
│   └── Vault Access (gold)
├── Testimonials: Seller quotes + ratings
├── FAQ: Common seller questions
└── CTA Banner: "Ready to sell?" + "Start Listing" button
```

---

## Current Implementation
Check `src/app/sell-with-us/page.tsx` and `src/components/sell/sell-sections.tsx`:
- [ ] Hero with CTA
- [ ] 3-step process
- [ ] 4 features grid
- [ ] 2x2 badge tiers (critical visual element)
- [ ] Testimonials
- [ ] FAQ section
- [ ] CTA banner

---

## Badge Tiers Detail (Critical)
```
Each tier card:
├── Icon + Tier Name
├── Description (2-3 lines)
├── Badge pill: color-coded (green/amber/blue/gold)
└── "Learn more" link
```

---

## Tasks
- [ ] Verify all sections present and in order
- [ ] Badge tiers: 2x2 grid, correct colors (green/amber/blue/gold)
- [ ] CTA buttons link to `/dashboard/listings/new`
- [ ] Responsive: stacks to 1-col on mobile
- [ ] Animations: scroll reveal on sections
- [ ] Trust signals: seller stats, testimonials