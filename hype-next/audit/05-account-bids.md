# 05 — Account: My Bids Audit

**File:** `src/app/account/bids/page.tsx` (230 lines)

## Current Architecture

- AccountShell wrapper with breadcrumb
- Tab navigation: Active / Won / Lost / All
- Inline mock data (3 active bids, 2 won, 1 lost)
- Semantic status colors (success, warning, live, ink-dim)
- Links to auction detail pages

## Issues

### P1-001: Inline mock data — not wired to backend
**Category:** Functionality
**Severity:** Major
**File:** `src/app/account/bids/page.tsx` lines 20-80

All bid data is hardcoded in the component. No API call, no state management, no real data. The page works visually but shows fake data.

**Fix:** Replace with API call to `/api/account/bids?status={tab}`. Use SWR or React Query for data fetching with cache invalidation on tab change.

### P1-002: border-[1.5px] arbitrary violation
**Category:** Design System
**Severity:** Minor
**File:** `src/app/account/bids/page.tsx` lines 206, 222
**Code:** `border-[1.5px]`
**Fix:** Use `border` (1px) or `border-2` (2px) from Tailwind standard. Or add `border-1.5` to tokens if 1.5px is intentional.

### P1-003: No "Place Bid" CTA on active bids
**Category:** Functionality
**Severity:** Major
**File:** `src/app/account/bids/page.tsx` lines 200-220

Active bid cards show:
- Product image + name
- Current bid amount
- "You're winning" or "Outbid" status
- Time left
- "View auction" link

But there's no "Place Bid" or "Increase Bid" button. User has to click through to the auction page to bid again.

**Fix:** Add inline "Bid again" button on outbid items:
```tsx
<Link href={`/live-auctions/${bid.auctionSlug}`}
  className="inline-flex h-9 items-center rounded-full bg-ink px-4 text-xs font-semibold uppercase tracking-button text-cream-2">
  Bid Again
</Link>
```

### P1-004: Won bids have no "Pay Now" button
**Category:** Functionality
**Severity:** Major
**File:** `src/app/account/bids/page.tsx` lines 200-210

Won auction items show "You won!" badge and "Complete payment" link, but no inline "Pay Now" button. For a luxury marketplace, the payment CTA should be immediate and prominent.

**Fix:** Add large "Pay Now · ₹{amount}" button on won items that links to checkout.

### P1-005: Lost bids have no "View Similar" recommendation
**Category:** Functionality
**Severity:** Minor
**File:** `src/app/account/bids/page.tsx` lines 200-210

Lost bid items just show "Lost" badge and "View auction" link. No recommendation to find similar items. This is a missed conversion opportunity.

**Fix:** Add "Find similar" button that links to shop page with same category/brand filters.

### P2-001: Tab counts are hardcoded
**Category:** Functionality
**Severity:** Minor

Tab labels show counts (e.g., "Active (3)", "Won (2)", "Lost (1)") but these are hardcoded in the tab definitions, not computed from data.

**Fix:** Compute counts from filtered arrays: `const activeCount = bids.filter(b => b.status === 'active').length`

### P2-002: No empty state for tabs with no bids
**Category:** Visual
**Severity:** Minor

If a user has 0 lost bids, the "Lost" tab shows empty space. No "You haven't lost any bids yet" message.

**Fix:** Add empty state with Gavel icon and "No bids in this category" message. Reuse the pattern from LiveAuctionsView.

### P2-003: No sort/filter on bids list
**Category:** Functionality
**Severity:** Minor

Bids are shown in a fixed order. No sort by date, amount, or time left. No filter within a tab.

**Fix:** Add sort dropdown: "Most Recent", "Ending Soon", "Highest Bid", "Lowest Bid"

## What's Working

- AccountShell wrapper with breadcrumb — consistent with other account pages
- Tab navigation with semantic colors — clear visual distinction
- Status badges: "You're winning" (success), "Outbid" (warning), "You won!" (success), "Lost" (ink-dim)
- Timer component for time left on active bids
- Links to auction detail pages
- Responsive layout (1 column mobile, 2 column desktop)
- Product image with gradient fallback
- Current bid and your bid clearly shown
- `border-[1.5px]` on selected cards — visually distinct (though token violation)

## Verdict

The My Bids page has good structure and visual design. The main gaps are: (1) inline mock data needs API integration, (2) no inline action buttons (Bid Again, Pay Now, Find Similar), (3) no empty states, and (4) no sort/filter within tabs. The semantic color usage is excellent and should be maintained.