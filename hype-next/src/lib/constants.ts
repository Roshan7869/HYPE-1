export const SITE_CONFIG = {
  name: "HYPE",
  tagline: "Bid. Win. Repeat.",
  description: "India's first live auction marketplace for hype culture.",
  url: "https://thehypecompany.in",
  email: "hello@thehypecompany.in",
  twitter: "@hypeindiahq",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Live Auctions", href: "/live-auctions" },
  { label: "Sell", href: "/sell-with-us" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const BUYER_NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Live Auctions", href: "/live-auctions" },
  { label: "Sell", href: "/sell-with-us" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const SELLER_NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Live Auctions", href: "/live-auctions" },
  { label: "Dashboard", href: "/dashboard" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const BUYER_TABS = [
  { label: "Home", href: "/", Icon: null },
  { label: "Shop", href: "/shop", Icon: null },
  { label: "Bid", href: "/live-auctions", Icon: null },
  { label: "Saved", href: "/account/wishlist", Icon: null },
  { label: "You", href: "/account/profile", Icon: null },
] as const;

export const SELLER_TABS = [
  { label: "Home", href: "/", Icon: null },
  { label: "Shop", href: "/shop", Icon: null },
  { label: "Bid", href: "/live-auctions", Icon: null },
  { label: "Dashboard", href: "/dashboard", Icon: null },
  { label: "You", href: "/dashboard/settings", Icon: null },
] as const;

export const SHOP_QUICK_LINKS = [
  { label: "Live Auctions", href: "/live-auctions", description: "Bid on drops closing now" },
  { label: "Upcoming", href: "/live-auctions?status=upcoming", description: "Set reminders" },
  { label: "Sold", href: "/live-auctions?status=sold", description: "See what moved" },
  { label: "Sell With Us", href: "/sell-with-us", description: "List your items" },
  { label: "About", href: "/about", description: "Our story" },
  { label: "Contact", href: "/contact", description: "Get in touch" },
] as const;

export const FOOTER_LINKS = {
  market: [
    { label: "Auctions", href: "/live-auctions" },
    { label: "Live", href: "/live-auctions" },
    { label: "Upcoming", href: "/live-auctions?status=upcoming" },
    { label: "Sold", href: "/live-auctions?status=sold" },
  ],
  sell: [
    { label: "Sell", href: "/sell-with-us" },
    { label: "How It Works", href: "/sell-with-us#how" },
    { label: "Payouts", href: "/dashboard/payouts" },
  ],
  account: [
    { label: "My Orders", href: "/account/orders" },
    { label: "My Bids", href: "/account/bids" },
    { label: "Wishlist", href: "/account/wishlist" },
    { label: "Loyalty", href: "/membership" },
  ],
  company: [
    { label: "About", href: "/about" },
    { label: "Specialists", href: "/specialists" },
    { label: "Brands", href: "/brands" },
    { label: "Contact", href: "/contact" },
    { label: "FAQ", href: "/faq" },
    { label: "Journal", href: "/journal" },
  ],
  support: [
    { label: "Terms", href: "/terms" },
    { label: "Privacy", href: "/privacy" },
  ],
} as const;

export const STATS = {
  liveAuctions: 12,
  usersWatching: 1200,
  totalVolume: 24_000_000, // ₹2.4 CR+
} as const;

export const MARKET_MOVES = [
  "Nike Dunk Low sold for ₹19,200",
  "Yeezy 350 Beluga highest bid ₹25,500",
  "Supreme Tee sold for ₹8,500",
  "Off-White Air Jordan 1 new bid ₹83,200",
  "Air Jordan 4 Bred Reimagined sold for ₹32,800",
  "Travis Scott Cactus Jack hoodie sold for ₹48,000",
] as const;

export const HOW_IT_WORKS = [
  {
    n: "01",
    title: "List",
    desc: "List your authentic item in minutes.",
  },
  {
    n: "02",
    title: "Bid",
    desc: "Real-time bidding decides the price.",
  },
  {
    n: "03",
    title: "Own",
    desc: "Highest bid wins. We authenticate & deliver.",
  },
] as const;

// Task 3.4.2 — Membership tiers. Visual-only; no live billing integration yet.
// Prices in INR, points are illustrative.
export const MEMBERSHIP_TIERS = [
  {
    id: "insider",
    name: "Insider",
    priceLabel: "Free",
    priceSub: "Forever",
    headline: "Start collecting.",
    perks: [
      "Bid on any live auction",
      "Save up to 50 items to your watchlist",
      "Standard authentication on every purchase",
      "Email alerts for followed brands",
    ],
    cta: "Join Insider",
    featured: false,
  },
  {
    id: "curator",
    name: "Curator",
    priceLabel: "₹2,500",
    priceSub: "per year",
    headline: "For the steady collector.",
    perks: [
      "Everything in Insider",
      "Priority authentication (24h vs 72h)",
      "Early access to upcoming drops · 6h head start",
      "Free return shipping on first mismatch",
      "Concierge support via WhatsApp",
    ],
    cta: "Upgrade to Curator",
    featured: true,
  },
  {
    id: "vault",
    name: "Vault",
    priceLabel: "₹12,000",
    priceSub: "per year",
    headline: "The inner room.",
    perks: [
      "Everything in Curator",
      "Direct access to private vaults & unlisted lots",
      "Dedicated HYPE specialist · 1:1 calls",
      "Insured shipping worldwide at no cost",
      "First-look invites to launch events",
    ],
    cta: "Apply for Vault",
    featured: false,
  },
  {
    id: "collector",
    name: "Collector",
    priceLabel: "By invitation",
    priceSub: "from ₹50,000 / year",
    headline: "For the inner circle.",
    perks: [
      "Everything in Vault",
      "Private auction access (bidders-only floor)",
      "Monthly 1:1 specialist call (your category)",
      "Portfolio valuation service · quarterly",
      "Worldwide insured shipping with art-grade crating",
      "First-look invites to Christie's / Sotheby's / Bonhams",
      "Hand-delivery in Mumbai, Delhi, Bengaluru, Goa",
    ],
    cta: "Apply for Collector",
    featured: false,
  },
] as const;

// Task 3.4.2 — Membership points & progression. Hardcoded for the demo.
export const MEMBERSHIP_PROGRESS = {
  points: 14280,
  nextTier: "Collector",
  pointsToNext: 35720, // 50,000 - 14,280
  recentActivity: [
    { label: "Won: Patek Philippe Nautilus 5711", points: 3200, when: "2 days ago" },
    { label: "Listed: Hermès Birkin 30 Togo", points: 850, when: "1 week ago" },
    { label: "Sold via HYPE: Patek Aquanaut", points: 2100, when: "2 weeks ago" },
    { label: "5-star seller rating", points: 100, when: "3 weeks ago" },
  ],
} as const;
