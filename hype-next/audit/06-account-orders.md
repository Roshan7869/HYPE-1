# 06 — Account: My Orders Audit

**File:** `src/app/account/orders/page.tsx` (246 lines)

## Current Architecture

- AccountShell wrapper with breadcrumb
- Filter tabs: All / Processing / Shipped / Delivered / Cancelled / Returns
- Search bar (useState-based)
- Inline mock data (4 orders)
- Links to `/account/orders/[id]` detail page

## Issues

### P1-001: Inline mock data — not wired to backend
**Category:** Functionality
**Severity:** Major
**File:** `src/app/account/orders/page.tsx` lines 30-80

4 hardcoded orders with fake data. No API call, no real state.

**Fix:** Replace with API call to `/api/account/orders?status={tab}&q={search}`.

### P1-002: No order tracking integration
**Category:** Functionality
**Severity:** Major
**File:** `src/app/account/orders/page.tsx` lines 100-180

Orders show status badges (Processing, Shipped, Delivered) but no:
- Tracking number
- Carrier name
- Tracking link
- Estimated delivery date
- Shipping progress timeline

**Fix:** Add tracking info to each order card:
```tsx
{order.trackingNumber && (
  <div className="flex items-center gap-2 text-sm text-muted">
    <Truck className="h-4 w-4" />
    <span>{order.carrier} · {order.trackingNumber}</span>
    <Link href={order.trackingUrl} className="font-semibold text-ink underline">
      Track
    </Link>
  </div>
)}
```

### P1-003: No inline actions on order cards
**Category:** Functionality
**Severity:** Major
**File:** `src/app/account/orders/page.tsx` lines 100-180

Order cards show status and "View details" link but no inline actions:
- No "Cancel order" button (for Processing status)
- No "Return item" button (for Delivered status)
- No "Reorder" button
- No "Download invoice" button
- No "Leave review" button

**Fix:** Add contextual action buttons based on order status:
```tsx
{order.status === "Processing" && (
  <Button variant="outline" size="sm" onClick={() => cancelOrder(order.id)}>
    Cancel Order
  </Button>
)}
{order.status === "Delivered" && (
  <>
    <Button variant="outline" size="sm" onClick={() => initiateReturn(order.id)}>
      Return Item
    </Button>
    <Button variant="outline" size="sm" onClick={() => reorder(order.id)}>
      Buy Again
    </Button>
  </>
)}
```

### P1-004: No estimated delivery date shown
**Category:** Functionality
**Severity:** Minor

Orders show "Expected: DD MMM" but this is a static date in mock data. No dynamic calculation from order date + shipping time.

**Fix:** Show "Expected delivery: 3-5 days" or "Arriving Tuesday, 24 Jun"

### P2-001: Search only filters by order ID
**Category:** Functionality
**Severity:** Minor
**File:** `src/app/account/orders/page.tsx` line 25

```tsx
const filtered = ORDERS.filter(o => o.id.toLowerCase().includes(q.toLowerCase()));
```

Search only matches order ID. Should also match product name, status, date.

**Fix:**
```tsx
const filtered = ORDERS.filter(o => 
  o.id.toLowerCase().includes(q.toLowerCase()) ||
  o.items.some(i => i.name.toLowerCase().includes(q.toLowerCase())) ||
  o.status.toLowerCase().includes(q.toLowerCase())
);
```

### P2-002: Tab counts not computed from data
**Category:** Functionality
**Severity:** Minor

Same issue as My Bids — tab counts are hardcoded.

### P2-003: No date range filter
**Category:** Functionality
**Severity:** Minor

No "Last 30 days", "Last 6 months", "2026" date filter. For users with many orders, finding old orders requires scrolling.

**Fix:** Add date range dropdown filter.

### P2-004: No export/download option
**Category:** Functionality
**Severity:** Minor

No "Download order history" (CSV/PDF) option. Useful for business buyers with GSTIN.

**Fix:** Add "Export" button that downloads CSV of filtered orders.

## What's Working

- AccountShell wrapper with breadcrumb — consistent
- 6 filter tabs (All, Processing, Shipped, Delivered, Cancelled, Returns) — comprehensive
- Search bar — functional for order ID
- Order cards with: product image, order ID, date, items count, total, status badge
- Status badges use semantic colors (processing=warning, shipped=info, delivered=success, cancelled=error)
- Links to order detail page
- Responsive layout (1 column mobile, 2 column desktop)
- Expected delivery date shown (though static)

## Verdict

The My Orders page has solid structure with comprehensive status tabs. The main gaps are: (1) no inline actions (cancel, return, reorder, invoice), (2) no tracking integration, (3) mock data needs API, and (4) search is too narrow. Adding contextual action buttons would significantly improve usability without architectural changes.