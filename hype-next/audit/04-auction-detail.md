# 04 — Auction Detail Page Audit

**File:** `src/components/auction/auction-detail.tsx` (1,398 lines)
**Supporting:** `src/hooks/use-auction-socket.ts` (simulated WebSocket)

## Current Architecture

- Magazine layout: image gallery left (1.15fr), product info + bid panel right (1fr)
- Real-time bid simulation via `useAuctionSocket` hook
- Zoom-on-hover for main image
- Quick increment buttons (+₹200, +₹500, etc.)
- Bid history, comparable sales, market context below
- Certificate modal for authenticity

## Issues

### P0-001: Gallery thumbnails all use the same image
**Category:** Functionality
**Severity:** Critical
**File:** `src/components/auction/auction-detail.tsx` lines 252-253

```tsx
{(auction.galleryUrls ?? [auction.imageUrl, auction.imageUrl, auction.imageUrl, auction.imageUrl])
  .slice(0, 4)
```

When `galleryUrls` is undefined (which is the case for most mock data), ALL 4 thumbnails use the SAME `auction.imageUrl`. Clicking any thumbnail shows the same image. This is not a real gallery.

**Fix:**
```tsx
// In mock-data.ts, add galleryUrls to each auction:
galleryUrls: [
  "https://images.unsplash.com/photo-001...",
  "https://images.unsplash.com/photo-002...",
  "https://images.unsplash.com/photo-003...",
  "https://images.unsplash.com/photo-004...",
]
```

### P0-002: Arbitrary text size in auction title
**Category:** Design System
**Severity:** Major
**File:** `src/components/auction/auction-detail.tsx` line 311
**Code:** `text-[clamp(36px,4vw,52px)]`
**Fix:** Use `text-display-sm` from tokens.

### P1-001: Bid panel has no max bid / auto-bid feature
**Category:** Functionality
**Severity:** Major
**File:** `src/components/auction/auction-detail.tsx` lines 358-481

