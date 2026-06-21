# Page 13 — Warehouse Authentication Console (`/warehouse`) — **MISSING - NEEDS IMPLEMENTATION**

**Status:** ✅ BUILT — Full 2-col auth workspace created
**PRD Spec:** 35-WAREHOUSE-AUTHENTICATION.md

---

## PRD Spec

Internal logistics console for HYPE warehouse authenticators. Manages seller shipping intake, counterfeit inspection checklists, and printing physical Certificate of Authenticity (COA) tags.

### Layout
```
┌────────────────────────────────────────────────────────┐
│  NAVBAR (Station ID | Logged Authenticator ID)          │
├────────────────────────────────────────────────────────┤
│  AUTHENTICATION WORKSPACE (bg: --sand / #ede4d5)        │
│  ┌───────────────────────────┬────────────────────────┐ │
│  │ LEFT COLUMN (50%)         │ RIGHT COLUMN (50%)     │ │
│  │ Barcode Intake Panel      │ Active Inspection Check│ │
│  │ ┌───────────────────────┐ │ ┌────────────────────┐ │ │
│  │ │ Scan Barcode / SKU    │ │ │ Multi-Point Checklist│ │
│  │ │ [Input Field]         │ │ │ [ ] Box condition   │ │
│  │ └───────────────────────┘ │ │ [ ] Stitching align │ │
│  │ Order Reference details   │ │ [ ] Scent profile   │ │
│  │                           │ │ [ ] Label font SKU  │ │
│  │ Inbound Photos upload     │ │ [ ] Accessories check││
│  │                           │ └────────────────────┘ │ │
│  │                           │ Action Panel:           │ │
│  │                           │ [PASS (Print COA)]      │ │
│  │                           │ [FAIL (Generate RTO)]   │ │
│  └───────────────────────────┴────────────────────────┘ │
└────────────────────────────────────────────────────────┘
```

### 1. Barcode Intake Panel
- Scan field that maps to barcode/RFID reader input
- Keyboard shortcut listening for rapid intake
- Order mapping pulls up transaction details: Order #, Product Name & SKU, Seller Name & Tier, Buyer Shipping Address

### 2. Multi-Point Inspection Checklist
Checklist items authenticators must verify:
- [ ] Box Verification — box style, paper texture, label font size, UPC barcode scan
- [ ] Upper & Construction — stitching alignment, glue residue, stitch count on panels
- [ ] Scent Verification — industrial vs chemical glue smell detection
- [ ] Inner Label Font — size/alignment, country of origin typography, SKU mismatch
- [ ] Sole & Insoles — logo prints, stitching on strobel board, boost/cushion density
- [ ] Accessories Check — extra laces, packaging tissue, brand tags, stickers

### 3. Action Panel & Decisive States
- **PASS:** Toggles status to `Authenticated`, triggers buyer notification ("Your drop has been authenticated!"), auto-triggers COA print via browser print API, prepares delivery label to buyer
- **FAIL:** Opens rejection popup with reason selector (Counterfeit / Damaged / Used / Mismatched Size), attach inspection photos, toggles status to `Authentication Failed`, generates RTO return label to seller, computes seller penalty fee

### 4. PDF Certificate of Authenticity (COA) Print Layout
- HYPE Hologram Header (embossed graphics)
- Unique Authentication ID hash (e.g. `COA-9812-7X9B`)
- Product Parameters: Name, SKU, Size, Date verified
- Authenticator Seal — name signature graphic of the authenticator
- QR Code — dynamic link to public validation URL (`https://thehypecompany.in/verify/[COA-ID]`)

---

## Technical Requirements

### Auth & Access Control
- [ ] Warehouse authenticator role (separate from admin/buyer/seller)
- [ ] Station ID assignment per authenticator session
- [ ] Session-scoped access (no public route)

### Data
- [ ] Mock data for inbound shipments, orders awaiting authentication
- [ ] API routes: `/api/warehouse/*` (protected, authenticator role)
- [ ] Runtime store extensions for warehouse/authentication data
- [ ] Status transitions: Pending → Authenticated / Authentication Failed

### UI Components Needed
- [ ] BarcodeScanInput (text field with keyboard shortcut listener + scan animation)
- [ ] InspectionChecklist (interactive checklist with per-item photo upload)
- [ ] ActionPanel (PASS / FAIL buttons with confirmation dialogs)
- [ ] RejectionPopup (reason selector + photo upload + notes textarea)
- [ ] COAPreview (print-preview modal with COA layout)
- [ ] OrderReferenceCard (displays order details from scan lookup)
- [ ] StationHeader (navbar showing Station ID + Authenticator name)
- [ ] VerificationStatusBadge (Pending / Authenticated / Failed)

### Integrations
- [ ] Browser print API for COA + shipping labels
- [ ] Zebra ZD220 label printer support via raw browser printing

---

## Files to Create
```
src/app/warehouse/
├── layout.tsx              # Warehouse shell + StationHeader
├── page.tsx                # Main authentication workspace (2-col split)
├── api/
│   └── route.ts            # API: scan lookup, pass/fail actions
└── components/
    ├── barcode-input.tsx    # Barcode/RFID scan input field
    ├── inspection-list.tsx  # Multi-point checklist
    ├── action-panel.tsx     # PASS/FAIL action buttons
    ├── rejection-popup.tsx  # Fail reason + photo upload modal
    ├── coa-preview.tsx      # Certificate of Authenticity print layout
    └── order-card.tsx       # Order reference details card
```

---

## Dependencies
- **Requires:** 00-DESIGN-SYSTEM-FOUNDATION (tokens/fonts), runtime-store patterns
- **Blocks:** 14-LOGISTICS-INFRA (triggers outbound dispatch on PASS)
- **Related:** 12-ADMIN-PORTAL (admin can view warehouse activity from Analytics)

---

## Effort Estimate: ~12 hours
- Warehouse shell + layout: 2h
- Barcode intake + order lookup: 2h
- Inspection checklist: 3h
- Action panel + pass/fail logic: 2h
- COA print layout: 2h
- Rejection popup + RTO flow: 1h
