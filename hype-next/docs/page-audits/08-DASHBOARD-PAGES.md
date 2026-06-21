# Page 08 — Seller Dashboard Pages

**Status:** 🟡 NEEDS VERIFICATION
**Pages:** Create Listing Wizard (6 steps), My Listings, Orders, Payouts, Analytics, Settings

---

## Create Listing Wizard — 6 Steps (PRD 05-07, 22-23)

### Step 1: Create Listing (`/dashboard/listings/new`) — 05-DASHBOARD-CREATE-LISTING.md
```
├── Product Search: autocomplete + trending grid
├── Demand Badges: "High Demand" / "Selling Fast" / "Trending"
└── CTA: "Start Listing" → Step 2
```

### Step 2: Details (`/dashboard/listings/new/details`) — 06-DASHBOARD-LISTING-DETAILS.md
```
6-step stepper at top: Details → Photos → Size → Condition → Pricing → Review
├── Category select
├── Brand select
├── Model/Name input
├── Colorway input
├── Release Year
├── Style Code
├── Description (rich text)
└── Tags (add/remove chips)
```

### Step 3: Size (`/dashboard/listings/new/size`) — 07-DASHBOARD-SELECT-SIZE.md
```
Size grid with bid/ask prices per size
├── UK/US/EU toggle
├── Size buttons with: Highest Bid | Lowest Ask | Last Sale
├── Condition select per size (DS/VNDS/Used)
└── "Set prices for all sizes" bulk action
```

### Step 4: Photos (`/dashboard/listings/new/photos`) — 22-DASHBOARD-ADD-PHOTOS.md
```
Drag-drop upload zone (max 10)
├── Reorder: drag handles
├── Set cover: star icon
├── Delete: trash icon
├── Tips sidebar: lighting, angles, defects
└── Min 3 photos required
```

### Step 5: Condition (`/dashboard/listings/new/condition`)
```
Condition assessment:
├── Overall: DS / VNDS / Used
├── Defects checklist: Sole wear, Creasing, Stains, Box damage, Missing tags
├── Notes textarea
└── Auto-suggests condition based on defects
```

### Step 6: Pricing & Review (`/dashboard/listings/new/pricing`) — 23-DASHBOARD-PRICING.md
```
├── Sale Type: Auction / Fixed Price / Both
├── Auction: Reserve price, Starting bid, Duration (3/5/7/10/14 days)
├── Fixed: Buy Now price
├── Fee Breakdown: Platform fee (8%), Payment gateway (2%), Shipping
├── Estimated Payout calculator
└── Review all steps → "Publish Listing"
```

---

## My Listings (`/dashboard/listings`) — PRD 24-DASHBOARD-MY-LISTINGS.md

### Spec
```
Tabs: Active | Drafts | Paused | Sold
Table/List:
├── Cover image + Title + Size
├── Type badge: Auction / Fixed / Both
├── Status: Live / Ending Soon / Draft / Paused / Sold
├── Current Bid / Price
├── Watchers / Views
├── Actions: Edit / Pause / Relist / View
└── Bulk actions: Pause selected / Delete drafts
```

---

## Dashboard Orders (`/dashboard/orders`) — PRD 08-DASHBOARD-ORDERS.md

### Spec
```
Stat Cards: Total Orders | Pending | Shipped | Delivered | Cancelled
Tabs: All | Pending | Processing | Shipped | Delivered | Cancelled
Order Table:
├── Order # + Date + Buyer
├── Items (thumbnail + title)
├── Sale Price
├── Commission
├── Payout
├── Status + Timeline
└── Actions: Print Label / Mark Shipped / View
Insights Sidebar: Conversion rate, Avg ship time, Buyer ratings
```

---

## Dashboard Payouts (`/dashboard/payouts`) — PRD 09-DASHBOARD-PAYOUTS.md

### Spec
```
├── Pending Payout Card: Amount + "Initiate Payout" CTA
├── Commission Structure: Tiered table
├── History Table: Date | Order # | Item | Sale | Commission | Payout | Status
├── CSV Export button
└── Bank Details: Account + IFSC + Verification status
```

---

## Dashboard Analytics (`/dashboard/analytics`) — PRD 25-DASHBOARD-ANALYTICS.md

### Spec
```
Stat Cards: Views | Bids | Revenue | Conversion Rate
Revenue Chart: 30d line chart (recharts)
Top Listings Table: Title | Views | Bids | Revenue | Conversion
Bid Activity: Heatmap or timeline
Funnel: Impressions → Views → Bids → Sales
```

---

## Dashboard Settings (`/dashboard/settings`) — PRD 26-DASHBOARD-SETTINGS.md

### Spec
```
Sections:
├── Payout Preferences: Bank details, Auto-payout threshold, Schedule
├── Notifications: Email/SMS for bids, sales, payouts, messages
├── Shipping: Default carrier, Packaging, Return address
├── Store Branding: Logo, Banner, Bio, Social links
└── Account: Email, Password, 2FA, Delete store
```

---

## Tasks

### Verify All Dashboard Pages
- [ ] Stepper navigation works (next/back, URL sync)
- [ ] Form validation per step
- [ ] Draft auto-save to localStorage
- [ ] Image upload: drag-drop, reorder, cover, delete
- [ ] Size grid: bid/ask prices editable
- [ ] Pricing: fee calculator updates in real-time
- [ ] Publish: creates auction in mock data
- [ ] My Listings: tabs filter correctly
- [ ] Orders: status updates, print label
- [ ] Payouts: CSV export works
- [ ] Analytics: charts render (recharts)
- [ ] Settings: all forms save

### Shared Dashboard Shell
- [ ] Sidebar: seller name, rating, nav links, embossed "HYPE" watermark
- [ ] Responsive: sidebar collapses < 1000px
- [ ] Header: page title + actions

---

## Dependencies
- **Requires:** 00-DESIGN-SYSTEM-FOUNDATION
- **Blocks:** None

---

## Files to Check
- `src/app/dashboard/listings/new/page.tsx` (step 1)
- `src/app/dashboard/listings/new/details/page.tsx` (step 2)
- `src/app/dashboard/listings/new/size/page.tsx` (step 3)
- `src/app/dashboard/listings/new/photos/page.tsx` (step 4)
- `src/app/dashboard/listings/new/condition/page.tsx` (step 5)
- `src/app/dashboard/listings/new/pricing/page.tsx` (step 6)
- `src/app/dashboard/listings/page.tsx` (my listings)
- `src/app/dashboard/orders/page.tsx`
- `src/app/dashboard/payouts/page.tsx`
- `src/app/dashboard/analytics/page.tsx`
- `src/app/dashboard/settings/page.tsx`
- `src/app/dashboard/layout.tsx` (shell + sidebar)