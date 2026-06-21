# HYPE Roadmap: From C+ to A+ Luxury E-Commerce Experience
## Checkpoint-Based Execution Plan for Gen Z Luxury Auction Marketplace

**Current Grade: C+** | **Target: A+** | **Benchmark: Nike / StockX / GOAT / Farfetch**

---

## CHECKPOINT 0: FOUNDATION CLEANUP (Week 1) — Grade: C+ → B-

### 0.1 Kill ALL Arbitrary Tailwind Sizes [MANDATORY]
Current: 1,111 instances of text-[*px] across 164 files.

| From | To |
|---|---|
| text-[10px] | text-xs (11px) — bump to 11px or remove entirely |
| text-[11px] | text-xs exact match |
| text-[12px] | text-xs or text-sm (13px) |
| text-[13px] | text-sm exact match |
| text-[14px] | text-sm (13px) — design decision: tighten slightly |
| text-[15px] | text-base exact match |
| text-[16px] | text-base or add 16px token |
| text-[17px] | text-base (15px) or text-md (17px) |
| text-[18px] | NEW TOKEN NEEDED — add text-lg at 18px OR create intermediate |
| text-[19px] | text-lg (20px) or new token |
| text-[20px] | text-lg exact match |
| text-[22px] | NEW TOKEN — gap between 20px and 24px |
| text-[24px] | text-xl exact match |
| text-[26px] | text-xl (24px) or new token |
| text-[28px] | NEW TOKEN — hero subheadline size |
| text-[30px] | text-2xl (32px) or new 30px token |
| text-[32px] | text-2xl exact match |
| text-[34px] | text-2xl (32px) or new token |
| text-[36px] | NEW TOKEN — section headline size |
| text-[40px] | NEW TOKEN — large section headline |
| text-[42px] | text-4xl (56px) — too big, need mid-size |
| text-[44px] | text-4xl (56px) or new 44px |
| text-[46px] | text-4xl (56px) — gap too large |
| text-[48px] | NEW TOKEN — display 3 |
| text-[56px] | text-4xl exact match |
| text-[64px] | NEW TOKEN — display 2 |
| text-[80px] | text-5xl exact match |
| text-[96px] | text-6xl exact match |
| text-[160px], text-[200px] | Poster only — keep as poster class, NOT text token |

Action:
1. Create missing Tailwind type scale tokens in tokens.ts
2. Run regex replacement across ALL .tsx files.
3. No text-[*px] should survive except inside poster utility for giant display type.