The bid panel only supports manual bid entry. No "Set Max Bid" (proxy bidding) feature. All major auction sites (Christie's, eBay, StockX) support proxy bidding.

**Fix:** Add "Set Max Bid" toggle that lets users enter a maximum amount. System auto-bids on their behalf up to that amount.

### P1-002: No bid validation against wallet balance
**Category:** Functionality
**Severity:** Major
**File:** `src/components/auction/auction-detail.tsx` lines 127-142

```tsx
async function placeBid() {
  if (placingBid) return;
  if (bid < minNext) {
    toast(`Bid must be at least ${formatINR(minNext)}.`, "error");
    return;
  }
  setPlacingBid(true);
  socket.placeBid(bid);
  await new Promise((r) => setTimeout(r, 750));
  setDisplayBid(bid);
  setBid(bid + auction.minIncrement);
  setPlacingBid(false);
  userLastBidRef.current = bid;
  toast(`Bid placed at ${formatINR(bid)} — you're the top bidder.`, "success");
}
```

No check against user's wallet/account balance. No "Bid with confidence" verification. Anyone can bid any amount.

**Fix:** Add wallet balance check. Show "Insufficient funds — add money to wallet" error.

### P1-003: No confirmation step before placing bid
**Category:** Functionality
**Severity:** Major

Clicking "Place bid" immediately submits. No "Confirm bid of ₹25,000?" dialog. Users can accidentally bid wrong amounts. Every major auction site requires confirmation.

**Fix:** Add a confirmation modal:
```
"Confirm your bid of ₹25,000 on Air Jordan 1 Chicago?
By confirming, you commit to pay if you win."
[ Cancel ] [ Confirm Bid ]
```

### P1-004: Outbid notification via window event
**Category:** Functionality
**Severity:** Minor
**File:** `src/components/auction/auction-detail.tsx` lines 147-161

```tsx
window.addEventListener("hype:bid-stream", onStream as EventListener);
```

Using custom window events for bid stream is fragile. If the BidHistory component unmounts, the event stops. The socket hook should handle this directly.

**Fix:** Move outbid detection into `useAuctionSocket` hook. Expose `lastOutbid` state.

### P1-005: "Watching avatars" are fake colored circles
**Category:** Visual
**Severity:** Minor
**File:** `src/components/auction/auction-detail.tsx` lines 486-498

```tsx
{["#c91b1b", "#1a3a2a", "#c9a25e", "#3a5a8a", "#7a3a8a", "#d87838"].map(
  (c, i) => (
    <span
      key={i}
      className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-cream-2 text-2xs font-bold text-white"
      style={{ background: c }}
    >
      {String.fromCharCode(65 + i)}
    </span>
  ),
)}
```

Random colored circles with letters A, B, C, D, E, F. These are not real users. The colors include blue (#3a5a8a) and purple (#7a3a8a) — BANNED per DESIGN.md.

**Fix:** Use warm-palette avatar colors. Or remove entirely if real watcher data isn't available.

### P1-006: Arbitrary gradient fallback uses banned colors
**Category:** Design System
**Severity:** Major
**File:** `src/components/auction/auction-detail.tsx` line 114

```tsx
const palette = auction.palette ?? ["#1a1a1a", "#3a3a3a", "#1a1a1a"];
```

The fallback uses pure black/gray. When `palette` is defined, some mock data includes blue/purple palettes.

**Fix:** Audit all `palette` fields in mock-data.ts. Replace any blue/purple palettes with warm tones (cream, sand, gold, brown, charcoal).

### P2-001: Image zoom is desktop-only (mouse events)
**Category:** Accessibility
**Severity:** Minor
**File:** `src/components/auction/auction-detail.tsx` lines 66-80

Zoom uses `onMouseEnter`, `onMouseMove`, `onMouseLeave`. No touch equivalent. Mobile users can't zoom.

**Fix:** Add `onTouchStart`, `onTouchMove`, `onTouchEnd` handlers. Or add a "Pinch to zoom" message on mobile.

### P2-002: No shipping/return policy on detail page
**Category:** Trust
**Severity:** Minor
**File:** `src/components/auction/auction-detail.tsx`

No visible shipping cost, return policy, or authenticity guarantee text near the bid button. These are critical trust signals for luxury auctions.

**Fix:** Add below the bid panel:
```
✓ HYPE Verified — Authenticated by specialists
✓ Free shipping — Insured delivery in 3-5 days
✓ 7-day returns — Not satisfied? Return for refund
```

### P2-003: "UrgencyStrip" component reference
**Category:** Functionality
**Severity:** Minor
**File:** `src/components/auction/auction-detail.tsx` line 316

```tsx
<UrgencyStrip auction={auction} />
```

This component is referenced but we need to verify it's properly imported and renders useful information (time left, bid count, watcher count) without creating false urgency.

## What's Working

- Magazine layout (image left, info right) — excellent for luxury feel
- Real-time bid simulation via `useAuctionSocket` — interactive
- Zoom-on-hover for main image — luxury product detail pattern
- Quick bid increment buttons (contextual: +₹200 for low bids, +₹20K for high)
- Live connection status indicator ("Live" / "Reconnecting...")
- Outbid notification via toast — good UX
- Watching avatars create social proof (needs palette fix)
- HypeVerified badge with provenance text
- Certificate modal (dynamic import, SSR-safe)
- Bid input with ₹ symbol and step validation
- Min next bid clearly shown
- Auction ended state handled

## Verdict

The auction detail page is the strongest page in the application. The magazine layout, real-time bidding, zoom, and quick increments are all well-executed. The main gaps are: (1) fake gallery images (all same URL), (2) no bid confirmation step, (3) no proxy bidding, (4) arbitrary text sizes, and (5) banned colors in avatar/palette fallbacks. These are fixable without architectural changes.