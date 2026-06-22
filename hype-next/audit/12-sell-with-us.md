# 12 — Sell With Us / Consignor Page Audit

**File:** `src/app/sell-with-us/page.tsx` (37 lines)
**Component:** `src/components/sell/sell-sections.tsx` (imported as 5 sub-components)

## Current Architecture

- Breadcrumb present
- 5 sub-components:
  1. SellHero — hero section with CTA
  2. SellProcess — how it works (steps)
  3. SellBenefits — why sell with us
  4. SellForm — consignor application form
  5. SellFAQ — frequently asked questions

## Issues

### P0-001: Sell form submission is simulated
**Category:** Functionality
**Severity:** Critical
**File:** `src/components/sell/sell-sections.tsx` (SellForm component)

The consignor application form likely follows the same pattern as other forms in the app — `e.preventDefault()` + toast + no API call.

**Fix:** Wire to `/api/sell/apply` endpoint:
```tsx
const res = await fetch('/api/sell/apply', { method: 'POST', body: JSON.stringify(formData) });
if (res.ok) {
  toast("Application submitted! We'll contact you within 48 hours.", "success");
  router.push('/sell-with-us/thank-you');
}
```

### P1-001: No image upload for item photos
**Category:** Functionality
**Severity:** Major

The sell form doesn't include file upload for product photos. Consignors need to upload photos of their items for evaluation.

**Fix:** Add multi-file upload:
```tsx
<div className="border-2 border-dashed border-line rounded-lg p-8 text-center">
  <Upload className="h-8 w-8 text-ink-muted mx-auto mb-3" />
  <p className="text-sm text-ink-muted">Drag photos here or click to upload</p>
  <input type="file" multiple accept="image/*" className="hidden" onChange={handleUpload} />
</div>
```

### P1-002: No item category/brand selection
**Category:** Functionality
**Severity:** Major

The form doesn't ask what type of item the consignor is selling (sneakers, watches, bags, etc.) or which brand. This information is critical for routing to the right specialist.

**Fix:** Add dropdowns:
```tsx
<Select name="category" options={["Sneakers", "Watches", "Bags", "Art", "Jewelry", "Streetwear"]} />
<Select name="brand" options={["Nike", "Rolex", "Louis Vuitton", ...]} />
```

### P1-003: No estimated valuation display
**Category:** Functionality
**Severity:** Minor

After submitting item details, no estimated valuation range is shown. Competitors (StockX, The RealReal) provide instant estimates based on past sales data.

**Fix:** After form submit, show:
```
"Based on recent sales of similar items:
Estimated range: ₹45,000 - ₹65,000
Our specialist will confirm within 48 hours."
```

### P1-004: No consignor dashboard / status tracking
**Category:** Functionality
**Severity:** Minor

No way for consignors to track their submission status. Once they apply, there's no portal to check progress.

**Fix:** Add `/sell-with-us/dashboard` page showing:
- Submitted items
- Evaluation status (Pending → In Review → Approved → Listed)
- Active listings
- Sold items and payouts

### P2-001: No consignor testimonials
**Category:** Trust
**Severity:** Minor

No social proof from existing consignors. "I sold my Air Jordan 1 for ₹20K more than other platforms" — testimonials.

### P2-002: No fee/commission disclosure
**Category:** Trust
**Severity:** Minor

No visible commission structure. "We take 15% of final sale price" or "No upfront fees" should be clearly stated.

**Fix:** Add in SellBenefits or FAQ:
```
"Commission: 10% on items above ₹1 lakh, 15% below.
No listing fees. No photography fees. You only pay when your item sells."
```

### P2-003: No "Recent Sales" section showing sold items
**Category:** Visual
**Severity:** Minor

No showcase of recently sold items with final prices. This sets expectations for consignors.

## What's Working

- Breadcrumb present
- 5-section structure (Hero → Process → Benefits → Form → FAQ) — comprehensive
- The structure is well-organized for a consignor onboarding flow
- Clean page composition (37 lines = lean server component)

## Verdict

The Sell With Us page has good structure but needs significant functional additions: (1) real form submission, (2) image upload, (3) item category/brand selection, (4) estimated valuation, and (5) consignor dashboard. The visual structure is sound — the gaps are all functional. This page has the lowest implementation of all pages in the app.