# Page 07 — Account Pages (Buyer)

**Status:** 🟡 NEEDS VERIFICATION
**Pages:** My Bids, My Orders, Order Detail, Wishlist, Profile

---

## My Bids (`/account/bids`) — PRD 17-MY-BIDS.md

### Spec
```
Tabs: Active | Won | Lost
Each tab: Bid cards with:
├── Product image + title + brand
├── Status badge: "Winning" / "Outbid" / "Won" / "Lost"
├── Current bid / Your bid
├── Timer (active) or "Ended"
└── Actions: "Increase Bid" / "View Lot" / "Pay Now"
```

### Current
Check `src/app/account/bids/page.tsx`:
- [ ] Three tabs
- [ ] Bid cards with correct info
- [ ] Status badges styled correctly
- [ ] Timer on active bids
- [ ] Actions work

---

## My Orders (`/account/orders`) — PRD 18-MY-ORDERS.md

### Spec
```
Filters: All | Active | Delivered | Cancelled
Order cards:
├── Order # + Date + Status badge
├── Product image + title + qty
├── Total amount
├── Actions: "View Details" / "Track" / "Reorder"
└── Pagination
```

### Current
Check `src/app/account/orders/page.tsx`:
- [ ] Filter tabs
- [ ] Order cards
- [ ] Status badges (processing, shipped, delivered, cancelled)
- [ ] Pagination

---

## Order Detail (`/account/orders/[id]`) — PRD 19-ORDER-DETAIL.md

### Spec
```
├── Status Timeline: Ordered → Confirmed → Shipped → Delivered (with dates)
├── Order Items: image, title, size, price, qty
├── Shipping Address (formatted)
├── Price Breakdown: Subtotal + Shipping + Tax = Total
├── Payment Method
└── Actions: "Track Shipment" / "Download Invoice" / "Return"
```

### Current
Check `src/app/account/orders/[id]/page.tsx`:
- [ ] Status timeline with dates
- [ ] Items list
- [ ] Address formatted
- [ ] Price breakdown
- [ ] Track/Invoice/Return actions

---

## Wishlist (`/account/wishlist`) — PRD 20-WISHLIST.md

### Spec
```
Grid of saved items:
├── Product image + title + brand
├── Current price + "Price dropped X%" badge
├── "Move to Bag" / "Remove" actions
└── Price alert toggle per item
```

### Current
Check `src/app/account/wishlist/page.tsx`:
- [ ] Grid layout
- [ ] Price drop badges
- [ ] Move to bag / remove
- [ ] Price alert toggle

---

## Profile (`/account/profile`) — PRD 21-PROFILE.md

### Spec
```
Sections:
├── Personal Info: Name, Email, Phone, Avatar upload
├── Addresses: List + Add/Edit/Delete + Set default
├── Password: Current + New + Confirm + Strength meter
├── Notifications: Email/SMS toggles per type
└── Danger Zone: Delete account
```

### Current
Check `src/app/account/profile/page.tsx`:
- [ ] Personal info form
- [ ] Address management
- [ ] Password change with strength meter
- [ ] Notification preferences
- [ ] Delete account (with confirmation)

---

## Tasks
- [ ] Verify all 5 pages exist and render
- [ ] Check data fetching (useSession, runtime store)
- [ ] Verify forms work (validation, submission, toasts)
- [ ] Check responsive layouts
- [ ] Verify status badges use correct colors (green/amber/red/ink)
- [ ] Test avatar upload (if implemented)
- [ ] Test address CRUD
- [ ] Test password strength meter