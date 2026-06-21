# Page 11 — Static Pages (About, Contact, Terms, Privacy, FAQ, 404)

---

## About (`/about`) — PRD 31-ABOUT.md

### Spec
```
├── Hero: Brand story headline + subtitle + stats bar (3 numbers)
├── Our Story: Long-form narrative + image
├── Authentication Process: 4-step (Receive → Inspect → Certify → Ship)
├── Values: 4 cards (Authenticity, Transparency, Community, Excellence)
├── Team: 4-6 member cards (photo, name, role, bio)
├── Press/Logos: "As seen in" logo strip
└── CTA: "Join the community" → Signup
```

### Current
Check `src/app/about/page.tsx`:
- [ ] All sections present
- [ ] Stats bar (3 numbers)
- [ ] Auth process 4-step
- [ ] Values grid
- [ ] Team cards
- [ ] Press logos
- [ ] CTA to signup

---

## Contact (`/contact`) — PRD 30-CONTACT.md

### Spec
```
├── Hero: "Get in touch" + subtitle
├── 2-col:
│   Left: Contact Form
│   │   Name, Email, Subject (dropdown), Message
│   │   Submit: "Send Message"
│   Right: Info Cards (3)
│       Email: hello@thehypecompany.in
│       Phone: +91 XXXXXXXXXX
│       Address: Mumbai, India
│       Hours: Mon-Sat 10am-7pm
├── FAQ Link: "Check our FAQ first"
└── Social: @hypeindiahq links
```

### Current
Check `src/app/contact/page.tsx`:
- [ ] Form with validation
- [ ] Subject dropdown
- [ ] Info cards (email, phone, address, hours)
- [ ] Submit → toast + form reset
- [ ] FAQ link
- [ ] Social links

---

## Terms (`/terms`) — PRD 27-TERMS.md

### Spec
```
├── Hero: "Terms of Service" + effective date
├── Sticky TOC Sidebar (left, desktop): 11 sections
├── Content (right): 11 sections with headings
│   1. Acceptance
│   2. Eligibility
│   3. Account Registration
│   4. Buying & Bidding
│   5. Selling & Listing
│   6. Payments & Fees
│   7. Authentication & Verification
│   8. Shipping & Delivery
│   9. Returns & Refunds
│   10. Intellectual Property
│   11. Dispute Resolution
├── Sticky sidebar highlights current section on scroll
└── Mobile: TOC in drawer/collapse
```

### Current
Check `src/app/terms/page.tsx`:
- [ ] 11 sections
- [ ] Sticky TOC sidebar (desktop)
- [ ] Scroll spy highlights active section
- [ ] Mobile TOC accessible
- [ ] Effective date shown

---

## Privacy (`/privacy`) — PRD 28-PRIVACY.md

### Spec
```
Similar structure to Terms:
├── Hero: "Privacy Policy" + effective date
├── Sticky TOC Sidebar: 11 sections
├── Content with DPDP-compliant rights callouts
│   Right to Access | Right to Correction | Right to Erasure | Right to Portability
│   Right to Object | Right to Restrict | Right to Withdraw Consent
├── Sections: Data Collected, Use, Sharing, Security, Retention, Cookies, Children, etc.
└── Contact for privacy queries
```

### Current
Check `src/app/privacy/page.tsx`:
- [ ] 11 sections
- [ ] DPDP rights callouts (highlighted boxes)
- [ ] Sticky TOC
- [ ] Cookie policy section
- [ ] Contact email

---

## FAQ (`/faq`) — PRD 29-FAQ.md

### Spec
```
├── Hero: "Frequently Asked Questions"
├── Search Input: filters questions in real-time
├── Categories (accordion): Buying | Selling | Payments | Account | Authentication
├── Each Q: click to expand, search highlights matches
├── "Still need help?" → Contact link
└── Popular questions at top
```

### Current
Check `src/app/faq/page.tsx`:
- [ ] Search filter
- [ ] 5 category accordions
- [ ] Expand/collapse animation
- [ ] Search highlights
- [ ] Popular questions
- [ ] Contact link

---

## 404 (`/not-found`) — PRD 32-404.md

### Spec
```
├── Friendly illustration/animation
├── H1: "Page not found"
├── Text: "The page you're looking for doesn't exist or has been moved."
├── Search Input: "Search auctions..."
├── Popular Links: Home, Live Auctions, Shop, Sell With Us, Contact
└── "Back to Home" CTA button
```

### Current
Check `src/app/not-found.tsx`:
- [ ] Friendly design
- [ ] Search input
- [ ] Popular links
- [ ] CTA button
- [ ] Animation (not-found-animation.tsx)

---

## Tasks
- [ ] Verify all 6 pages exist and render
- [ ] Terms/Privacy: sticky TOC + scroll spy works
- [ ] FAQ: search filter + accordion animations
- [ ] Contact: form validation + submission
- [ ] About: all sections, team images load
- [ ] 404: friendly, search works
- [ ] Responsive: all pages work < 768px