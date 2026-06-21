# Page 12 — Admin Portal (`/admin`) — **MISSING - NEEDS IMPLEMENTATION**

**Status:** ✅ BUILT — All 7 files created
**PRD Spec:** 34-ADMIN-PORTAL.md

---

## PRD Spec

### Layout
```
Sidebar Navigation (fixed left, 280px):
├── Dashboard Overview
├── Seller Onboarding (KYC approvals)
├── Catalog Management
├── Escrow & Disputes
├── Analytics & Reports
└── Settings

Main Content:
```

### 1. Dashboard Overview
```
Stat Cards: Total Sellers | Pending KYC | Active Disputes | GMV (30d)
Recent Activity Feed: KYC approvals, disputes opened, catalog changes
Quick Actions: Approve Seller, Resolve Dispute, Edit Catalog
```

### 2. Seller Onboarding (KYC Approvals)
```
Tabs: Pending | Approved | Rejected | Flagged
Table:
├── Seller Name + Store Name
├── Email + Phone
├── Documents: PAN, GST, Bank Statement (view/download)
├── Status Badge: Pending Review / Approved / Rejected
├── Submitted Date
└── Actions: View Details → Approve / Reject / Request More

Detail Modal:
├── All submitted documents (image viewer)
├── Verification checklist
├── Notes textarea (internal)
├── Approve button (green) / Reject button (red) + reason
└── Auto-notify seller on decision
```

### 3. Catalog Management
```
Tabs: All Products | Flagged | Pending Review
Filters: Category, Brand, Status, Date Range
Table:
├── Thumbnail + Title + Brand
├── Seller (link to seller profile)
├── Status: Live / Draft / Flagged / Removed
├── Current Bid / Price
├── Reports Count
└── Actions: View / Edit / Remove / Restore

Bulk Actions: Remove selected, Flag selected, Export CSV
```

### 4. Escrow & Disputes
```
Tabs: Open | In Review | Resolved | Escalated
Table:
├── Dispute ID + Type (Authenticity / Not as Described / Shipping / Other)
├── Order # + Item
├── Buyer + Seller
├── Amount in Escrow
├── Opened Date
├── SLA Timer (48h / 72h)
└── Actions: View → Mediate

Detail View:
├── Evidence: Buyer photos, Seller response, Authentication cert
├── Chat log (buyer-seller-admin)
├── Decision: Refund Buyer / Release to Seller / Partial
├── Notes (internal)
└── Resolution timestamp
```

### 5. Analytics & Reports
```
Date Range Picker (7d/30d/90d/Custom)
Charts (recharts):
├── GMV Trend (line)
├── New Sellers (bar)
├── KYC Approval Rate (funnel)
├── Dispute Rate by Category (pie)
├── Top Categories by Volume
└── Seller Retention Cohort
Export: PDF report, CSV data
```

### 6. Settings
```
├── Platform Fees: % per category (editable table)
├── Commission Tiers: Volume-based discounts
├── Authentication Standards: Checklist template
├── Dispute SLA: Timers per type
├── Notification Templates: Email/SMS for KYC, disputes, payouts
└── Admin Users: Add/remove admin, roles (Super / Moderator / Viewer)
```

---

## Technical Requirements

### Auth & Access Control
- [ ] Admin-only route protection (check user.role === 'admin')
- [ ] Role-based permissions (Super Admin / Moderator / Viewer)
- [ ] Audit log for all admin actions

### Data
- [ ] Mock data for sellers, disputes, catalog items
- [ ] API routes: /api/admin/* (protected)
- [ ] Runtime store extensions for admin data

### UI Components Needed
- [ ] AdminSidebar (collapsible, mobile drawer)
- [ ] DataTable with sort, filter, pagination, bulk actions
- [ ] Document Viewer (PDF/image modal with zoom)
- [ ] Status Badge components (consistent with design system)
- [ ] Chart widgets (recharts)
- [ ] Rich text editor for notification templates

---

## Files to Create
```
src/app/admin/
├── layout.tsx          # Admin shell + sidebar
├── page.tsx            # Dashboard overview
├── onboarding/
│   ├── page.tsx        # KYC approvals
│   └── [id]/page.tsx   # Seller detail modal
├── catalog/
│   └── page.tsx        # Catalog management
├── disputes/
│   ├── page.tsx        # Disputes list
│   └── [id]/page.tsx   # Dispute detail
├── analytics/
│   └── page.tsx        # Reports + charts
└── settings/
    └── page.tsx        # Platform settings
```

---

## Dependencies
- **Requires:** 00-DESIGN-SYSTEM-FOUNDATION, dashboard shell patterns
- **Blocks:** None (leaf feature)

---

## Effort Estimate: ~16 hours
- Admin shell + sidebar: 3h
- KYC onboarding: 4h
- Catalog management: 3h
- Disputes: 3h
- Analytics: 2h
- Settings: 1h