### 0.2 Eradicate Raw Hex Colors Outside Token System [MANDATORY]
Most egregious violations:
- dashboard/listings/new/page.tsx — PURPLE #3a2546, BLUE #3b6cd6
- cart/page.tsx — #D9D6C5, #E6E4D5, #F2F0E9 (unmapped)
- checkout/page.tsx — same foreign palette
- account/* — duplicates of token colors as raw hex

Rule: If a color isn't defined in tokens.ts, it doesn't exist. No exceptions.

### 0.3 Standardize .wrap Application [HIGH]
.wrap defines max-width: 1500px with responsive padding. Currently many pages define their own px-5, px-8, px-12 inconsistently.

Action:
1. Audit every page.tsx for custom padding on main containers.
2. Replace ALL custom horizontal padding with .wrap class.
3. Only exceptions: full-bleed sections (hero, editorial images) which intentionally break the container.

### 0.4 Fix --font-disp Mapping [MEDIUM]
Tokens.ts says "Instrument Serif" but globals maps to Hanken Grotesk. Pick one.

Recommendation: Keep Hanken Grotesk (already imported via next/font). Remove Instrument Serif reference from tokens.ts to prevent drift. Hanken Grotesk at 800 is excellent for luxury Gen Z (geometric, modern, confident).

### 0.5 Grain Texture Rollout [MEDIUM]
bg-grain is defined but used ONLY on hero. The DESIGN.md says grain is for editorial feel.

Action: Apply bg-grain to:
- Hero section
- Editorial sections (How It Works, Journal teasers)
- About page sections
- Footer background (subtle)

Do NOT apply to:
- Product grids (busy)
- Dashboard (functional, not editorial)
- Cart/checkout (conversion funnel, keep clean)

---

## CHECKPOINT 1: HEADER / NAVIGATION TRANSFORMATION (Week 2) — Grade: B- → B

### 1.1 Add Cart + Wishlist Icons to Header [CRITICAL]
Every benchmarked site (Nike, StockX, GOAT, Farfetch, Nykaa) has these.

Pattern:
- Cart icon (bag icon) top-right with item count badge
- Wishlist heart icon with count badge
- Both persist across all pages
- Badge style: gold circle bg-gold text-ink text-[10px] font-semibold rounded-full min-w-[18px] h-[18px] flex items-center justify-center

Positioning: Right cluster alongside Search + Account. Order: Search | Wishlist | Cart | Account (avatar/menu).

### 1.2 Mega-Menu for Shop + Live Auctions [CRITICAL]
Currently nav is too shallow. Nike and Farfetch use mega-menus.

Structure for "Shop" mega-menu:
Three columns: CATEGORIES (Sneakers, Streetwear, Accessories, Collectibles, Luxury Watches), TOP BRANDS (Jordan, Nike, adidas, Supreme, Bape, Rolex, New Balance), QUICK LINKS (Under 25K, Under 50K, Premium 1L+, Live Now, Ending Soon, Just Dropped).
- Background: bg-cream-2 or bg-sand with subtle shadow
- Transition: 200ms ease-out (below Emil's 300ms UI threshold)
- Columns separated by hairline-solid dividers
- Brand names in uppercase, tracking-eyebrow, text-xs

### 1.3 Search Autocomplete Overlay [IMPORTANT]
Current: text input on shop page only. Benchmark: Nike/StockX have predictive search.

Pattern (StockX-style):
- Trigger: Click search icon or Cmd+K
- Overlay: Full-screen dark overlay (bg-ink/90 backdrop-blur-md)
- Content: Search input (centered, large, text-2xl), Recent searches, Trending searches, Live suggestions with product thumbnails
- Keyboard navigable (up/down arrows, Enter select, Escape close)
- Transition: fadeIn 300ms, no slide

### 1.4 Breadcrumb Integration [IMPORTANT]
Breadcrumb component exists but is unused.

Apply to:
- /shop/[slug] → Home > Sneakers > [Category]
- /live-auctions/[slug] → Home > Live Auctions > [Product Name]
- /account/orders/[id] → Account > Orders > #[ID]
- /order/[id] → Account > Orders > #[ID]

Style:
- Font: text-xs, text-ink-muted
- Separator: / or › in text-ink-dim
- Last item: text-ink (current page, no link)
- Container: inside .wrap, py-3, border-b border-line

---

## CHECKPOINT 2: HOMEPAGE REDESIGN (Week 2-3) — Grade: B → B+

Current homepage: Hero → TrendingCarousel → Footer. Too thin.

### 2.1 Section Order (Nike + Farfetch Hybrid)

| # | Section | Pattern Source |
|---|---|---|
| 1 | Promo Bar (thin strip, 40px) | Nike global banner |
| 2 | Hero (full-bleed, keep existing) | Current best asset |
| 3 | Category Grid (editorial cards) | Nike/GOAT — ALL competitors have this |
| 4 | Live Right Now (horizontal scroll) | StockX ticker + Nike trending |
| 5 | Editorial Story Block (50/50) | Farfetch magazine style |
| 6 | How It Works (3-step, enhance) | Existing but needs visual weight |
| 7 | Recently Viewed (horizontal scroll) | Nike/Farfetch — CRITICAL missing |
| 8 | Trust Signals Bar | GOAT/StockX — #1 credibility gap |
| 9 | Press/Media Logos | Farfetch/Nike — social proof |
| 10 | Newsletter + Footer | Standard luxury pattern |

### 2.2 Trust Signals Bar (NEW COMPONENT)
This is the #1 missing credibility element.

Layout: Horizontal flex, evenly spaced, .wrap, py-8, border-y border-line.
Each item: Icon (24px) + Label (text-sm font-medium) + Microcopy (text-xs text-muted).
Icons: lucide-react ShieldCheck, Lock, Truck, RotateCcw.
Animation: Stagger fade-in on scroll (use SectionReveal with delayChildren: 0.1).

### 2.3 Recently Viewed (NEW COMPONENT)
Data: localStorage key hype_recently_viewed, store array of {id, slug, image, name, currentBid}, max 12 items.
Display: Horizontal scroll container, 5 visible on desktop.
Placement: Above footer on homepage, above footer on PDP.
Card: Compact — smaller image (square), name truncated, price only.

---

## CHECKPOINT 3: PRODUCT CARDS TRANSFORMATION (Week 3) — Grade: B+ → A-

### 3.1 Card Anatomy (StockX + GOAT Fusion)

Current HYPE card shows: image + name + bid. That's it.

New card structure:
- 4:5 aspect ratio image (GOAT/Farfetch)
- LIVE badge with pulse dot (top-left)
- BRAND label: text-xs uppercase tracking-eyebrow text-muted (GOAT/StockX pattern)
- Name: text-sm font-medium text-ink line-clamp-2
- Current Bid label + price: text-lg font-semibold
- Retail comparison: "Retail 14,999 · +867%" (StockX-style data density)
- Countdown timer: "Ends in 04:23:17" + progress bar
- Wishlist heart + watch count: social proof
- Hover: image swap OR scale(1.03) + shadow lift
- Quick View button appears center (Farfetch pattern)

### 3.2 Key additions:
1. Brand label in uppercase eyebrow style
2. Retail comparison — "+867% over retail" makes StockX feel premium and data-driven
3. Countdown timer — auction-specific urgency signal
4. Bid count — social proof
5. Wishlist heart — functional, not decorative

---

## CHECKPOINT 4: PRODUCT DETAIL PAGE (PDP) TRANSFORMATION (Week 3-4) — Grade: A- → A

### 4.1 Gallery Upgrade (Nike Pattern)

Current: Single image with gradient fallback.

New gallery:
- Left column: vertical thumbnail strip, 80px wide, gap-2
- Main area: 4:5 or 1:1 aspect ratio, overflow-hidden
- Thumbnail active state: ring-2 ring-gold border
- Click thumbnail → main image crossfades (300ms)
- Click main image → fullscreen lightbox (GOAT/Farfetch pattern)
- Zoom behavior (Farfetch lens): Desktop hover → magnified crop follows cursor. Mobile: tap to enter fullscreen pinch-zoom modal

### 4.2 Info Sidebar Upgrade (StockX-style Data Panel)

New sidebar structure:
- Brand (eyebrow uppercase)
- Product name (text-xl)
- SKU + Condition meta row
- Current Bid (large text-3xl price)
- Change indicator (+12,000 (9.1%) up arrow, green/red)
- Reserve indicator with progress bar [████████░░]
- Status: RESERVE MET or RESERVE NOT MET
- Activity meta: 12 bids · 8 watchers · Ends in 4h
- Size grid selector (disabled if not applicable)
- Primary CTA: PLACE BID full-width black button
- Secondary CTA: BUY NOW (if instant buy exists)
- Tertiary: Add to Watchlist heart
- Accordions: Shipping, Returns, Authentication Certificate, Seller Info
- PRICE HISTORY CHART (existing Recharts)
- BID HISTORY timeline (NEW)
- RELATED PRODUCTS carousel below (wire up getRelatedAuctions())

### 4.3 Reserve Indicator (NEW COMPONENT)
Visual: Horizontal progress bar + percentage.
- Bar: bg-line background, bg-gold fill
- Label: "Reserve: 1,00,000" left, "76% to reserve" right
- State: Met = green checkmark, Not Met = amber warning
- Style: rounded-full h-2, text text-xs text-muted

### 4.4 Authentication Certificate Preview (NEW)
GOAT's "GOAT Verified" badge is their trust anchor. HYPE needs equivalent.

Component: Small card in accordion with:
- Shield/checkmark icon (gold)
- "Verified by HYPE Specialists"
- Authenticator name + title
- Date authenticated
- Certificate number (truncated)
- "View full certificate →" link

### 4.5 Mobile PDP Bottom Action Sheet
Already implemented (bottom-[64px] sheet). Enhance:
- Add condition/grade toggle if applicable
- Add reserve indicator
- Ensure has-mobile-bid-sheet class is applied on all PDPs
- Sheet height: min-h-[120px], glass treatment

---

## CHECKPOINT 5: MOTION + ANIMATION UPGRADE (Week 4) — Grade: A → A

### 5.1 Custom Easing Curves (Emil Standard)
Add to globals.css:
:root {
  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
  --ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
  --ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
}

Apply:
- Card hover: transition: transform 300ms var(--ease-out), box-shadow 300ms var(--ease-out)
- Dropdown/mega-menu: transition: opacity 200ms var(--ease-out), transform 200ms var(--ease-out)
- Modal/drawer: transition: transform 400ms var(--ease-drawer)
- Spring pop (badges, toasts): transition: transform 300ms var(--ease-spring)

### 5.2 Page Transitions (Next.js AnimatePresence)
Wrap route changes in AnimatePresence with:
  initial: { opacity: 0, y: 8 }
  animate: { opacity: 1, y: 0 }
  exit: { opacity: 0, y: -8 }
  transition: { duration: 0.3, ease: [0.23, 1, 0.32, 1] }

### 5.3 Stagger Patterns (Lists + Grids)
Current: All items appear at once.

New pattern for grids/lists:
- containerVariants: hidden {opacity:0}, show {opacity:1, transition {staggerChildren:0.08, delayChildren:0.1}}
- itemVariants: hidden {opacity:0, y:20}, show {opacity:1, y:0}
Apply to: Product grids, category cards, bid history timeline.

### 5.4 Scroll-Triggered Reveals (SectionReveal Enhancement)
Current SectionReveal uses useInView but may lack stagger.

Enhance:
- threshold: 0.15 (trigger earlier)
- Add margin: "-50px" to pre-trigger
- Stagger children by 80-100ms
- Direction: y: 30 for sections, y: 20 for cards

### 5.5 Counter Animations (Bid Updates)
StockX-style: when bid updates, number ticks up with brief green flash.

Implementation: motion.span with key={amount}, initial={{color:"#15803D", scale:1.1}}, animate={{color:"inherit", scale:1}}, transition={{duration:0.4}}

### 5.6 Image Crossfade (Gallery)
Current image swap should use blur mask during transition:
.image-swap-enter { filter: blur(2px); opacity: 0; }
.image-swap-active { filter: blur(0); opacity: 1; transition: all 300ms ease; }

### 5.7 Press Feedback (All Interactive Elements)
Per Emil: EVERYTHING that responds to clicks must have :active state.

.btn-primary:active { transform: scale(0.97); transition: transform 100ms ease; }
.card-interactive:active { transform: scale(0.985); }

Apply to: Buttons, cards, nav items, tabs.

### 5.8 Keyboard Animation Safety
Rule: No animated entrance for keyboard-initiated actions.
- Search overlay opened via Cmd+K → instant appear (no fade)
- Menu opened via keyboard → instant (no slide)
- Dropdown via Tab → instant (no scale)
- ONLY mouse-initiated actions get fancy entrance animations.

---

## CHECKPOINT 6: LUXURY UX PATTERNS (Week 4-5) — Grade: A → A+

### 6.1 Size Guide Modal (Nike/Farfetch Pattern)
Critical for sneakers/streetwear.

Trigger: "Size Guide" text link next to size selector.
Modal content:
- Tabs: US | UK | EU | CM
- Conversion table for selected brand (Jordan sizes != Nike sizes)
- "How to measure" illustration
- "Fits true to size" note per brand

### 6.2 Quick View Modal (Nykaa/Farfetch Pattern)
Reduces bounce rate on shop listing pages.

Trigger: Hover on product card → "Quick View" center pill appears.
Modal content:
- Left: Image carousel (2-3 images)
- Right: Product name, brand, current bid, size selector, Place Bid CTA
- "View full details →" link to PDP
- Background: bg-ink/40 backdrop-blur-md
- Animation: scale(0.95)->scale(1) + opacity 300ms ease-out

### 6.3 Exit-Intent Strategy (Nike/Nykaa Pattern)
Capture abandoning users.

Trigger: Mouse leaves viewport toward top.
Modal: "Before you go..." with email capture for "exclusive drops" or discount code incentive.

### 6.4 Live Activity Ticker (StockX Pattern)
Social proof on homepage.

Component: Thin marquee strip below header.
Content: Recent sales/bids scrolling left.
"Air Jordan 1 sold for 1,45,000 · Supreme Box Logo bid at 89,000 · Rolex Daytona watched by 12 users · ..."
Style: text-xs text-ink-muted, bg-cream-2, border-b border-line
Animation: marquee keyframe (already defined in tailwind.config)

### 6.5 Seller Verification Badges (GOAT/eBay Pattern)
Trust for marketplace transactions.

Badge types:
- Verified Seller — gold checkmark
- Top Rated — star icon
- Fast Shipper — truck icon

Display on PDP seller info accordion and product cards.

### 6.6 Personal Advisor / WhatsApp CTA (Gucci/Farfetch Pattern)
Luxury concierge touchpoint.

Implementation: Floating action button, bottom-right.
- Icon: WhatsApp green circle
- Label: "Chat with a Specialist" (on hover)
- Link: https://wa.me/[number]?text=Hi, I'm interested in...
- Only show on PDPs for lots > 50,000

### 6.7 App Download Promotion (All Competitors)
Mobile-first Gen Z audience.

Placement: Footer section + thin homepage banner.
Content: "Get the HYPE App — Bid anywhere, never miss a drop"
Buttons: App Store + Google Play badges.

---

## CHECKPOINT 7: POLISH + PERFECTION (Week 5) — Grade: A+ Solidified

### 7.1 Loading States
Skeleton screens for all data-dependent sections.
Already have skeleton.tsx and skeleton-list.tsx — wire them up:
- Shop grid: 8 skeleton cards matching real card dimensions
- PDP gallery: skeleton box with 4:5 ratio
- Bid history: 5 skeleton rows
- Price chart: shimmer overlay on chart area

### 7.2 Empty States
Already have empty-state.tsx — ensure used on:
- Empty wishlist
- Empty bids
- Empty search results
- Empty orders

### 7.3 Error States
Already have error-state.tsx and error-boundary.tsx — wrap:
- Price chart (Recharts can crash)
- Image gallery
- Bid history
- Any async data fetching

### 7.4 Accessibility Pass
- All images: alt text describing product
- Focus rings: Already defined — verify visible on ALL interactive elements
- Color contrast: WCAG AA minimum
- aria-label on icon-only buttons
- Form error states: linked to inputs via aria-describedby

### 7.5 Performance Audit
- Image optimization: Replace raw Unsplash URLs with Next.js Image component
- Lazy load: Product grids, carousels, below-fold sections
- Reduce JS bundle: Framer Motion tree-shaking, dynamic imports for heavy components (charts)
- Preload: Hero image, first 4 product card images

### 7.6 Final Emil Checklist
- [ ] No transition: all anywhere
- [ ] No scale(0) entrances
- [ ] No ease-in on interactive animations
- [ ] Every clickable has :active { scale(0.97) }
- [ ] Every list/grid has stagger
- [ ] Reduced motion respected globally AND per-component
- [ ] No animation > 300ms for UI interactions (except page transitions 400ms)
- [ ] Keyboard-initiated actions are instant
- [ ] text-wrap: balance on all headlines
- [ ] Grain texture on all editorial sections
- [ ] .wrap on ALL non-full-bleed sections

---

## COMPETITOR PATTERN SYNTHESIS

| Pattern | Nike | StockX | SSENSE | GOAT | Farfetch | HYPE Should Adopt |
|---|---|---|---|---|---|---|
| Logo Position | Left | Left | Left | Center | Left | Keep left (HYPE wordmark) |
| Nav Style | Mega-menu | Mega-menu (dense) | Minimal dropdown | Centered flat | Mega-menu (editorial) | Mega-menu for Shop + Live |
| Search | Inline expand overlay | Full-screen dark takeover | Inline push-down | Top overlay | Centralized serif overlay | StockX-style full-screen |
| Hero Type | Video carousel, kinetic | Typographic, utilitarian | Single editorial image | Lifestyle carousel | Editorial photo carousel | Keep current hero, add grain |
| Card Ratio | 1:1 / 4:5 | 1:1 strict | 3:4 portrait | 1:1 / 4:5 | 3:4 portrait | 4:5 (GOAT/Farfetch hybrid) |
| Card Hover | Image swap + scale(1.03) | Border change only | Image swap / text reveal | Image swap + scale(1.02) | Alt image + Quick View | Image swap + scale(1.03) + Quick View |
| PDP Gallery | Vertical thumbs + main | Thumbs + lightbox | Massive editorial + dots | Thumbs + 360 spin | Zoom lens + thumbs | Vertical thumbs + zoom lens |
| PDP Sidebar | 40% | 55% (data heavy) | 40% | 50% | 45% | 45% with StockX data density |
| Price Display | Static MSRP | Dynamic market data | Static | Dynamic by condition | Static + duties est. | Dynamic bid + retail + % over retail |
| CTA Style | Black solid full-width | Dual: Buy Now + Place Bid | Black solid full-width | Buy Now + Make Offer | Black solid full-width | Dual: Place Bid + Buy Now |
| Sticky Mobile Bar | Yes (ATC) | Yes (dual buttons) | Yes (ATC sheet) | Yes (condition + ATC) | Yes (ATC) | Already exists — enhance with reserve |
| Color Temp | Neutral-warm (orange pop) | Cool-neutral (Bloomberg) | Cool-brutalist | Warm-neutral (beige) | Warm-luxury (ivory) | HYPE: warm-luxury (cream/sand/ink) BEST |
| Typography | Custom / Helvetica ND | Geometric sans | Grotesque sans | Proxima Nova | Serif + Sans mix | Hanken Grotesk (geometric, perfect for Gen Z) |
| Animation Mood | Fast, kinetic, sport | Instant, data flashes | Hard cuts, minimal | Soft fades, 360 spins | Elegant, slow, parallax | Fast for UI, elegant for editorial |

---

## SUMMARY: FROM C+ TO A+

| Checkpoint | Focus | Grade Jump | Effort |
|---|---|---|---|
| 0 | Token cleanup, hex removal, grain rollout | C+ → B- | 2-3 days |
| 1 | Header: cart, wishlist, mega-menu, search | B- → B | 2-3 days |
| 2 | Homepage: sections, trust, recently viewed | B → B+ | 3-4 days |
| 3 | Product cards: anatomy, hover, badges | B+ → A- | 2-3 days |
| 4 | PDP: gallery, sidebar, bid history, related | A- → A | 4-5 days |
| 5 | Motion: easing, stagger, transitions, press | A → A | 2-3 days |
| 6 | Luxury patterns: size guide, quick view, ticker | A → A+ | 3-4 days |
| 7 | Polish: loading, empty, error, a11y, perf | A+ Solid | 2-3 days |

Total estimated time: 5 weeks with 1 developer, or 2-3 weeks with focused sprints.
