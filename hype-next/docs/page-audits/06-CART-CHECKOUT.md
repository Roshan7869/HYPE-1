# Page 06 — Cart (`/cart`) & Checkout (`/checkout`)

**Status:** 🟡 NEEDS VERIFICATION
**Files:** `src/app/cart/page.tsx`, `src/app/checkout/page.tsx`

---

## Cart Page (`/cart`)

### PRD Spec (14-CART.md)
```
Layout:
├── Header: "Your Bag" + item count
├── Cart Items List:
│   ├── Product: image, title, size, condition, price
│   ├── Qty selector (1-5)
│   ├── Line total
│   └── Remove (trash icon)
├── Promo Code: Input + "Apply" button
├── Order Summary (sticky right):
│   ├── Subtotal
│   ├── Shipping: "Calculated at checkout"
│   ├── Tax: "Included"
│   └── Total (large)
├── CTA: "Continue to Checkout" (full width, solid black)
└── Trust: "Authenticated · Insured · 7-day returns"
```

### Current Implementation
Check `src/app/cart/page.tsx` for:
- [ ] Correct layout structure
- [ ] Promo code input
- [ ] Sticky order summary
- [ ] Quantity selectors
- [ ] Remove functionality
- [ ] Empty state

---

## Checkout Page (`/checkout`)

### PRD Spec (15-CHECKOUT.md)
```
Single-page.tsx
```
Single-page accordion-style checkout:

1. Contact Information
   ├── Email + Phone
   └── "Ship to different address" toggle

2. Shipping Address
   ├── Full Name, Phone
   ├── Address Line 1, Line 2
   ├── City, State, PIN
   └── Save address checkbox

3. Shipping Method
   ├── Standard (3-5 days) — FREE
   ├── Express (1-2 days) — ₹299
   └── Pickup point — FREE

4. Payment
   ├── UPI (PhonePe, Google Pay, Paytm)
   ├── Credit/Debit Card
   ├── Net Banking
   ├── COD (if eligible) — ₹50 fee
   └── Wallet Balance (if any)

5. Order Review
   ├── Items list with prices
   ├── Subtotal, Shipping, Tax, Total
   └── "Place Order" (solid black, full width)
```

### Current Implementation
Check `src/app/checkout/page.tsx` for:
- [ ] Accordion steps
- [ ] Contact info
- [ ] Shipping address form
- [ ] Shipping method selection
- [ ] Payment methods (UPI, Card, Net Banking, COD)
- [ ] Order review with totals
- [ ] Place Order CTA
- [ ] India localization (PIN, states, phone format)

---

## Tasks

### Cart Page
- [ ] Verify layout matches PRD
- [ ] Promo code: API integration (or mock)
- [ ] Quantity update: debounced API call
- [ ] Remove item: confirmation toast
- [ ] Empty state: "Your bag is empty" + "Continue Shopping" link
- [ ] Sticky summary on scroll
- [ ] Mobile: summary collapses to bottom sheet

### Checkout Page
- [ ] Accordion: one open at a time, validated before next
- [ ] Contact: email validation, phone (10 digits)
- [ ] Address: PIN validation (6 digits), state dropdown
- [ ] Shipping: radio selection, price updates total
- [ ] Payment: UPI intent / card form / COD eligibility
- [ ] Order review: all items, correct totals
- [ ] Place Order: loading state, redirect to confirmation
- [ ] Form persistence: localStorage draft save
- [ ] Mobile: sticky CTA bar

### Shared
- [ ] Use `formatINR` for all prices
- [ ] Toast notifications for errors/success
- [ ] Loading states on all async actions
- [ ] Accessibility: labels, focus management, ARIA

---

## Dependencies
- **Requires:** 00-DESIGN-SYSTEM-FOUNDATION
- **Blocks:** Order confirmation page

---

## Files to Check/Modify
- `src/app/cart/page.tsx`
- `src/app/checkout/page.tsx`
- `src/components/checkout/*` (if any)