# 10 — Cart & Checkout Audit

**Files:**
- `src/app/cart/page.tsx` (302 lines)
- `src/app/checkout/page.tsx` (557 lines)

## Cart Page

### Current Architecture

- Product list with image, name, size, price, quantity
- Remove and save-to-wishlist actions
- Order summary sidebar (subtotal, shipping, tax, total)
- Empty cart state
- "Continue shopping" link

### Cart Issues

### P1-001: Cart actions are simulated
**Category:** Functionality
**Severity:** Major
**File:** `src/app/cart/page.tsx` lines 30-50

Quantity changes and removals work locally (useState) but don't persist. No API integration.

### P1-002: No "Save for later" functionality
**Category:** Functionality
**Severity:** Minor
**File:** `src/app/cart/page.tsx` line 120

```tsx
<button onClick={() => toast("Saved to wishlist", "info")}>
  <Heart className="h-3.5 w-3.5" /> Save
</button>
```

Button shows toast but doesn't actually move item to wishlist.

**Fix:** Wire to wishlist API and remove from cart.

### P1-003: No shipping calculator
**Category:** Functionality
**Severity:** Minor

Shipping shows "FREE" for all items. No pincode-based shipping calculation. For a marketplace with varying item sizes/weights, this is insufficient.

**Fix:** Add pincode input → calculate shipping cost based on item and destination.

### P2-001: No "You might also like" recommendations
**Category:** Functionality
**Severity:** Minor

Cart page doesn't show product recommendations. Adding "Complete your look" or "Frequently bought together" increases AOV.

### P2-002: No promo code input
**Category:** Functionality
**Severity:** Minor

No promo code / coupon input field. Standard for e-commerce.

**Fix:** Add promo code input in order summary:
```tsx
<div className="flex gap-2">
  <Input placeholder="Promo code" />
  <Button variant="outline" size="sm">Apply</Button>
</div>
```

## Checkout Page

### Current Architecture

- 3-step flow: Shipping → Payment → Review
- Step indicator at top
- Address form (name, phone, pincode, address, city, state)
- Payment methods: Card, UPI, Net Banking, COD
- Order review with item list and totals
- "Place Order" button
- Success state

### Checkout Issues

### P0-001: Place Order is simulated
**Category:** Functionality
**Severity:** Critical
**File:** `src/app/checkout/page.tsx` lines 500-520

```tsx
async function placeOrder() {
  setPlacing(true);
  await new Promise((r) => setTimeout(r, 1500));
  setPlacing(false);
  setDone(true);
}
```

No payment processing, no order creation, no confirmation email. Just a 1.5s delay then success screen.

### P0-002: No payment gateway integration
**Category:** Functionality
**Severity:** Critical
**File:** `src/app/checkout/page.tsx` lines 350-450

Payment method selection (Card/UPI/Net Banking/COD) is purely visual. No Razorpay/Cashfree/Stripe integration. Card number field exists but doesn't validate or process.

**Fix:** Integrate Cashfree (already used for Kaari) or Razorpay:
```tsx
import Cashfree from 'cashfree-dropin';

async function placeOrder() {
  const { payment_session_id } = await fetch('/api/orders/create', { method: 'POST', body: ... });
  Cashfree.pay({
    paymentSessionId: payment_session_id,
    onSuccess: () => router.push('/checkout/success'),
    onFailure: () => setError('Payment failed'),
  });
}
```

### P0-003: No guest checkout option
**Category:** Functionality
**Severity:** Critical
**File:** `src/app/checkout/page.tsx`

Checkout requires no login state check, but also doesn't offer explicit "Guest checkout" vs "Login" choice. Users who aren't logged in can proceed, but there's no clear communication about account creation.

**Fix:** Add at checkout start:
```
[ Login to your account ]  [ Continue as Guest ]
```

### P1-001: Arbitrary text sizes
**Category:** Design System
**Severity:** Major
**File:** `src/app/checkout/page.tsx` lines 344, 350
**Code:** `text-[clamp(44px,5.5vw,72px)]`, `text-[clamp(28px,3.5vw,44px)]`
**Fix:** Use `text-display-sm` and `text-headline` from tokens.

### P1-002: No address autocomplete
**Category:** Functionality
**Severity:** Minor

No Google Places API or Indian address autocomplete (Pincode-based). Users manually type full address.

**Fix:** Add pincode → auto-fill city/state (Indian postal API).

### P1-003: No order notes field
**Category:** Functionality
**Severity:** Minor

No "Delivery instructions" or "Order notes" field. Useful for gift messages or delivery preferences.

### P1-004: Card validation is client-side only
**Category:** Functionality
**Severity:** Minor
**File:** `src/app/checkout/page.tsx` line 380

Card number input has no formatting (spaces every 4 digits) or validation (Luhn check).

**Fix:** Format card number as user types:
```tsx
const formatCardNumber = (val: string) => val.replace(/\D/g, '').slice(0, 16).replace(/(\d{4})/g, '$1 ').trim();
```

### P1-005: No "Back to cart" from checkout
**Category:** Navigation
**Severity:** Minor

No way to go back to cart from checkout. Users who want to modify cart must use browser back button.

**Fix:** Add "Back to Cart" link in step indicator area.

### P1-006: No trust signals at payment step
**Category:** Trust
**Severity:** Major
**File:** `src/app/checkout/page.tsx` lines 350-450

Payment step has no:
- SSL/secure payment badge
- "Your payment is secured" text
- PCI compliance indicator
- Trust badges (Visa, Mastercard, RuPay, UPI logos)

**Fix:** Add below payment methods:
```tsx
<div className="flex items-center gap-3 rounded-md bg-cream-2 p-4">
  <Lock className="h-5 w-5 text-success" />
  <p className="text-sm text-muted">256-bit encrypted payment. Your card details are never stored.</p>
</div>
<div className="mt-3 flex items-center gap-2 opacity-60">
  <VisaIcon /> <MastercardIcon /> <RuPayIcon /> <UPIIcon />
</div>
```

### P2-001: Success state is minimal
**Category:** Visual
**Severity:** Minor
**File:** `src/app/checkout/page.tsx` lines 520-557

Success state shows checkmark, "Order placed!" text, order number, and "Continue shopping" link. Good but could add:
- Estimated delivery date
- Order tracking link
- "Add to wishlist" for purchased items
- Share purchase on social

### P2-002: No express checkout
**Category:** Functionality
**Severity:** Minor

No Apple Pay / Google Pay express checkout button. For mobile users, this reduces checkout friction significantly.

### P2-003: Step indicator is visual-only
**Category:** Visual
**Severity:** Minor

Steps (Shipping → Payment → Review) are shown but not clickable. Users can't go back to a previous step without using the form's "Back" button.

**Fix:** Make step indicators clickable to navigate between completed steps.

## What's Working

- 3-step checkout flow — standard and clear
- Address form with all Indian fields (name, phone, pincode, address, city, state)
- Payment method tabs (Card, UPI, Net Banking, COD) — comprehensive for India
- Order summary with subtotal, shipping, tax, total — transparent
- "Place Order" button with loading state — good UX
- Success state with order number — provides confirmation
- Responsive layout (stacks on mobile)
- Empty cart state — well-designed
- "Continue shopping" links — navigation aid
- Breadcrumb present

## Verdict

The cart and checkout pages have solid structure and flow. The 3-step checkout is the right pattern. The critical issues are: (1) no payment gateway integration (P0), (2) no guest checkout option (P0), (3) no trust signals at payment step (P1), and (4) arbitrary text sizes (P1). The visual design is good — the issues are primarily backend integration. Adding trust signals is a quick UX win that doesn't require backend changes.