# 13 — About & Contact Page Audit

**Files:**
- `src/app/about/page.tsx` (315 lines)
- `src/app/contact/page.tsx` (281 lines)

## About Page

### Current Architecture

- Breadcrumb present
- Hero section: heading + description + stats
- Story section: brand narrative with images
- Values section: 4 value cards (Authenticity, Community, Transparency, Curation)
- Team section (if present)
- CTA: "Start Browsing" button

### About Issues

### P1-001: Arbitrary text sizes
**Category:** Design System
**Severity:** Major
**File:** `src/app/about/page.tsx`
**Code:** `text-[clamp(44px,5.5vw,72px)]`, `text-[clamp(28px,3.5vw,44px)]`
**Fix:** Use `text-display-sm` and `text-headline` from tokens.

### P1-002: Stats bar duplicates home page content
**Category:** Visual Hierarchy
**Severity:** Minor

The About page has a stats bar similar to the home page. This is acceptable here — stats are relevant to company story.

### P2-001: No team photos
**Category:** Visual
**Severity:** Minor

No team section with photos. Luxury brands humanize with founder/specialist photos.

**Fix:** Add team section:
```tsx
<div className="grid grid-cols-2 md:grid-cols-4 gap-6">
  {team.map(member => (
    <div key={member.name}>
      <img src={member.photo} alt={member.name} className="aspect-square rounded-full" />
      <h3 className="mt-3 font-semibold">{member.name}</h3>
      <p className="text-sm text-ink-muted">{member.role}</p>
    </div>
  ))}
</div>
```

### P2-002: No press/media mentions
**Category:** Trust
**Severity:** Minor

No "As seen in" section with media logos (GQ, Hypebeast, Esquire, etc.). This builds credibility.

## Contact Page

### Current Architecture

- Breadcrumb present
- Contact form: name, email, subject, message
- Contact info sidebar: email, phone, address, hours
- Social links
- Map (if present)

### Contact Issues

### P0-001: Contact form submission is simulated
**Category:** Functionality
**Severity:** Critical
**File:** `src/app/contact/page.tsx`

Contact form follows the same pattern: preventDefault + toast + no API call.

**Fix:** Wire to `/api/contact` endpoint or email service (Resend, SendGrid):
```tsx
await fetch('/api/contact', { method: 'POST', body: JSON.stringify(formData) });
```

### P1-001: No FAQ section
**Category:** Functionality
**Severity:** Minor

Contact page should have a "Common Questions" section to reduce support load.

**Fix:** Add FAQ accordion with common queries (shipping, returns, authentication, bidding).

### P1-002: No live chat option
**Category:** Functionality
**Severity:** Minor

No live chat widget. For a luxury marketplace, real-time support builds trust.

**Fix:** Add Intercom/Crisp/Drift widget or a simple "Chat with us" button.

### P1-003: Arbitrary text sizes
**Category:** Design System
**Severity:** Major
**File:** `src/app/contact/page.tsx`
**Code:** `text-[clamp(44px,5.5vw,72px)]`
**Fix:** Use `text-display-sm` from tokens.

### P2-001: No map integration
**Category:** Visual
**Severity:** Minor

No embedded Google Maps showing office location. For a physical marketplace, this is useful.

### P2-002: No department-specific contact options
**Category:** Functionality
**Severity:** Minor

Single contact form for all queries. Should offer:
- General inquiries
- Consignment/selling
- Order support
- Press/media

## What's Working

- Breadcrumbs on both pages — navigation consistency
- About page has values section with 4 cards — good structure
- Contact page has form + info sidebar — standard layout
- Both pages are accessible from footer (need verification)
- Responsive layouts

## Verdict

About and Contact are standard secondary pages. The main issues are: (1) simulated form submission on Contact, (2) arbitrary text sizes, (3) no team section, (4) no FAQ, and (5) no live chat. These are P1/P2 improvements. The pages are functional as static content — the form is the only P0 gap. Per user request, About and Contact should live in the footer as secondary links, NOT in the main navigation.