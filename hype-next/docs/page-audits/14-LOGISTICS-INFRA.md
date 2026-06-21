# Page 14 — Logistics & Technical Infrastructure — **MISSING - INFRASTRUCTURE SPEC**

**Status:** ⚡ PARTIAL — 6 infra files created (shipment APIs, webhook, socket hook, notifications)
**PRD Spec:** 36-LOGISTICS-AND-INFRASTRUCTURE.md

---

## PRD Spec

Technical infrastructure spec covering 3PL integrations, WebSocket bidding engine, notification matrix, and payment webhook verification. This is not a single page but a cross-cutting infrastructure layer.

### 1. 3PL Logistics Workflow (Shiprocket / Delhivery API)

#### Flow A: Seller to Warehouse (Inbound Consignment)
- **Trigger:** Seller confirms sale/consignment
- **API Action:** `POST /shipments/pickup`
- **Payload:** Seller pickup address, product dimensions (33×20×12cm, 1.5kg standard shoe box), warehouse destination address
- **Returns:** Inbound AWB Number + PDF Shipping Label emailed to seller

#### Flow B: Warehouse to Buyer (Outbound Authenticated)
- **Trigger:** Authenticator clicks PASS on Warehouse Console
- **API Action:** `POST /shipments/dispatch`
- **Payload:** Warehouse pickup address, buyer delivery address, invoice values
- **Returns:** Outbound AWB Number, scheduled courier dispatch, tracking URL

#### Flow C: Return to Origin (RTO — Failed Authentication)
- **Trigger:** Authenticator clicks FAIL on Warehouse Console
- **API Action:** `POST /shipments/rto`
- **Payload:** Warehouse pickup address, seller original shipping address, label flagged as "Failed Verification Inbound"

### 2. WebSocket Bidding Engine (Real-Time Auction Sync)

- Socket path: `wss://api.thehypecompany.in/auctions/live`
- Room subscription: `room:[slug]`

#### Events
| Event | Direction | Payload |
|-------|-----------|---------|
| `join_room` | Client → Server | `{ room, userId }` |
| `place_bid` | Client → Server | `{ room, amount, userId }` |
| `bid_update` | Server → All Clients | `{ room, currentBid, nextMinBid, bidderInitials, timeLeftSeconds }` |
| `auction_ended` | Server → All Clients | triggers checkout redirection for winner |

Server emits countdown ticks every second. On `timeLeftSeconds === 0`, locks inputs and triggers winner checkout hook.

### 3. SMS & WhatsApp Notification Matrix

| Event | Channel | Template |
|-------|---------|----------|
| Outbid Alert | WhatsApp / Push | "You've been outbid! Current bid is ₹[Amount] on [Product]. [Link]" |
| Consignment Sold | SMS / WhatsApp | "Your [Product] sold for ₹[Amount]. Print label: [Link]. Pickup in 24h." |
| Authentication Success | WhatsApp / Email | "Your [Product] passed verification. Shipped via [Courier], AWB: [AWB]." |
| Payout Dispatched | SMS / Email | "₹[Amount] transferred to your bank for Order [Order#]. Ref: [Ref]." |

Tools: Twilio / Gupshup

### 4. Payment Gateway Webhook Verification (Cashfree / Razorpay)

- **`payment.captured`:** Validates payment hash, matches order number, moves status `Pending Payment → Paid`, notifies warehouse
- **Refund:** `POST /payments/refund` triggers automated payout to buyer UPI/Card on auth failure

---

## Technical Requirements

### 3PL Integration
- [ ] Shipment API client (wraps Shiprocket/Delhivery APIs)
- [ ] Inbound consignment endpoint: `POST /api/shipments/pickup`
- [ ] Outbound dispatch endpoint: `POST /api/shipments/dispatch`
- [ ] RTO label endpoint: `POST /api/shipments/rto`
- [ ] PDF label generation (browser print / pdf-lib)
- [ ] AWB number storage + tracking URL management
- [ ] Mock 3PL provider for dev/demo environment

### WebSocket Bidding Engine
- [ ] WebSocket server (Socket.IO or ws library)
- [ ] Room management (join/leave per `room:[slug]`)
- [ ] Bid validation (amount > currentBid, user authenticated)
- [ ] Broadcast on bid update to all room clients
- [ ] Countdown timer ticks (1s interval, server-authoritative)
- [ ] Auction end detection + winner resolution
- [ ] Client-side socket integration in `src/hooks/`
- [ ] Disconnect/reconnect handling with state sync
- [ ] Fallback to polling when WebSocket unavailable

### Notification System
- [ ] Notification service abstraction (Twilio/Gupshup interface)
- [ ] Template engine for SMS/WhatsApp/Email/Push
- [ ] Notification queue (prevent duplicate sends)
- [ ] Event → Notification mapping config
- [ ] Mock notification service for dev (console.log + email capture)

### Payment Webhooks
- [ ] Webhook endpoint: `POST /api/webhooks/payment`
- [ ] HMAC signature verification (anti-spoofing)
- [ ] Order status transition on webhook receipt
- [ ] Refund trigger on auth failure
- [ ] Idempotency key handling (prevent double-processing)

### Runtime Store Extensions
- [ ] Shipments table (AWB, status, carrier, tracking URL)
- [ ] Notifications log (event, channel, status, timestamp)
- [ ] WebSocket event log (for debugging)
- [ ] Payment transactions table (webhook receipts)

---

## Files to Create

### Routes
```
src/app/api/
├── shipments/
│   ├── pickup/route.ts     # POST — inbound consignment
│   ├── dispatch/route.ts   # POST — outbound dispatch
│   └── rto/route.ts        # POST — return to origin
└── webhooks/
    └── payment/route.ts    # POST — payment gateway callback
```

### Server (WebSocket)
```
src/server/
├── socket.ts               # WebSocket server setup + room management
├── auction-engine.ts       # Bid validation, timer ticks, auction end
└── types.ts                # WebSocket event type definitions
```

### Client (Hooks)
```
src/hooks/
├── use-auction-socket.ts   # Connect, join room, receive bid updates
└── use-socket.ts           # Generic socket connection manager
```

### Services
```
src/lib/
├── 3pl/
│   ├── client.ts           # Shiprocket/Delhivery API wrapper
│   ├── types.ts            # Shipment request/response types
│   └── mock.ts             # Mock 3PL provider for demo
├── notifications/
│   ├── service.ts          # Notification abstraction
│   ├── templates.ts        # Message templates per event
│   └── mock.ts             # Console-log notifier for dev
└── payment/
    └── webhook.ts          # HMAC verification + order transition
```

---

## Dependencies
- **Requires:** 13-WAREHOUSE-AUTH (triggers outbound/RTO flows), runtime-store patterns
- **Blocks:** `live-auctions/[slug]` WebSocket integration, checkout payment flow
- **Related:** 06-CART-CHECKOUT (payment webhook), 05-LIVE-AUCTION-DETAIL (socket-driven bid UI)

---

## Effort Estimate: ~24 hours
- 3PL integration + API routes: 6h
- WebSocket server + auction engine: 8h
- Client socket hooks: 3h
- Notification system: 3h
- Payment webhook: 2h
- Mock providers + dev tools: 2h
