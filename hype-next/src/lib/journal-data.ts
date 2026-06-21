export interface JournalStory {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: "Sneakers" | "Watches" | "Streetwear" | "Collectibles" | "How-to" | "Market";
  readTime: number;
  publishedOn: string;
  author: string;
  hero: string;
  excerpt: string;
  body: string[];
  tags: string[];
  featuredAuction?: string;
}

/**
 * Task 2.6.1 — Journal seed data.
 * 8 stories spanning categories. Body is short editorial copy.
 */
export const JOURNAL_STORIES: JournalStory[] = [
  {
    id: "st-001",
    slug: "inside-the-mojave-collection",
    title: "Inside the Mojave Collection",
    subtitle: "How a Mumbai architect turned 20 years of thrifting into a grail vault",
    category: "Sneakers",
    readTime: 6,
    publishedOn: "Jun 12, 2026",
    author: "Rohan M.",
    hero: "linear-gradient(140deg,#3a2546 0%,#1a0a26 50%,#0a0414 100%)",
    excerpt:
      "Three hundred pairs, no Air Jordan logo in sight — until the last shelf. A look inside the country&apos;s most quietly obsess...",
    body: [
      "Three hundred pairs. No resale tags. No Air Jordan logo in sight — until the last shelf. That&apos;s the first thing you notice walking into the Mojave Collection.",
      "The owner, a 47-year-old architect who&apos;d rather we not use his name, has been collecting since 2004. The bulk of the vault is pre-Y2K runners — most of them New Balance, Asics, and a strange quantity of deadstock Saucony.",
      "&ldquo;I buy what I like, not what flips,&rdquo; he says, sliding a 2002 NB 1500 off the shelf. &ldquo;The market catches up. It always does.&rdquo;",
    ],
    tags: ["Vault", "Long Read", "Sneakers"],
    featuredAuction: "ast-001",
  },
  {
    id: "st-002",
    slug: "rolex-submariner-vs-omega-seamaster",
    title: "Submariner vs. Seamaster: the 60-year grudge match",
    subtitle: "Two icons, two philosophies, and a buyer&apos;s market that won&apos;t sit still",
    category: "Watches",
    readTime: 8,
    publishedOn: "Jun 5, 2026",
    author: "Priya S.",
    hero: "linear-gradient(150deg,#1a3a4a 0%,#0a1e2e 50%,#04101a 100%)",
    excerpt:
      "For six decades, the Submariner and the Seamaster have split the room down the middle. Here&apos;s how they got there — and where...",
    body: [
      "Six decades. Two tool watches. One buyer&apos;s market that won&apos;t sit still.",
      "Rolex launched the Submariner in 1953 with one job: tell time underwater. Omega launched the Seamaster in 1948 for the British military. By 1995, both had become symbols of something quite different.",
      "Today, on the secondary market, the Submariner commands roughly 1.4× the price of a comparable Seamaster. Whether that gap is justified depends entirely on who you ask.",
    ],
    tags: ["Watches", "Buyer&apos;s Guide", "Comparison"],
  },
  {
    id: "st-003",
    slug: "the-7-day-authentication-checklist",
    title: "The 7-day authentication checklist",
    subtitle: "Every HYPE specialist follows the same sequence. Here it is.",
    category: "How-to",
    readTime: 4,
    publishedOn: "May 30, 2026",
    author: "HYPE Editorial",
    hero: "linear-gradient(135deg,#2a2a3e 0%,#16162a 100%)",
    excerpt:
      "We open with the box, end with the SKU. Seven steps, in order, every time — for sneakers, watches, and streetwear alike.",
    body: [
      "Our specialists follow the same seven-step process on every lot — sneakers, watches, and streetwear alike. Here it is, in order.",
      "1. Box & label: print quality, barcode SKU, factory code alignment. 2. Materials: stitching density, grain pattern, weight on the scale. 3. Construction: glue lines, seam tolerances, sole bonding. 4. Hardware: lace tips, eyelets, aglets — the smallest part is the tell. 5. Size tag: font, spacing, season code. 6. Provenance: receipt, original platform, ownership chain. 7. Final: cross-reference the SKU against our database of 28,000+ confirmed counterfeits.",
    ],
    tags: ["Authentication", "How-to", "HYPE"],
  },
  {
    id: "st-004",
    slug: "why-your-yeezy-350-is-still-worth-something",
    title: "Why your Yeezy 350 is still worth something",
    subtitle: "The resale curve six months after the brand went dark",
    category: "Market",
    readTime: 5,
    publishedOn: "May 22, 2026",
    author: "Vikram J.",
    hero: "linear-gradient(135deg,#352843 0%,#1a0e26 100%)",
    excerpt:
      "The doomsday predictions were wrong. The Yeezy 350 secondary market has, in fact, stabilized. Here&apos;s why, and where it goes...",
    body: [
      "When the adidas-Ye split was announced, the resale market for Yeezy 350s dropped 40% in two weeks. That was October 2024. Today, the average resale price is up 18% from that trough.",
      "The reason is supply: adidas stopped producing. The reason is also demand: the silhouette has become culturally embedded in a way no single brand decision can undo.",
      "If you own a 350, hold. If you&apos;re looking to buy, the Zebras and Belugas are the most liquid.",
    ],
    tags: ["Market", "Yeezy", "Resale"],
  },
  {
    id: "st-005",
    slug: "the-rise-of-indian-streetwear",
    title: "The rise of Indian streetwear",
    subtitle: "Six homegrown labels worth watching in 2026",
    category: "Streetwear",
    readTime: 7,
    publishedOn: "May 14, 2026",
    author: "Aanya K.",
    hero: "linear-gradient(135deg,#4a2a3a 0%,#1e0e1a 100%)",
    excerpt:
      "Indian streetwear is having its moment. Six labels leading the charge — and why the international market is finally paying...",
    body: [
      "For most of the last decade, &lsquo;Indian streetwear&rsquo; was synonymous with Supreme knockoffs. That changed in 2024.",
      "Today, labels like NorBlack, Almost Gods, Bluorng, and The Souled Store are exporting to 30+ countries. The aesthetic is distinct: heavier on hand-loomed textiles, more inclined toward maximalist print, less reliant on the streetwear-starter pack of dropped shoulders and box logos.",
    ],
    tags: ["Indian", "Streetwear", "Culture"],
  },
  {
    id: "st-006",
    slug: "the-quiet-comeback-of-the-casio-f-91w",
    title: "The quiet comeback of the Casio F-91W",
    subtitle: "A ₹1,000 watch that&apos;s outperforming the Submariner in 2026",
    category: "Watches",
    readTime: 3,
    publishedOn: "May 7, 2026",
    author: "Rohan M.",
    hero: "linear-gradient(135deg,#2a2a2a 0%,#0a0a0a 100%)",
    excerpt:
      "It costs ₹1,000. It looks like it costs ₹1,000. And it sold 4.2 million units globally last year. Why?",
    body: [
      "The F-91W is the best-selling watch in history. Not figuratively — literally. Casio has shipped over 100 million units since 1989.",
      "Last year, in the middle of a luxury watch downturn, the F-91W moved 4.2 million units globally. It is, by any measure, a category of one.",
    ],
    tags: ["Casio", "Watches", "Culture"],
  },
  {
    id: "st-007",
    slug: "how-to-photograph-your-listing",
    title: "How to photograph your listing in 5 minutes",
    subtitle: "The lighting setup that gets 3× more bids, with one lamp and a bedsheet",
    category: "How-to",
    readTime: 4,
    publishedOn: "Apr 28, 2026",
    author: "HYPE Editorial",
    hero: "linear-gradient(135deg,#3a3a3a 0%,#1a1a1a 100%)",
    excerpt:
      "Three angles. One soft light. A white bedsheet. The lot photos that consistently out-perform on HYPE — and the gear you already...",
    body: [
      "Three angles consistently out-perform on HYPE: 3/4 hero, sole, and a tight detail shot of the SKU tag.",
      "You don&apos;t need a studio. You need: one soft lamp (a desk lamp with a white t-shirt over it works), a white bedsheet, and a window with north-facing light.",
      "The five-minute setup gets you roughly 3× more bids than default phone photos. We tested it.",
    ],
    tags: ["Photography", "How-to", "Selling"],
  },
  {
    id: "st-008",
    slug: "the-cardigan-renaissance",
    title: "The cardigan renaissance",
    subtitle: "Why the most-bid collectible of 2026 isn&apos;t a sneaker",
    category: "Collectibles",
    readTime: 6,
    publishedOn: "Apr 18, 2026",
    author: "Priya S.",
    hero: "linear-gradient(135deg,#3a3020 0%,#1a160a 100%)",
    excerpt:
      "It&apos;s not a Jordan. It&apos;s not a Rolex. The single most-bid collectible on HYPE in Q1 2026 was a 1987 L.L. Bean cardigan.",
    body: [
      "We didn&apos;t see this coming. The single most-bid collectible on HYPE in Q1 2026 was a 1987 L.L. Bean cardigan, originally priced at $39.",
      "It sold for ₹18,400. The buyer was a 23-year-old in Bangalore. The seller was a 61-year-old in Vermont.",
    ],
    tags: ["Cardigan", "Collectibles", "Vintage"],
  },
];

export const JOURNAL_CATEGORIES = [
  "All",
  "Sneakers",
  "Watches",
  "Streetwear",
  "Collectibles",
  "How-to",
  "Market",
] as const;

export type JournalCategory = (typeof JOURNAL_CATEGORIES)[number];

export function getStoryBySlug(slug: string): JournalStory | undefined {
  return JOURNAL_STORIES.find((s) => s.slug === slug);
}

export function getRelatedStories(
  current: JournalStory,
  limit = 3,
): JournalStory[] {
  return JOURNAL_STORIES.filter(
    (s) => s.id !== current.id && s.category === current.category,
  ).slice(0, limit);
}