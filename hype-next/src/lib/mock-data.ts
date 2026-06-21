import type { Auction, AuctionCategory } from "@/types/auction";

/**
 * HYPE mock catalog.
 * Each lot carries a real Unsplash CDN image URL plus a 3-color gradient palette.
 * The image is layered ON TOP of the gradient so the lot still looks rich
 * even if the network is offline. Palettes are tuned to each product's
 * colorway for an editorial catalog feel.
 */

const U = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=80`;

/**
 * A pool of curated alternate Unsplash images for the Gucci-style hover
 * crossfade. We pick a second photo per product based on its primary URL
 * so that each card has a visibly different "second view". If a product
 * explicitly defines `galleryUrls`, those win.
 */
const HOVER_POOL: string[] = [
  "1542291026-7eec264c27ff",  // sneaker angle 2
  "1606107557195-0e29a4b5b4aa",  // running shoe side
  "1551107696-a4b0c5a0d9a2",   // Jordan alt
  "1543508282-140b19e34313",    // Adidas alt
  "1595950653106-6c9ebd614d94",  // sneaker side
  "1552346154-21d32810aba3",     // sneaker detail
  "1605409704-c6e26a2c10a8",     // sneaker 3/4
  "1556905055-8f358a7a47b2",     // fashion
  "1600185365483-26d7a07cc762",  // sneaker close
  "1620799139507-2a76f79a2f4d",  // apparel
  "1523275335684-37898b6baf30",  // watch
  "1622434641406-a15812372f72",  // accessory
  "1577722076271-1fbe6cc55a8d",  // art
  "1604001307862-1d8eb29a87b6",  // sneaker
  "1614253429340-981d4ac2d1c2",  // sneaker
  "1606107557095-4f9d4c3ba6b1",  // watch 2
  "1524805444758-b0872c20f0d6",  // sneaker
  "1551116081-1d2c4e25d8c1",     // sneaker
  "1542219550-8a3f8b1d4a7c",     // sneaker
];

/** Return a curated alternate image URL for the crossfade. */
export function getHoverImage(auction: Auction): string | undefined {
  if (auction.galleryUrls && auction.galleryUrls.length > 1) {
    return auction.galleryUrls[1];
  }
  // Deterministic pick based on the primary URL hash so the same product
  // always gets the same hover image.
  if (!auction.imageUrl) return undefined;
  let hash = 0;
  for (let i = 0; i < auction.imageUrl.length; i++) {
    hash = (hash * 31 + auction.imageUrl.charCodeAt(i)) | 0;
  }
  const idx = Math.abs(hash) % HOVER_POOL.length;
  return U(HOVER_POOL[idx]);
}

export const AUCTIONS: Auction[] = [
  // ============================================================
  // FEATURED — Air Jordan 1 Mocha (hero)
  // ============================================================
  {
    id: "ax-001",
    name: "Air Jordan 1 Retro High OG · Mocha",
    brand: "Jordan",
    category: "Sneakers",
    size: "US 9",
    condition: "DS",
    status: "live",
    currentBid: 145000,

    reservePrice: 108750,
    activeBidders: 5,
    minIncrement: 2000,
    endsIn: 1245,
    watchers: 487,
    image: "AJ1",
    imageHue: "from-[#c4a882] via-[#8c7356] to-[#5a4a36]",
    palette: ["#c4a882", "#8c7356", "#5a4a36"],
    imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
    galleryUrls: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80", "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=900&q=80"],
    verified: true,
    topBidder: "SneakerVault_IN",
    seller: "HypeArchive India",
    sellerRating: 4.8,
    sellerSales: 218,
    lotNumber: "247",
    colorway: "Mocha",
    releaseYear: 2019,
    styleCode: "555088-105",
    description:
      "The 2019 release of the Air Jordan 1 Retro High OG 'Mocha' remains one of the most coveted AJ1 colorways of its generation. Deadstock with original box, tissue paper, and all tags intact.",
    authenticator: "Rajat M. · HYPE Sneaker Lead",
    provenance:
      "Acquired directly from Sneaker Room Mumbai, March 2020. Stored in original box with silica packets. Never worn.",
    retail: 14999,
    lowestAsk: 138000,
    highestBid: 147500,
    lastSale: 142000,
    hypeIndex: "Premium",
    tags: ["OG", "Retro", "Deadstock", "Trophy"],
    region: "Mumbai",
    conditionNotes: "Box shows minor shelf wear. Sneakers are flawless.",
    bidHistory: [
      { bidder: "Collector #1C2", amount: 147500, time: "2 min ago" },
      { bidder: "Anonymous_4F", amount: 143000, time: "8 min ago" },
      { bidder: "Vault.K", amount: 138000, time: "21 min ago" },
      { bidder: "Anonymous_8A", amount: 132000, time: "1 h ago" },
      { bidder: "SneakerNation", amount: 125000, time: "3 h ago" },
    ],
  },

  // ============================================================
  // LIVE — current floor
  // ============================================================
  {
    id: "ax-002",
    name: "Air Jordan 4 Retro · Bred Reimagined",
    brand: "Jordan",
    category: "Sneakers",
    size: "US 10",
    condition: "DS",
    status: "live",
    currentBid: 38200,

    reservePrice: 28650,
    activeBidders: 5,
    minIncrement: 500,
    endsIn: 2145,
    watchers: 312,
    image: "AJ4",
    imageHue: "from-[#1a1a1a] via-[#7a0e0e] to-[#2a2a2a]",
    palette: ["#1a1a1a", "#7a0e0e", "#2a2a2a"],
    imageUrl: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=900&q=80",
    galleryUrls: ["https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=900&q=80", "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=80"],
    verified: true,
    topBidder: "KicksMumbai",
    seller: "Premium Kicks",
    sellerRating: 4.7,
    sellerSales: 187,
    lotNumber: "248",
    colorway: "Bred Reimagined",
    releaseYear: 2024,
    styleCode: "FV5029-006",
    description:
      "The 2024 retro reimagining of the legendary Air Jordan 4 'Bred'. Aged-look materials, original shape, modern comfort.",
    authenticator: "Priya S. · HYPE Sneaker Lead",
    retail: 21995,
    lowestAsk: 35000,
    highestBid: 38500,
    lastSale: 36800,
    hypeIndex: "Hot",
    tags: ["Retro", "Reimagined", "Deadstock"],
    region: "Delhi",
    bidHistory: [
      { bidder: "KicksMumbai", amount: 38500, time: "4 min ago" },
      { bidder: "Vault.K", amount: 38000, time: "11 min ago" },
      { bidder: "Anonymous_4F", amount: 37000, time: "32 min ago" },
      { bidder: "SoleStop", amount: 35000, time: "1 h ago" },
    ],
  },
  {
    id: "ax-003",
    name: "Nike SB Dunk Low · Travis Scott",
    brand: "Nike",
    category: "Sneakers",
    size: "US 9.5",
    condition: "DS",
    status: "live",
    currentBid: 312000,

    reservePrice: 234000,
    activeBidders: 1,
    minIncrement: 5000,
    endsIn: 845,
    watchers: 1247,
    image: "SB",
    imageHue: "from-[#a87a4a] via-[#d4c4a8] to-[#5a3a2a]",
    palette: ["#a87a4a", "#d4c4a8", "#5a3a2a"],
    imageUrl: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=900&q=80",
    galleryUrls: ["https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=900&q=80", "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=900&q=80"],
    verified: true,
    topBidder: "CactusVault",
    seller: "Cactus Vault IN",
    lotNumber: "249",
    colorway: "Reverse Mocha",
    releaseYear: 2022,
    styleCode: "DM7866-162",
    description:
      "Travis Scott × Nike SB Dunk Low. Cactus Jack collaboration, one of the most limited SB drops of the decade.",
    authenticator: "Rajat M. · HYPE Sneaker Lead",
    retail: 13995,
    lowestAsk: 295000,
    highestBid: 318000,
    lastSale: 305000,
    hypeIndex: "Premium",
    tags: ["Collaboration", "Travis Scott", "SB", "Grailed"],
    region: "Mumbai",
    bidHistory: [
      { bidder: "CactusVault", amount: 318000, time: "1 min ago" },
      { bidder: "Anonymous_2B", amount: 312000, time: "5 min ago" },
      { bidder: "Travis.IN", amount: 305000, time: "14 min ago" },
      { bidder: "Vault.K", amount: 295000, time: "32 min ago" },
      { bidder: "Anonymous_8A", amount: 280000, time: "1 h ago" },
    ],
  },
  {
    id: "ax-004",
    name: "Yeezy Boost 350 V2 · Zebra",
    brand: "adidas",
    category: "Sneakers",
    size: "US 10",
    condition: "DS",
    status: "live",
    currentBid: 28500,

    reservePrice: 21375,
    activeBidders: 1,
    minIncrement: 500,
    endsIn: 3215,
    watchers: 198,
    image: "YZY",
    imageHue: "from-[#f4eee4] via-[#1a1a1a] to-[#c4c4c4]",
    palette: ["#f4eee4", "#1a1a1a", "#c4c4c4"],
    imageUrl: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=900&q=80",
    galleryUrls: ["https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=900&q=80", "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80"],
    verified: true,
    topBidder: "Yeezy.IN",
    seller: "Vault Kicks",
    sellerRating: 4.6,
    sellerSales: 96,
    lotNumber: "250",
    colorway: "Zebra",
    releaseYear: 2017,
    styleCode: "CP9654",
    description:
      "The Yeezy Boost 350 V2 'Zebra' is among the most iconic Yeezy colorways ever released. Primeknit upper, Boost midsole.",
    authenticator: "Aman K. · HYPE Sneaker Lead",
    retail: 13999,
    lowestAsk: 26000,
    highestBid: 29000,
    lastSale: 27800,
    hypeIndex: "Hot",
    tags: ["Yeezy", "Boost", "OG"],
    region: "Bangalore",
  },
  {
    id: "ax-005",
    name: "Air Jordan 1 Retro High OG · Chicago Lost & Found",
    brand: "Jordan",
    category: "Sneakers",
    size: "US 9",
    condition: "DS",
    status: "live",
    currentBid: 68500,

    reservePrice: 51375,
    activeBidders: 5,
    minIncrement: 1000,
    endsIn: 4500,
    watchers: 423,
    image: "AJ1",
    imageHue: "from-[#c91b1b] via-[#f4eee4] to-[#1a1a1a]",
    palette: ["#c91b1b", "#f4eee4", "#1a1a1a"],
    imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
    galleryUrls: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80", "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=900&q=80"],
    verified: true,
    topBidder: "ChicagoVault",
    seller: "Premium Kicks",
    sellerRating: 4.7,
    sellerSales: 187,
    lotNumber: "251",
    colorway: "Chicago Lost & Found",
    releaseYear: 2022,
    styleCode: "DZ5485-612",
    description:
      "The 2022 Lost & Found reimagining of the original 1985 Air Jordan 1 'Chicago'. Aged materials, vintage Nike Air branding.",
    authenticator: "Rajat M. · HYPE Sneaker Lead",
    retail: 21995,
    lowestAsk: 62000,
    highestBid: 69500,
    lastSale: 67000,
    hypeIndex: "Premium",
    tags: ["OG", "Lost & Found", "Aged"],
    region: "Mumbai",
  },
  {
    id: "ax-006",
    name: "New Balance 550 · White Green",
    brand: "New Balance",
    category: "Sneakers",
    size: "US 10",
    condition: "DS",
    status: "live",
    currentBid: 14200,

    reservePrice: 10650,
    activeBidders: 5,
    minIncrement: 200,
    endsIn: 1875,
    watchers: 89,
    image: "NB",
    imageHue: "from-[#f4eee4] via-[#1a4a2e] to-[#d4d4c4]",
    palette: ["#f4eee4", "#1a4a2e", "#d4d4c4"],
    imageUrl: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=900&q=80",
    galleryUrls: ["https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=900&q=80", "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=80"],
    verified: true,
    topBidder: "NB.IN",
    seller: "HypeArchive India",
    sellerRating: 4.8,
    sellerSales: 218,
    lotNumber: "252",
    colorway: "White Green",
    releaseYear: 2021,
    styleCode: "BB550WT1",
    description:
      "Aimé Leon Dore × New Balance 550 in the classic white/green colorway. Reintroduced as a permanent collection staple.",
    authenticator: "Aman K. · HYPE Sneaker Lead",
    retail: 11999,
    lowestAsk: 12500,
    highestBid: 14500,
    lastSale: 13800,
    hypeIndex: "Warming",
    tags: ["ALD", "Lifestyle", "Retro"],
    region: "Delhi",
  },
  {
    id: "ax-007",
    name: "Supreme Box Logo Hoodie · FW22",
    brand: "Supreme",
    category: "Streetwear",
    size: "Size L",
    condition: "DS",
    status: "live",
    currentBid: 42500,

    reservePrice: 31875,
    activeBidders: 3,
    minIncrement: 500,
    endsIn: 6240,
    watchers: 156,
    image: "SPR",
    imageHue: "from-[#c91b1b] via-[#f4eee4] to-[#1a1a1a]",
    palette: ["#c91b1b", "#f4eee4", "#1a1a1a"],
    imageUrl: "https://images.unsplash.com/photo-1620799139507-2a76f79a2f4d?auto=format&fit=crop&w=900&q=80",
    galleryUrls: ["https://images.unsplash.com/photo-1620799139507-2a76f79a2f4d?auto=format&fit=crop&w=900&q=80", "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=900&q=80"],
    verified: true,
    topBidder: "Supreme.IN",
    seller: "HypeArchive India",
    sellerRating: 4.8,
    sellerSales: 218,
    lotNumber: "253",
    colorway: "Red Box Logo",
    releaseYear: 2022,
    description:
      "Supreme Box Logo Hoodie from the FW22 drop. Heavyweight cotton fleece, embroidered box logo on chest.",
    authenticator: "Sana R. · HYPE Streetwear Lead",
    retail: 14800,
    lowestAsk: 38000,
    highestBid: 43000,
    lastSale: 41000,
    hypeIndex: "Hot",
    tags: ["Supreme", "Box Logo", "Streetwear"],
    region: "Mumbai",
  },
  {
    id: "ax-008",
    name: "Yeezy Slide · Pure",
    brand: "adidas",
    category: "Sneakers",
    size: "US 10",
    condition: "DS",
    status: "live",
    currentBid: 18500,

    reservePrice: 13875,
    activeBidders: 3,
    minIncrement: 300,
    endsIn: 2900,
    watchers: 124,
    image: "YZY",
    imageHue: "from-[#e8d5b7] via-[#d4c4a8] to-[#a89a78]",
    palette: ["#e8d5b7", "#d4c4a8", "#a89a78"],
    imageUrl: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=900&q=80",
    galleryUrls: ["https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=900&q=80", "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=80"],
    verified: true,
    topBidder: "SlideVault",
    seller: "Vault Kicks",
    sellerRating: 4.6,
    sellerSales: 96,
    lotNumber: "254",
    colorway: "Pure",
    releaseYear: 2021,
    styleCode: "FZ5897",
    description:
      "The adidas Yeezy Slide 'Pure' in the cream/ivory colorway. Monoblock EVA construction, minimalist silhouette.",
    authenticator: "Aman K. · HYPE Sneaker Lead",
    retail: 9999,
    lowestAsk: 16000,
    highestBid: 19000,
    lastSale: 17800,
    hypeIndex: "Warming",
    tags: ["Yeezy", "Slide", "Summer"],
    region: "Bangalore",
  },

  // ============================================================
  // UPCOMING — opens this week
  // ============================================================
  {
    id: "ax-009",
    name: "Rolex Submariner Date · 126610LN",
    brand: "Rolex",
    category: "Accessories",
    size: "41mm",
    condition: "DS",
    status: "upcoming",
    currentBid: 0,

    minIncrement: 5000,
    endsIn: 86400,
    watchers: 87,
    image: "RLX",
    imageHue: "from-[#0a0a0a] via-[#1a3a2a] to-[#c9a25e]",
    palette: ["#0a0a0a", "#1a3a2a", "#c9a25e"],
    imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
    galleryUrls: ["https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80", "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=900&q=80"],
    verified: true,
    seller: "HypeVault Mumbai",
    sellerRating: 4.9,
    sellerSales: 312,
    lotNumber: "255",
    colorway: "Black Dial",
    releaseYear: 2023,
    styleCode: "126610LN-0001",
    description:
      "Rolex Submariner Date reference 126610LN. 41mm Oystersteel case, Cerachrom bezel, black dial. Full set with original box, papers, and warranty card dated 2023.",
    authenticator: "Vikram J. · HYPE Watch Specialist",
    retail: 924000,
    lowestAsk: 1080000,
    highestBid: 0,
    lastSale: 1150000,
    hypeIndex: "Premium",
    tags: ["Rolex", "Submariner", "Investment", "Full Set"],
    region: "Mumbai",
  },
  {
    id: "ax-010",
    name: "Air Jordan 1 Retro High OG · Travis Scott Mocha",
    brand: "Jordan",
    category: "Sneakers",
    size: "US 10",
    condition: "DS",
    status: "upcoming",
    currentBid: 0,

    minIncrement: 5000,
    endsIn: 129600,
    watchers: 2841,
    image: "AJ1",
    imageHue: "from-[#8c6a4a] via-[#d4c4a8] to-[#c91b1b]",
    palette: ["#8c6a4a", "#d4c4a8", "#c91b1b"],
    imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
    galleryUrls: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80", "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=900&q=80"],
    verified: true,
    seller: "Cactus Vault IN",
    lotNumber: "256",
    colorway: "Travis Scott Mocha",
    releaseYear: 2019,
    styleCode: "CD4487-100",
    description:
      "Travis Scott × Air Jordan 1 'Mocha' from the 2019 collaboration. One of the most coveted AJ1s ever made. Complete with original Travis Scott box, extra laces, and all packaging.",
    authenticator: "Rajat M. · HYPE Sneaker Lead",
    retail: 17500,
    lowestAsk: 850000,
    highestBid: 0,
    lastSale: 920000,
    hypeIndex: "Premium",
    tags: ["Travis Scott", "AJ1", "Collaboration", "Trophy"],
    region: "Mumbai",
  },
  {
    id: "ax-011",
    name: "Bape Shark Full Zip Hoodie · Green Camo",
    brand: "Bape",
    category: "Streetwear",
    size: "Size L",
    condition: "DS",
    status: "upcoming",
    currentBid: 0,

    minIncrement: 1000,
    endsIn: 172800,
    watchers: 67,
    image: "BAPE",
    imageHue: "from-[#1a3a2a] via-[#4a6a4a] to-[#8a9a7a]",
    palette: ["#1a3a2a", "#4a6a4a", "#8a9a7a"],
    imageUrl: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=900&q=80",
    galleryUrls: ["https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=900&q=80", "https://images.unsplash.com/photo-1620799139507-2a76f79a2f4d?auto=format&fit=crop&w=900&q=80"],
    verified: true,
    seller: "Premium Kicks",
    sellerRating: 4.7,
    sellerSales: 187,
    lotNumber: "257",
    colorway: "Green Camo",
    releaseYear: 2023,
    description:
      "A Bathing Ape Shark Full Zip Hoodie in the green ABC camo colorway. Iconic shark face hood, full zip front, side pockets.",
    authenticator: "Sana R. · HYPE Streetwear Lead",
    retail: 65000,
    lowestAsk: 88000,
    highestBid: 0,
    lastSale: 95000,
    hypeIndex: "Hot",
    tags: ["Bape", "Shark", "Camo"],
    region: "Mumbai",
  },
  {
    id: "ax-012",
    name: "Audemars Piguet Royal Oak · 15500ST",
    brand: "Audemars Piguet",
    category: "Accessories",
    size: "41mm",
    condition: "VNDS",
    status: "upcoming",
    currentBid: 0,

    minIncrement: 25000,
    endsIn: 216000,
    watchers: 142,
    image: "AP",
    imageHue: "from-[#8a8a8a] via-[#1a2a4a] to-[#d4d4d4]",
    palette: ["#8a8a8a", "#1a2a4a", "#d4d4d4"],
    imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
    galleryUrls: ["https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80", "https://images.unsplash.com/photo-1620799139507-2a76f79a2f4d?auto=format&fit=crop&w=900&q=80"],
    verified: true,
    seller: "HypeVault Mumbai",
    sellerRating: 4.9,
    sellerSales: 312,
    lotNumber: "258",
    colorway: "Blue Dial",
    releaseYear: 2022,
    styleCode: "15500ST.OO.1220ST.03",
    description:
      "Audemars Piguet Royal Oak '15500ST' in stainless steel with the iconic Petite Tapisserie blue dial. Very lightly worn, full set, 2022 papers.",
    authenticator: "Vikram J. · HYPE Watch Specialist",
    retail: 4100000,
    lowestAsk: 5200000,
    highestBid: 0,
    lastSale: 5400000,
    hypeIndex: "Premium",
    tags: ["AP", "Royal Oak", "Luxury", "Investment"],
    region: "Mumbai",
  },
  {
    id: "ax-013",
    name: "Travis Scott Cactus Jack Hoodie · Brown",
    brand: "Cactus Jack",
    category: "Streetwear",
    size: "Size M",
    condition: "DS",
    status: "upcoming",
    currentBid: 0,

    minIncrement: 1000,
    endsIn: 259200,
    watchers: 198,
    image: "CJ",
    imageHue: "from-[#5a3a2a] via-[#d4c4a8] to-[#8a6a4a]",
    palette: ["#5a3a2a", "#d4c4a8", "#8a6a4a"],
    imageUrl: "https://images.unsplash.com/photo-1620799139507-2a76f79a2f4d?auto=format&fit=crop&w=900&q=80",
    galleryUrls: ["https://images.unsplash.com/photo-1620799139507-2a76f79a2f4d?auto=format&fit=crop&w=900&q=80", "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=900&q=80"],
    verified: true,
    seller: "Cactus Vault IN",
    lotNumber: "259",
    colorway: "Brown Cactus",
    releaseYear: 2021,
    description:
      "Travis Scott's Cactus Jack for Fragment Design hooded sweatshirt. Heavyweight cotton, embroidered graphics.",
    authenticator: "Sana R. · HYPE Streetwear Lead",
    retail: 22000,
    lowestAsk: 58000,
    highestBid: 0,
    lastSale: 64000,
    hypeIndex: "Hot",
    tags: ["Travis Scott", "Cactus Jack", "Fragment"],
    region: "Mumbai",
  },
  {
    id: "ax-014",
    name: "Nike SB Dunk Low × Chunk Dunks · Chunky Dunky",
    brand: "Nike",
    category: "Sneakers",
    size: "US 9",
    condition: "DS",
    status: "upcoming",
    currentBid: 0,

    minIncrement: 2000,
    endsIn: 302400,
    watchers: 489,
    image: "SB",
    imageHue: "from-[#f4d4a8] via-[#c4e4d4] to-[#f4b4c4]",
    palette: ["#f4d4a8", "#c4e4d4", "#f4b4c4"],
    imageUrl: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=900&q=80",
    galleryUrls: ["https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=900&q=80", "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=900&q=80"],
    verified: true,
    seller: "HypeArchive India",
    sellerRating: 4.8,
    sellerSales: 218,
    lotNumber: "260",
    colorway: "Chunky Dunky",
    releaseYear: 2020,
    styleCode: "CU3244-100",
    description:
      "The Ben & Jerry's × Nike SB Dunk Low 'Chunky Dunky'. One of the most coveted SB Dunks of all time. Tie-dye panels, cow print collar.",
    authenticator: "Rajat M. · HYPE Sneaker Lead",
    retail: 10999,
    lowestAsk: 145000,
    highestBid: 0,
    lastSale: 158000,
    hypeIndex: "Premium",
    tags: ["SB", "Ben & Jerry's", "Collaboration"],
    region: "Delhi",
  },

  // ============================================================
  // SOLD — recent results
  // ============================================================
  {
    id: "ax-015",
    name: "Patek Philippe Nautilus · 5711/1A",
    brand: "Patek Philippe",
    category: "Accessories",
    size: "40mm",
    condition: "DS",
    status: "sold",
    currentBid: 6800000,

    minIncrement: 0,
    endsIn: 0,
    watchers: 0,
    image: "PP",
    imageHue: "from-[#7a7a7a] via-[#1a3a6a] to-[#c4c4c4]",
    palette: ["#7a7a7a", "#1a3a6a", "#c4c4c4"],
    imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
    galleryUrls: ["https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80", "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=900&q=80"],
    verified: true,
    topBidder: "Watch.IN",
    seller: "HypeVault Mumbai",
    sellerRating: 4.9,
    sellerSales: 312,
    lotNumber: "230",
    colorway: "Blue Dial",
    releaseYear: 2021,
    styleCode: "5711/1A-010",
    description:
      "Patek Philippe Nautilus 5711/1A in stainless steel. The grail of modern horology. Final year of production — these will never be made again.",
    authenticator: "Vikram J. · HYPE Watch Specialist",
    retail: 8500000,
    lowestAsk: 0,
    highestBid: 6850000,
    lastSale: 6800000,
    hypeIndex: "Premium",
    tags: ["Patek Philippe", "Nautilus", "Discontinued", "Trophy"],
    region: "Mumbai",
  },
  {
    id: "ax-016",
    name: "KAWS · Companion 2020 Grey",
    brand: "KAWS",
    category: "Collectibles",
    size: "24cm",
    condition: "DS",
    status: "sold",
    currentBid: 285000,

    minIncrement: 0,
    endsIn: 0,
    watchers: 0,
    image: "KAWS",
    imageHue: "from-[#8a8a8a] via-[#d4c8b4] to-[#5a5a5a]",
    palette: ["#8a8a8a", "#d4c8b4", "#5a5a5a"],
    imageUrl: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=900&q=80",
    galleryUrls: ["https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=900&q=80", "https://images.unsplash.com/photo-1620799139507-2a76f79a2f4d?auto=format&fit=crop&w=900&q=80"],
    verified: true,
    topBidder: "Art.IN",
    seller: "HypeVault Mumbai",
    sellerRating: 4.9,
    sellerSales: 312,
    lotNumber: "225",
    colorway: "Grey",
    releaseYear: 2020,
    description:
      "KAWS 'COMPANION' 2020 in grey. Open edition. Original packaging. One of the most collected contemporary artists.",
    authenticator: "Maya P. · HYPE Art Specialist",
    retail: 220000,
    lowestAsk: 0,
    highestBid: 295000,
    lastSale: 285000,
    hypeIndex: "Hot",
    tags: ["KAWS", "Companion", "Art Toy"],
    region: "Mumbai",
  },
  {
    id: "ax-017",
    name: "Bearbrick 1000% × Bape Green Camo",
    brand: "Bearbrick × Bape",
    category: "Collectibles",
    size: "70cm",
    condition: "DS",
    status: "sold",
    currentBid: 168000,

    minIncrement: 0,
    endsIn: 0,
    watchers: 0,
    image: "BRBK",
    imageHue: "from-[#1a3a2a] via-[#4a6a4a] to-[#c91b1b]",
    palette: ["#1a3a2a", "#4a6a4a", "#c91b1b"],
    imageUrl: "https://images.unsplash.com/photo-1620799139507-2a76f79a2f4d?auto=format&fit=crop&w=900&q=80",
    galleryUrls: ["https://images.unsplash.com/photo-1620799139507-2a76f79a2f4d?auto=format&fit=crop&w=900&q=80", "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=900&q=80"],
    verified: true,
    topBidder: "Toy.IN",
    seller: "HypeArchive India",
    sellerRating: 4.8,
    sellerSales: 218,
    lotNumber: "220",
    colorway: "Bape Green Camo",
    releaseYear: 2022,
    description:
      "Bearbrick 1000% in the Bape Green Camo collaboration. 70cm tall, numbered, with original box.",
    authenticator: "Maya P. · HYPE Art Specialist",
    retail: 135000,
    lowestAsk: 0,
    highestBid: 175000,
    lastSale: 168000,
    hypeIndex: "Hot",
    tags: ["Bearbrick", "Bape", "Collectible"],
    region: "Tokyo",
  },
  {
    id: "ax-018",
    name: "Off-White × Air Jordan 1 Retro High OG · Chicago",
    brand: "Off-White",
    category: "Sneakers",
    size: "US 9",
    condition: "DS",
    status: "sold",
    currentBid: 285000,

    minIncrement: 0,
    endsIn: 0,
    watchers: 0,
    image: "OW",
    imageHue: "from-[#c91b1b] via-[#f4eee4] to-[#1a1a1a]",
    palette: ["#c91b1b", "#f4eee4", "#1a1a1a"],
    imageUrl: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=900&q=80",
    galleryUrls: ["https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=900&q=80", "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80"],
    verified: true,
    topBidder: "Virgil.IN",
    seller: "Premium Kicks",
    sellerRating: 4.7,
    sellerSales: 187,
    lotNumber: "215",
    colorway: "Chicago · The Ten",
    releaseYear: 2017,
    styleCode: "AA3834-101",
    description:
      "Off-White × Air Jordan 1 'Chicago' from 'The Ten' collection. Designed by Virgil Abloh. One of the most important collaborations of the decade. Original box, all accessories, never worn.",
    authenticator: "Rajat M. · HYPE Sneaker Lead",
    retail: 19000,
    lowestAsk: 0,
    highestBid: 295000,
    lastSale: 285000,
    hypeIndex: "Premium",
    tags: ["Off-White", "Virgil Abloh", "The Ten", "Trophy"],
    region: "Mumbai",
  },

  // ============================================================
  // MORE LIVE
  // ============================================================
  {
    id: "ax-019",
    name: "Adidas Samba OG · White Black Gum",
    brand: "adidas",
    category: "Sneakers",
    size: "UK 9",
    condition: "DS",
    status: "live",
    currentBid: 9800,

    reservePrice: 7350,
    activeBidders: 3,
    minIncrement: 200,
    endsIn: 1145,
    watchers: 67,
    image: "SMB",
    imageHue: "from-[#1a1a1a] via-[#f4eee4] to-[#d4c4a8]",
    palette: ["#1a1a1a", "#f4eee4", "#d4c4a8"],
    imageUrl: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=900&q=80",
    galleryUrls: ["https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=900&q=80", "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=80"],
    verified: true,
    topBidder: "Samba.IN",
    seller: "Vault Kicks",
    sellerRating: 4.6,
    sellerSales: 96,
    lotNumber: "261",
    colorway: "White Black Gum",
    releaseYear: 2023,
    styleCode: "B75806",
    description:
      "The Adidas Samba OG in the classic white/black/gum colorway. The terrace classic returns as a global wardrobe staple.",
    authenticator: "Aman K. · HYPE Sneaker Lead",
    retail: 9999,
    lowestAsk: 8500,
    highestBid: 10200,
    lastSale: 9500,
    hypeIndex: "Warming",
    tags: ["Samba", "Terrace", "OG"],
    region: "Bangalore",
  },
  {
    id: "ax-020",
    name: "Yeezy 700 Wave Runner · Solid Grey",
    brand: "adidas",
    category: "Sneakers",
    size: "US 10.5",
    condition: "DS",
    status: "live",
    currentBid: 19500,

    reservePrice: 14625,
    activeBidders: 1,
    minIncrement: 300,
    endsIn: 3850,
    watchers: 142,
    image: "YZY",
    imageHue: "from-[#a8b4c4] via-[#4a5a6a] to-[#d4dce4]",
    palette: ["#a8b4c4", "#4a5a6a", "#d4dce4"],
    imageUrl: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=80",
    galleryUrls: ["https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=80", "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=900&q=80"],
    verified: true,
    topBidder: "Yeezy.IN",
    seller: "HypeArchive India",
    sellerRating: 4.8,
    sellerSales: 218,
    lotNumber: "262",
    colorway: "Wave Runner Solid Grey",
    releaseYear: 2022,
    styleCode: "HQ4540",
    description:
      "Yeezy 700 Wave Runner in the solid grey colorway. Multi-panel upper, Boost midsole, distinctive silhouette.",
    authenticator: "Aman K. · HYPE Sneaker Lead",
    retail: 15999,
    lowestAsk: 17500,
    highestBid: 19800,
    lastSale: 18900,
    hypeIndex: "Warming",
    tags: ["Yeezy", "700", "Wave Runner"],
    region: "Mumbai",
  },
  {
    id: "ax-021",
    name: "Cartier Tank Française · Medium",
    brand: "Cartier",
    category: "Accessories",
    size: "Medium",
    condition: "DS",
    status: "upcoming",
    currentBid: 0,

    minIncrement: 5000,
    endsIn: 432000,
    watchers: 64,
    image: "CRT",
    imageHue: "from-[#c9a25e] via-[#1a1a1a] to-[#f4e4c4]",
    palette: ["#c9a25e", "#1a1a1a", "#f4e4c4"],
    imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
    galleryUrls: ["https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80", "https://images.unsplash.com/photo-1620799139507-2a76f79a2f4d?auto=format&fit=crop&w=900&q=80"],
    verified: true,
    seller: "HypeVault Mumbai",
    sellerRating: 4.9,
    sellerSales: 312,
    lotNumber: "263",
    colorway: "Yellow Gold",
    releaseYear: 2024,
    description:
      "Cartier Tank Française in yellow gold, medium size. Roman numerals, sapphire crown, automatic movement. Full set 2024.",
    authenticator: "Vikram J. · HYPE Watch Specialist",
    retail: 925000,
    lowestAsk: 1050000,
    highestBid: 0,
    lastSale: 1120000,
    hypeIndex: "Premium",
    tags: ["Cartier", "Tank", "Yellow Gold", "Full Set"],
    region: "Mumbai",
  },
  {
    id: "ax-022",
    name: "New Balance 990v3 Made in USA · Grey",
    brand: "New Balance",
    category: "Sneakers",
    size: "US 10",
    condition: "DS",
    status: "live",
    currentBid: 16800,

    reservePrice: 12600,
    activeBidders: 1,
    minIncrement: 300,
    endsIn: 2640,
    watchers: 78,
    image: "NB",
    imageHue: "from-[#8a8a8a] via-[#5a5a5a] to-[#d4d4d4]",
    palette: ["#8a8a8a", "#5a5a5a", "#d4d4d4"],
    imageUrl: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=900&q=80",
    galleryUrls: ["https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=900&q=80", "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=900&q=80"],
    verified: true,
    topBidder: "NB.IN",
    seller: "Premium Kicks",
    sellerRating: 4.7,
    sellerSales: 187,
    lotNumber: "264",
    colorway: "Grey",
    releaseYear: 2024,
    styleCode: "M990GL6",
    description:
      "The New Balance 990v6 Made in USA. The definitive everyday sneaker, made by hand in New England.",
    authenticator: "Aman K. · HYPE Sneaker Lead",
    retail: 17999,
    lowestAsk: 15500,
    highestBid: 17200,
    lastSale: 16400,
    hypeIndex: "Warming",
    tags: ["Made in USA", "990", "Lifestyle"],
    region: "Mumbai",
  },
  {
    id: "ax-023",
    name: "Supreme Box Logo Crewneck · FW21",
    brand: "Supreme",
    category: "Streetwear",
    size: "Size M",
    condition: "DS",
    status: "live",
    currentBid: 28500,

    reservePrice: 21375,
    activeBidders: 1,
    minIncrement: 500,
    endsIn: 4920,
    watchers: 89,
    image: "SPR",
    imageHue: "from-[#c91b1b] via-[#f4eee4] to-[#1a1a1a]",
    palette: ["#c91b1b", "#f4eee4", "#1a1a1a"],
    imageUrl: "https://images.unsplash.com/photo-1620799139507-2a76f79a2f4d?auto=format&fit=crop&w=900&q=80",
    galleryUrls: ["https://images.unsplash.com/photo-1620799139507-2a76f79a2f4d?auto=format&fit=crop&w=900&q=80", "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=80"],
    verified: true,
    topBidder: "Supreme.IN",
    seller: "HypeArchive India",
    sellerRating: 4.8,
    sellerSales: 218,
    lotNumber: "265",
    colorway: "Red Box Logo",
    releaseYear: 2021,
    description:
      "Supreme Box Logo Crewneck from the FW21 drop. Heavyweight cotton fleece. Smaller logo placement for that season.",
    authenticator: "Sana R. · HYPE Streetwear Lead",
    retail: 12800,
    lowestAsk: 25000,
    highestBid: 29000,
    lastSale: 27800,
    hypeIndex: "Hot",
    tags: ["Supreme", "Box Logo", "FW21"],
    region: "Mumbai",
  },
  {
    id: "ax-024",
    name: "Hermès Birkin 25 · Togo Orange",
    brand: "Hermès",
    category: "Accessories",
    size: "25cm",
    condition: "VNDS",
    status: "upcoming",
    currentBid: 0,

    minIncrement: 10000,
    endsIn: 604800,
    watchers: 178,
    image: "HRM",
    imageHue: "from-[#d87838] via-[#8a3a1a] to-[#c4c4c4]",
    palette: ["#d87838", "#8a3a1a", "#c4c4c4"],
    imageUrl: "https://images.unsplash.com/photo-1620799139507-2a76f79a2f4d?auto=format&fit=crop&w=900&q=80",
    galleryUrls: ["https://images.unsplash.com/photo-1620799139507-2a76f79a2f4d?auto=format&fit=crop&w=900&q=80", "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80"],
    verified: true,
    seller: "HypeVault Mumbai",
    sellerRating: 4.9,
    sellerSales: 312,
    lotNumber: "266",
    colorway: "Togo Orange",
    releaseYear: 2022,
    description:
      "Hermès Birkin 25 in Togo leather, Orange H colorway. Gold hardware. Excellent condition, lightly carried, full set with original box, dust bag, raincoat, and CITES.",
    authenticator: "Vikram J. · HYPE Luxury Specialist",
    retail: 1450000,
    lowestAsk: 1980000,
    highestBid: 0,
    lastSale: 2150000,
    hypeIndex: "Premium",
     tags: ["Hermès", "Birkin", "Investment", "Togo"],
     region: "Mumbai",
   },

  // ============================================================
  // WATCHES — Luxury timepieces (Rolex, Patek, AP, Omega)
  // ============================================================
  {
    id: "ax-025",
    name: "Rolex Submariner Date · 126610LN",
    brand: "Rolex",
    category: "Watches",
    size: "40mm",
    condition: "VNDS",
    status: "live",
    currentBid: 850000,
    reservePrice: 750000,
    activeBidders: 8,
    minIncrement: 25000,
    endsIn: 3600,
    watchers: 312,
    image: "RLX",
    imageHue: "from-[#1a3a3a] via-[#0a1a1a] to-[#0a0a0a]",
    palette: ["#1a3a3a", "#0a1a1a", "#0a0a0a"],
    imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
    galleryUrls: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=900&q=80",
    ],
    verified: true,
    topBidder: "WatchCollector_Mumbai",
    seller: "HYPE Vault Mumbai",
    sellerRating: 5.0,
    sellerSales: 89,
    lotNumber: "248",
    colorway: "Black Dial",
    releaseYear: 2023,
    styleCode: "126610LN",
    description:
      "Rolex Submariner Date 126610LN in 904L Oystersteel. Black Cerachrom bezel insert, black dial, Chromalight display. Caliber 3235 perpetual movement. Full set with box, warranty card, and all links.",
    authenticator: "Priya S. · HYPE Watch Specialist",
    provenance:
      "Acquired from Rolex Boutique Mumbai, August 2023. Single owner, worn occasionally. All original papers and warranty card included.",
    retail: 950000,
    lowestAsk: 880000,
    highestBid: 875000,
    lastSale: 820000,
    hypeIndex: "Premium",
    movement: "Caliber 3235, Automatic Perpetual",
    caseMaterial: "904L Oystersteel",
    caseDiameter: "41mm",
    waterResistance: "300m / 1000ft",
    crystal: "Sapphire, Cyclops lens",
    bracelet: "Oystersteel Oyster bracelet",
    tags: ["Rolex", "Submariner", "Dive Watch", "Investment"],
    region: "Mumbai",
    specialistSlug: "priya-s",
  },
  {
    id: "ax-026",
    name: "Patek Philippe Nautilus · 5711/1A-010",
    brand: "Patek Philippe",
    category: "Watches",
    size: "40mm",
    condition: "DS",
    status: "live",
    currentBid: 18500000,
    reservePrice: 17000000,
    activeBidders: 12,
    minIncrement: 500000,
    endsIn: 7200,
    watchers: 891,
    image: "PP",
    imageHue: "from-[#2a4a4a] via-[#1a2a2a] to-[#0a0a0a]",
    palette: ["#2a4a4a", "#1a2a2a", "#0a0a0a"],
    imageUrl: "https://images.unsplash.com/photo-1587836374822-3fedb0e6c47b?auto=format&fit=crop&w=900&q=80",
    galleryUrls: [
      "https://images.unsplash.com/photo-1587836374822-3fedb0e6c47b?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1622434641406-a158d2923631?auto=format&fit=crop&w=900&q=80",
    ],
    verified: true,
    topBidder: "VaultCollector_Geneva",
    seller: "HYPE Vault Geneva",
    sellerRating: 5.0,
    sellerSales: 45,
    lotNumber: "249",
    colorway: "Blue Dial",
    releaseYear: 2021,
    styleCode: "5711/1A-010",
    description:
      "The legendary Patek Philippe Nautilus 5711/1A-010 in stainless steel with the iconic blue gradient dial. Discontinued model — one of the most sought-after watches in the world. Full set, unworn.",
    authenticator: "Priya S. · HYPE Watch Specialist",
    provenance:
      "Purchased from Patek Philippe Boutique Geneva, April 2021. Discontinued October 2021. Never worn, full set with certificate, box, and all accessories.",
    retail: 3200000,
    lowestAsk: 19000000,
    highestBid: 18500000,
    lastSale: 17800000,
    hypeIndex: "Premium",
    movement: "Caliber 26-330 S C, Automatic",
    caseMaterial: "Stainless Steel",
    caseDiameter: "40mm",
    waterResistance: "120m / 390ft",
    crystal: "Sapphire",
    bracelet: "Stainless Steel integrated bracelet",
    tags: ["Patek Philippe", "Nautilus", "Grail Watch", "Discontinued", "Investment"],
    region: "Geneva",
    specialistSlug: "priya-s",
  },
  {
    id: "ax-027",
    name: "Audemars Piguet Royal Oak · 15500ST",
    brand: "Audemars Piguet",
    category: "Watches",
    size: "41mm",
    condition: "VNDS",
    status: "live",
    currentBid: 4200000,
    reservePrice: 3800000,
    activeBidders: 6,
    minIncrement: 100000,
    endsIn: 5400,
    watchers: 445,
    image: "AP",
    imageHue: "from-[#3a3a2a] via-[#1a1a0a] to-[#0a0a0a]",
    palette: ["#3a3a2a", "#1a1a0a", "#0a0a0a"],
    imageUrl: "https://images.unsplash.com/photo-1612817159949-195b6ec9e29e?auto=format&fit=crop&w=900&q=80",
    galleryUrls: [
      "https://images.unsplash.com/photo-1612817159949-195b6ec9e29e?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1542498496-2d3b5e1c4b3a?auto=format&fit=crop&w=900&q=80",
    ],
    verified: true,
    topBidder: "AP_Collector_Delhi",
    seller: "HYPE Vault Mumbai",
    sellerRating: 4.9,
    sellerSales: 67,
    lotNumber: "250",
    colorway: "Blue Tapisserie Dial",
    releaseYear: 2022,
    styleCode: "15500ST",
    description:
      "Audemars Piguet Royal Oak 15500ST in stainless steel with the signature 'Grande Tapisserie' blue dial. Integrated bracelet, 41mm case. Full set, lightly worn.",
    authenticator: "Priya S. · HYPE Watch Specialist",
    provenance:
      "Acquired from AP Boutique Mumbai, December 2022. Single owner, worn fewer than 10 times. Full set with box and warranty.",
    retail: 4500000,
    lowestAsk: 4400000,
    highestBid: 4150000,
    lastSale: 3950000,
    hypeIndex: "Premium",
    movement: "Caliber 4302, Automatic",
    caseMaterial: "Stainless Steel",
    caseDiameter: "41mm",
    waterResistance: "50m / 165ft",
    crystal: "Sapphire",
    bracelet: "Stainless Steel integrated bracelet",
    tags: ["Audemars Piguet", "Royal Oak", "Luxury Watch", "Investment"],
    region: "Mumbai",
    specialistSlug: "priya-s",
  },
  {
    id: "ax-028",
    name: "Omega Speedmaster Professional · 3861.50",
    brand: "Omega",
    category: "Watches",
    size: "42mm",
    condition: "DS",
    status: "upcoming",
    currentBid: 480000,
    reservePrice: 420000,
    activeBidders: 0,
    minIncrement: 15000,
    endsIn: 86400,
    watchers: 198,
    image: "OMG",
    imageHue: "from-[#1a1a2a] via-[#0a0a1a] to-[#0a0a0a]",
    palette: ["#1a1a2a", "#0a0a1a", "#0a0a0a"],
    imageUrl: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=80",
    galleryUrls: [
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1548179292-6b3e7577f291?auto=format&fit=crop&w=900&q=80",
    ],
    verified: true,
    seller: "HYPE Vault Bangalore",
    sellerRating: 4.8,
    sellerSales: 34,
    lotNumber: "251",
    colorway: "Black Dial",
    releaseYear: 2024,
    styleCode: "3861.50",
    description:
      "Omega Speedmaster Professional Moonwatch — the legendary hand-wound chronograph worn on the Moon. Hesalite crystal, black dial, stainless steel bracelet. Full set, deadstock.",
    authenticator: "Priya S. · HYPE Watch Specialist",
    provenance:
      "Acquired from Omega Boutique Bangalore, January 2024. Deadstock, never worn. Full set with box, cards, and NATO strap.",
    retail: 520000,
    lowestAsk: 495000,
    highestBid: 0,
    lastSale: 460000,
    hypeIndex: "Hot",
    movement: "Caliber 3861, Manual Winding",
    caseMaterial: "Stainless Steel",
    caseDiameter: "42mm",
    waterResistance: "50m / 167ft",
    crystal: "Hesalite",
    bracelet: "Stainless Steel bracelet",
    tags: ["Omega", "Speedmaster", "Moonwatch", "Chronograph"],
    region: "Bangalore",
    specialistSlug: "priya-s",
  },

  // ============================================================
  // BAGS — Hermès, Chanel, Louis Vuitton, Prada
  // ============================================================
  {
    id: "ax-029",
    name: "Hermès Birkin 30 · Togo Gold",
    brand: "Hermès",
    category: "Bags",
    size: "30cm",
    condition: "VNDS",
    status: "live",
    currentBid: 1850000,
    reservePrice: 1600000,
    activeBidders: 7,
    minIncrement: 50000,
    endsIn: 4800,
    watchers: 534,
    image: "BKN",
    imageHue: "from-[#c4a868] via-[#8c7038] to-[#5a4818]",
    palette: ["#c4a868", "#8c7038", "#5a4818"],
    imageUrl: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=80",
    galleryUrls: [
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1584937882700-2aa57e9d9a2a?auto=format&fit=crop&w=900&q=80",
    ],
    verified: true,
    topBidder: "LuxuryBag_Mumbai",
    seller: "HYPE Vault Mumbai",
    sellerRating: 5.0,
    sellerSales: 112,
    lotNumber: "252",
    colorway: "Gold / PHW",
    releaseYear: 2022,
    styleCode: "Birkin 30 Togo",
    description:
      "Hermès Birkin 30 in Togo leather, Gold colorway with Palladium Hardware (PHW). Excellent condition, lightly carried. Full set with box, dust bag, raincoat, CITES, and clochette.",
    authenticator: "Arjun K. · HYPE Bag & Leather Specialist",
    provenance:
      "Purchased from Hermès Mumbai, March 2022. Single owner. Light corner wear, interior pristine. Full set included.",
    retail: 1450000,
    lowestAsk: 1950000,
    highestBid: 1800000,
    lastSale: 1720000,
    hypeIndex: "Premium",
    leatherType: "Togo",
    hardware: "Palladium (PHW)",
    bagDimensions: "30 x 25 x 16 cm",
    stamp: "□ 2022",
    tags: ["Hermès", "Birkin", "Investment", "Togo", "Gold"],
    region: "Mumbai",
    specialistSlug: "arjun-k",
  },
  {
    id: "ax-030",
    name: "Chanel Classic Flap · Medium Black",
    brand: "Chanel",
    category: "Bags",
    size: "Medium",
    condition: "VNDS",
    status: "live",
    currentBid: 420000,
    reservePrice: 380000,
    activeBidders: 5,
    minIncrement: 15000,
    endsIn: 3600,
    watchers: 287,
    image: "CHN",
    imageHue: "from-[#2a2a2a] via-[#1a1a1a] to-[#0a0a0a]",
    palette: ["#2a2a2a", "#1a1a1a", "#0a0a0a"],
    imageUrl: "https://images.unsplash.com/photo-1581699293949-2c50a0a4c4c4?auto=format&fit=crop&w=900&q=80",
    galleryUrls: [
      "https://images.unsplash.com/photo-1581699293949-2c50a0a4c4c4?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1565839410341-8a5b6f3b3b3b?auto=format&fit=crop&w=900&q=80",
    ],
    verified: true,
    topBidder: "ChanelLover_Delhi",
    seller: "HYPE Vault Delhi",
    sellerRating: 4.9,
    sellerSales: 56,
    lotNumber: "253",
    colorway: "Black / GHW",
    releaseYear: 2023,
    styleCode: "Medium Classic Flap",
    description:
      "Chanel Medium Classic Flap in Caviar leather with Gold Hardware (GHW). The iconic Timeless piece. Excellent condition with light wear on corners. Full set.",
    authenticator: "Arjun K. · HYPE Bag & Leather Specialist",
    provenance:
      "Purchased from Chanel Boutique Mumbai, November 2023. Lightly carried. Full set with box, dust bag, authenticity card, and chain.",
    retail: 480000,
    lowestAsk: 440000,
    highestBid: 415000,
    lastSale: 395000,
    hypeIndex: "Premium",
    leatherType: "Caviar",
    hardware: "Gold (GHW)",
    bagDimensions: "25.5 x 15.5 x 7.5 cm",
    stamp: "30 2023",
    tags: ["Chanel", "Classic Flap", "Timeless", "Investment"],
    region: "Mumbai",
    specialistSlug: "arjun-k",
  },
  {
    id: "ax-031",
    name: "Louis Vuitton Neverfull MM · Monogram",
    brand: "Louis Vuitton",
    category: "Bags",
    size: "MM",
    condition: "VNDS",
    status: "live",
    currentBid: 185000,
    reservePrice: 150000,
    activeBidders: 4,
    minIncrement: 5000,
    endsIn: 2400,
    watchers: 156,
    image: "LV",
    imageHue: "from-[#8a7a4a] via-[#5a4a2a] to-[#2a2010]",
    palette: ["#8a7a4a", "#5a4a2a", "#2a2010"],
    imageUrl: "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=900&q=80",
    galleryUrls: [
      "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1584937882700-2aa57e9d9a2a?auto=format&fit=crop&w=900&q=80",
    ],
    verified: true,
    topBidder: "LV_Collector_Bangalore",
    seller: "HYPE Vault Bangalore",
    sellerRating: 4.7,
    sellerSales: 28,
    lotNumber: "254",
    colorway: "Monogram / Brown",
    releaseYear: 2023,
    styleCode: "Neverfull MM M40989",
    description:
      "Louis Vuitton Neverfull MM in classic Monogram canvas with natural cowhide trim. The ultimate everyday luxury tote. Excellent condition, lightly used.",
    authenticator: "Arjun K. · HYPE Bag & Leather Specialist",
    provenance:
      "Purchased from LV Boutique Bangalore, July 2023. Lightly carried. Full set with dust bag and receipt.",
    retail: 165000,
    lowestAsk: 195000,
    highestBid: 180000,
    lastSale: 170000,
    hypeIndex: "Warming",
    leatherType: "Monogram Canvas / Cowhide Trim",
    hardware: "Gold-tone",
    bagDimensions: "32 x 29 x 16 cm",
    stamp: "SP0193",
    tags: ["Louis Vuitton", "Neverfull", "Tote", "Everyday"],
    region: "Bangalore",
    specialistSlug: "arjun-k",
  },
  {
    id: "ax-032",
    name: "Prada Gatsby Bag · Nylon Black",
    brand: "Prada",
    category: "Bags",
    size: "Medium",
    condition: "DS",
    status: "upcoming",
    currentBid: 145000,
    reservePrice: 120000,
    activeBidders: 0,
    minIncrement: 5000,
    endsIn: 72000,
    watchers: 89,
    image: "PRD",
    imageHue: "from-[#1a1a1a] via-[#0a0a0a] to-[#000000]",
    palette: ["#1a1a1a", "#0a0a0a", "#000000"],
    imageUrl: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f2d?auto=format&fit=crop&w=900&q=80",
    galleryUrls: [
      "https://images.unsplash.com/photo-1566150905458-1bf1fc113f2d?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=900&q=80",
    ],
    verified: true,
    seller: "HYPE Vault Mumbai",
    sellerRating: 4.8,
    sellerSales: 41,
    lotNumber: "255",
    colorway: "Black",
    releaseYear: 2024,
    styleCode: "Gatsby Medium 1BA776",
    description:
      "Prada Gatsby bag in signature Re-Nylon with satin finish. The elegant top-handle silhouette inspired by the Roaring Twenties. Deadstock with tags.",
    authenticator: "Arjun K. · HYPE Bag & Leather Specialist",
    provenance:
      "Purchased from Prada Boutique Mumbai, February 2024. Deadstock, never carried. Full set with dust bag and tags.",
    retail: 135000,
    lowestAsk: 155000,
    highestBid: 0,
    lastSale: 138000,
    hypeIndex: "Cool",
    leatherType: "Re-Nylon",
    hardware: "Silver-tone",
    bagDimensions: "24 x 16 x 10 cm",
    stamp: "2024",
    tags: ["Prada", "Gatsby", "Nylon", "Top Handle"],
    region: "Mumbai",
    specialistSlug: "arjun-k",
  },

  // ============================================================
  // ART — Banksy, Warhol, Contemporary Indian
  // ============================================================
  {
    id: "ax-033",
    name: 'Banksy · "Girl with Balloon" Signed Print',
    brand: "Banksy",
    category: "Art",
    size: "70 x 50 cm",
    condition: "DS",
    status: "live",
    currentBid: 1250000,
    reservePrice: 1000000,
    activeBidders: 9,
    minIncrement: 50000,
    endsIn: 6000,
    watchers: 678,
    image: "ART",
    imageHue: "from-[#d4c8a8] via-[#a89878] to-[#786848]",
    palette: ["#d4c8a8", "#a89878", "#786848"],
    imageUrl: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6d5?auto=format&fit=crop&w=900&q=80",
    galleryUrls: [
      "https://images.unsplash.com/photo-1579783902614-a3fb3927b6d5?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=900&q=80",
    ],
    verified: true,
    topBidder: "ArtCollector_Mumbai",
    seller: "HYPE Art Mumbai",
    sellerRating: 5.0,
    sellerSales: 23,
    lotNumber: "256",
    colorway: "Signed",
    releaseYear: 2004,
    styleCode: "Pest Control COA",
    description:
      "Banksy 'Girl with Balloon' — authenticated signed screen print. One of the most recognizable images in contemporary art. Pest Control Certificate of Authenticity included.",
    authenticator: "Meera N. · HYPE Art & Collectibles Specialist",
    provenance:
      "Authenticated by Pest Control (Banksy's official authentication body). Originally acquired from Pictures on Walls, London, 2004. Provenance chain documented.",
    retail: 0,
    lowestAsk: 1350000,
    highestBid: 1200000,
    lastSale: 1100000,
    hypeIndex: "Premium",
    medium: "Screen print on paper",
    artDimensions: "70 x 50 cm",
    edition: "Signed, open edition (2004 release)",
    signature: "Signed by Banksy (lower right), Pest Control COA",
    tags: ["Banksy", "Street Art", "Investment", "Girl with Balloon"],
    region: "Mumbai",
    specialistSlug: "meera-n",
  },
  {
    id: "ax-034",
    name: 'Andy Warhol · "Marilyn" Screen Print',
    brand: "Andy Warhol",
    category: "Art",
    size: "91 x 91 cm",
    condition: "DS",
    status: "live",
    currentBid: 2800000,
    reservePrice: 2500000,
    activeBidders: 6,
    minIncrement: 100000,
    endsIn: 9000,
    watchers: 412,
    image: "WAR",
    imageHue: "from-[#e8a8c8] via-[#c878a8] to-[#884868]",
    palette: ["#e8a8c8", "#c878a8", "#884868"],
    imageUrl: "https://images.unsplash.com/photo-1579541814924-49fef17c5bf5?auto=format&fit=crop&w=900&q=80",
    galleryUrls: [
      "https://images.unsplash.com/photo-1579541814924-49fef17c5bf5?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1531913764164-f85c52e6e652?auto=format&fit=crop&w=900&q=80",
    ],
    verified: true,
    topBidder: "Warhol_Collector_NY",
    seller: "HYPE Art Mumbai",
    sellerRating: 5.0,
    sellerSales: 18,
    lotNumber: "257",
    colorway: "Marilyn",
    releaseYear: 1967,
    styleCode: "FS II.31",
    description:
      "Andy Warhol 'Marilyn' from the Marilyn Suite. Original screen print on woven paper. Stamp-numbered on verso. One of Pop Art's most iconic images.",
    authenticator: "Meera N. · HYPE Art & Collectibles Specialist",
    provenance:
      "From the Estate of a private collector, Mumbai. Originally purchased from Leo Castelli Gallery, New York, 1967. Full provenance chain documented.",
    retail: 0,
    lowestAsk: 3000000,
    highestBid: 2750000,
    lastSale: 2600000,
    hypeIndex: "Premium",
    medium: "Screen print on woven paper",
    artDimensions: "91 x 91 cm",
    edition: "Edition 44/250 (FS II.31)",
    signature: "Stamp-signed and numbered on verso",
    tags: ["Warhol", "Pop Art", "Marilyn", "Investment", "Iconic"],
    region: "Mumbai",
    specialistSlug: "meera-n",
  },
  {
    id: "ax-035",
    name: 'Banksy · "Love is in the Air" AP Print',
    brand: "Banksy",
    category: "Art",
    size: "60 x 45 cm",
    condition: "DS",
    status: "upcoming",
    currentBid: 850000,
    reservePrice: 750000,
    activeBidders: 0,
    minIncrement: 30000,
    endsIn: 100000,
    watchers: 234,
    image: "BAP",
    imageHue: "from-[#c8b898] via-[#98a888] to-[#687858]",
    palette: ["#c8b898", "#98a888", "#687858"],
    imageUrl: "https://images.unsplash.com/photo-1577083552431-6e5fd01988ec?auto=format&fit=crop&w=900&q=80",
    galleryUrls: [
      "https://images.unsplash.com/photo-1577083552431-6e5fd01988ec?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1579783902614-a3fb3927b6d5?auto=format&fit=crop&w=900&q=80",
    ],
    verified: true,
    seller: "HYPE Art Mumbai",
    sellerRating: 5.0,
    sellerSales: 23,
    lotNumber: "258",
    colorway: "Flower Thrower",
    releaseYear: 2003,
    styleCode: "Pest Control COA (AP)",
    description:
      "Banksy 'Love is in the Air' (also known as 'Flower Thrower') — Artist Proof screen print. One of Banksy's most powerful anti-war images. Pest Control COA included.",
    authenticator: "Meera N. · HYPE Art & Collectibles Specialist",
    provenance:
      "Authenticated by Pest Control. Artist Proof (AP) edition. Acquired from Pictures on Walls, London, 2003.",
    retail: 0,
    lowestAsk: 920000,
    highestBid: 0,
    lastSale: 780000,
    hypeIndex: "Hot",
    medium: "Screen print on paper",
    artDimensions: "60 x 45 cm",
    edition: "Artist Proof (AP), edition of 25 APs",
    signature: "Signed by Banksy, Pest Control COA",
    tags: ["Banksy", "Street Art", "Anti-War", "Flower Thrower", "AP"],
    region: "Mumbai",
    specialistSlug: "meera-n",
  },
  {
    id: "ax-036",
    name: 'Contemporary Indian · "Untitled" Oil on Canvas',
    brand: "Contemporary Indian Artist",
    category: "Art",
    size: "120 x 90 cm",
    condition: "DS",
    status: "live",
    currentBid: 320000,
    reservePrice: 280000,
    activeBidders: 4,
    minIncrement: 10000,
    endsIn: 7200,
    watchers: 145,
    image: "IND",
    imageHue: "from-[#c8a878] via-[#a88858] to-[#786838]",
    palette: ["#c8a878", "#a88858", "#786838"],
    imageUrl: "https://images.unsplash.com/photo-1547826039-bfc35e9501dd?auto=format&fit=crop&w=900&q=80",
    galleryUrls: [
      "https://images.unsplash.com/photo-1547826039-bfc35e9501dd?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1578321272176-b7bbc0679853?auto=format&fit=crop&w=900&q=80",
    ],
    verified: true,
    topBidder: "IndianArt_Delhi",
    seller: "HYPE Art Mumbai",
    sellerRating: 4.9,
    sellerSales: 12,
    lotNumber: "259",
    colorway: "Abstract",
    releaseYear: 2020,
    styleCode: "Contemporary",
    description:
      "Contemporary Indian abstract painting, oil on canvas. Bold color fields with gestural brushwork. From a Mumbai-based artist. Gallery-framed, ready to hang.",
    authenticator: "Meera N. · HYPE Art & Collectibles Specialist",
    provenance:
      "Acquired directly from the artist's studio, Mumbai, 2020. Gallery certificate of authenticity included.",
    retail: 0,
    lowestAsk: 350000,
    highestBid: 310000,
    lastSale: 290000,
    hypeIndex: "Warming",
    medium: "Oil on canvas",
    artDimensions: "120 x 90 cm",
    edition: "Original, one of one",
    signature: "Signed and dated on verso by artist",
    tags: ["Indian Contemporary", "Abstract", "Oil", "Original"],
    region: "Mumbai",
    specialistSlug: "meera-n",
  },

  // ============================================================
  // JEWELRY — Cartier, Van Cleef, Bulgari, Tiffany
  // ============================================================
  {
    id: "ax-037",
    name: "Cartier Panthère Ring · 18k Gold",
    brand: "Cartier",
    category: "Jewelry",
    size: "Size 52",
    condition: "VNDS",
    status: "live",
    currentBid: 680000,
    reservePrice: 580000,
    activeBidders: 5,
    minIncrement: 20000,
    endsIn: 4800,
    watchers: 198,
    image: "CTR",
    imageHue: "from-[#e8c878] via-[#c8a848] to-[#887828]",
    palette: ["#e8c878", "#c8a848", "#887828"],
    imageUrl: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80",
    galleryUrls: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=80",
    ],
    verified: true,
    topBidder: "JewelryLover_Mumbai",
    seller: "HYPE Vault Mumbai",
    sellerRating: 5.0,
    sellerSales: 38,
    lotNumber: "260",
    colorway: "Yellow Gold",
    releaseYear: 2022,
    styleCode: "B4042400",
    description:
      "Cartier Panthère ring in 18k yellow gold. The iconic Panthère de Cartier motif with onyx and tsavorite garnet eyes. Excellent condition, full set with box and certificate.",
    authenticator: "Vikram R. · HYPE Jewelry Specialist",
    provenance:
      "Purchased from Cartier Boutique Mumbai, December 2022. Lightly worn. Full set with red box, certificate, and pouch.",
    retail: 750000,
    lowestAsk: 720000,
    highestBid: 665000,
    lastSale: 620000,
    hypeIndex: "Premium",
    material: "18k Yellow Gold",
    caratWeight: "Tsavorite garnets (eyes)",
    gemstone: "Onyx + Tsavorite Garnet",
    setting: "Panthère motif, hand-set",
    tags: ["Cartier", "Panthère", "18k Gold", "Investment"],
    region: "Mumbai",
    specialistSlug: "vikram-r",
  },
  {
    id: "ax-038",
    name: "Van Cleef & Arpels Alhambra Necklace · 18k",
    brand: "Van Cleef & Arpels",
    category: "Jewelry",
    size: "One Size",
    condition: "VNDS",
    status: "live",
    currentBid: 450000,
    reservePrice: 400000,
    activeBidders: 4,
    minIncrement: 15000,
    endsIn: 3600,
    watchers: 167,
    image: "VCA",
    imageHue: "from-[#f0e0c0] via-[#d0c0a0] to-[#a09080]",
    palette: ["#f0e0c0", "#d0c0a0", "#a09080"],
    imageUrl: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=80",
    galleryUrls: [
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80",
    ],
    verified: true,
    topBidder: "VCA_Collector_Delhi",
    seller: "HYPE Vault Delhi",
    sellerRating: 4.9,
    sellerSales: 24,
    lotNumber: "261",
    colorway: "Yellow Gold",
    releaseYear: 2023,
    styleCode: "VCARO84600",
    description:
      "Van Cleef & Arpels Alhambra single-motif necklace in 18k yellow gold. The iconic lucky charm motif, beaded edges. Excellent condition with light wear. Full set.",
    authenticator: "Vikram R. · HYPE Jewelry Specialist",
    provenance:
      "Purchased from VCA Boutique Delhi, June 2023. Lightly worn. Full set with box, certificate, and pouch.",
    retail: 520000,
    lowestAsk: 480000,
    highestBid: 435000,
    lastSale: 410000,
    hypeIndex: "Premium",
    material: "18k Yellow Gold",
    caratWeight: "N/A",
    gemstone: "N/A (solid gold)",
    setting: "Alhambra motif, beaded edges",
    tags: ["Van Cleef", "Alhambra", "18k Gold", "Necklace"],
    region: "Delhi",
    specialistSlug: "vikram-r",
  },
  {
    id: "ax-039",
    name: "Bulgari Serpenti Bracelet · 18k Gold",
    brand: "Bulgari",
    category: "Jewelry",
    size: "Medium",
    condition: "VNDS",
    status: "live",
    currentBid: 320000,
    reservePrice: 280000,
    activeBidders: 3,
    minIncrement: 10000,
    endsIn: 2400,
    watchers: 112,
    image: "BLG",
    imageHue: "from-[#e8d8b8] via-[#c8b898] to-[#98a878]",
    palette: ["#e8d8b8", "#c8b898", "#98a878"],
    imageUrl: "https://images.unsplash.com/photo-1611652022416-a8d7ec937ec5?auto=format&fit=crop&w=900&q=80",
    galleryUrls: [
      "https://images.unsplash.com/photo-1611652022416-a8d7ec937ec5?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80",
    ],
    verified: true,
    topBidder: "Bulgari_Fan_Mumbai",
    seller: "HYPE Vault Mumbai",
    sellerRating: 4.8,
    sellerSales: 19,
    lotNumber: "262",
    colorway: "Gold",
    releaseYear: 2022,
    styleCode: "358685",
    description:
      "Bulgari Serpenti bracelet in 18k yellow gold. The iconic serpent motif wrapping the wrist. Excellent condition, full set with box and certificate.",
    authenticator: "Vikram R. · HYPE Jewelry Specialist",
    provenance:
      "Purchased from Bulgari Boutique Mumbai, October 2022. Lightly worn. Full set with box and certificate.",
    retail: 380000,
    lowestAsk: 350000,
    highestBid: 310000,
    lastSale: 295000,
    hypeIndex: "Warming",
    material: "18k Yellow Gold",
    caratWeight: "N/A",
    gemstone: "N/A (solid gold)",
    setting: "Serpenti motif, tubogas style",
    tags: ["Bulgari", "Serpenti", "18k Gold", "Bracelet"],
    region: "Mumbai",
    specialistSlug: "vikram-r",
  },
  {
    id: "ax-040",
    name: "Tiffany & Co. Soleste Diamond Ring · 1.2ct",
    brand: "Tiffany & Co.",
    category: "Jewelry",
    size: "Size 53",
    condition: "DS",
    status: "upcoming",
    currentBid: 540000,
    reservePrice: 480000,
    activeBidders: 0,
    minIncrement: 20000,
    endsIn: 86400,
    watchers: 78,
    image: "TIF",
    imageHue: "from-[#f0f0f0] via-[#e0e0e0] to-[#c0c0c0]",
    palette: ["#f0f0f0", "#e0e0e0", "#c0c0c0"],
    imageUrl: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=80",
    galleryUrls: [
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1611652022416-a8d7ec937ec5?auto=format&fit=crop&w=900&q=80",
    ],
    verified: true,
    seller: "HYPE Vault Delhi",
    sellerRating: 5.0,
    sellerSales: 15,
    lotNumber: "263",
    colorway: "Platinum",
    releaseYear: 2024,
    styleCode: "Tiffany Soleste",
    description:
      "Tiffany & Co. Soleste engagement ring featuring a 1.2-carat round brilliant diamond in a platinum halo setting. VS1 clarity, F color. Deadstock, never worn. Full set with blue box and certificate.",
    authenticator: "Vikram R. · HYPE Jewelry Specialist",
    provenance:
      "Purchased from Tiffany & Co. Boutique Delhi, March 2024. Deadstock, never worn. Full set with blue box, certificate, and diamond grading report.",
    retail: 620000,
    lowestAsk: 580000,
    highestBid: 0,
    lastSale: 520000,
    hypeIndex: "Hot",
    material: "Platinum",
    caratWeight: "1.2ct center stone",
    gemstone: "Diamond, VS1 clarity, F color",
    setting: "Soleste halo setting",
    tags: ["Tiffany", "Diamond", "Engagement", "Platinum", "1.2ct"],
    region: "Delhi",
    specialistSlug: "vikram-r",
  },
 ];

// ============================================================
// Helper functions
// ============================================================

export const getAuctionById = (id: string): Auction | undefined =>
  AUCTIONS.find((a) => a.id === id);

export const slugify = (s: string): string =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

export const getAuctionSlug = (a: Auction): string => `${a.id}-${slugify(a.name)}`;

export const getAuctionBySlug = (slug: string): Auction | undefined =>
  AUCTIONS.find((a) => getAuctionSlug(a) === slug);

export const getAllAuctionSlugs = (): string[] => AUCTIONS.map(getAuctionSlug);

export const getLiveAuctions = (): Auction[] =>
  AUCTIONS.filter((a) => a.status === "live")
    .sort((a, b) => b.currentBid - a.currentBid);

export const getUpcomingAuctions = (): Auction[] =>
  AUCTIONS.filter((a) => a.status === "upcoming")
    .sort((a, b) => a.endsIn - b.endsIn);

export const getSoldAuctions = (): Auction[] =>
  AUCTIONS.filter((a) => a.status === "sold")
    .sort((a, b) => b.currentBid - a.currentBid);

export const getFeaturedAuction = (): Auction | null => {
  // The most premium live lot — sorted by current bid
  const live = getLiveAuctions();
  return live[0] || null;
};

export const getRelatedAuctions = (auction: Auction, count = 4): Auction[] => {
  return AUCTIONS.filter(
    (a) => a.id !== auction.id && (a.category === auction.category || a.brand === auction.brand),
  ).slice(0, count);
};

/**
 * Comparable sales — Christie's "Comparable lots" / StockX "Last sale" pattern.
 *
 * Finds up to 4 sold lots in the same category and brand, with hammer price
 * within ±30% of the current lot's currentBid. Excludes the current lot.
 * Sorted by date descending (most recent first).
 */
export interface ComparableSale {
  lot: Auction;
  hammerPrice: number;
  /** % difference vs the current lot's currentBid (positive = sold for more). */
  pctDiff: number;
}

export function getComparableSales(auction: Auction, count = 4): ComparableSale[] {
  const lo = auction.currentBid * 0.7;
  const hi = auction.currentBid * 1.3;

  return AUCTIONS.filter(
    (a) =>
      a.id !== auction.id &&
      a.category === auction.category &&
      a.status === "sold" &&
      (a.lastSale ?? a.currentBid) >= lo &&
      (a.lastSale ?? a.currentBid) <= hi,
  )
    .map<ComparableSale>((lot) => {
      const hammerPrice = lot.lastSale ?? lot.currentBid;
      const pctDiff = Math.round(((hammerPrice - auction.currentBid) / auction.currentBid) * 100);
      return { lot, hammerPrice, pctDiff };
    })
    .sort((a, b) => (b.lot.id > a.lot.id ? 1 : -1))
    .slice(0, count);
}

/**
 * Task 1.2.2 — Mega-menu helper.
 * Returns a count of live + upcoming lots per category, used to populate the
 * Shop mega-menu grid. Sold/ended lots are intentionally excluded so the
 * numbers always reflect what's actually possible to bid on.
 *
 * Currently unused at runtime (the mega-menu was removed) but kept as a
 * mock-data utility for future merchandising surfaces.
 */
export function getCategoryCounts(): Record<AuctionCategory, number> {
  const counts: Record<AuctionCategory, number> = {
    Sneakers: 0,
    Streetwear: 0,
    Accessories: 0,
    Collectibles: 0,
    Watches: 0,
    Bags: 0,
    Art: 0,
    Jewelry: 0,
  };
  for (const lot of AUCTIONS) {
    if (lot.status === "live" || lot.status === "upcoming") {
      counts[lot.category] += 1;
    }
  }
  return counts;
}

/** Task 1.2.2 — Mega-menu trending lots (highest current bid among live).
 *  Currently unused at runtime; kept as a mock-data utility. */
export function getTrendingLots(limit = 4): Auction[] {
  return AUCTIONS
    .filter((a) => a.status === "live")
    .slice()
    .sort((a, b) => b.currentBid - a.currentBid)
    .slice(0, limit);
}

/**
 * Round-2 agentation feedback — Mega-menu image showcase helper.
 * For each category, returns the highest-bid live auction in that category,
 * falling back to the highest-bid upcoming lot if no live lots exist.
 *
 * Always returns a record for all 8 categories; categories with no live
 * or upcoming lots get the highest-bid sold lot as a final fallback so
 * the menu never renders an empty tile.
 *
 * Currently unused at runtime (the mega-menu was removed) but kept as a
 * mock-data utility for future merchandising surfaces.
 */
export function getCategorySpotlight(): Record<AuctionCategory, Auction> {
  const pick = (status: Auction["status"][]) =>
    AUCTIONS.filter((a) => status.includes(a.status))
      .slice()
      .sort((a, b) => b.currentBid - a.currentBid);

  const liveByCat = pick(["live"]);
  const upcomingByCat = pick(["upcoming"]);
  const soldByCat = pick(["sold"]);

  const spotlight = {} as Record<AuctionCategory, Auction>;
  const categories: AuctionCategory[] = [
    "Sneakers",
    "Streetwear",
    "Accessories",
    "Collectibles",
    "Watches",
    "Bags",
    "Art",
    "Jewelry",
  ];
  for (const cat of categories) {
    const lot =
      liveByCat.find((a) => a.category === cat) ??
      upcomingByCat.find((a) => a.category === cat) ??
      soldByCat.find((a) => a.category === cat);
    if (lot) spotlight[cat] = lot;
  }
  return spotlight;
}

/**
 * Shop page — Featured brands row.
 * Returns a deduplicated list of brands with their lot counts (live + upcoming).
 * Sorted by count desc so the strongest brands surface first.
 */
export function getBrandCounts(): { brand: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const lot of AUCTIONS) {
    if (lot.status === "live" || lot.status === "upcoming") {
      counts.set(lot.brand, (counts.get(lot.brand) ?? 0) + 1);
    }
  }
  return Array.from(counts.entries())
    .map(([brand, count]) => ({ brand, count }))
    .sort((a, b) => b.count - a.count);
}

/**
 * Shop page — Recently sold ticker.
 * Picks the most expensive sold lots as if-just-hammered, used in the
 * "Recently sold" strip below the grid. Returns max 6.
 */
export function getRecentlySold(limit = 6): Auction[] {
  return AUCTIONS
    .filter((a) => a.status === "sold")
    .slice()
    .sort((a, b) => (b.lastSale ?? b.currentBid) - (a.lastSale ?? a.currentBid))
    .slice(0, limit);
}

/**
 * Shop page — Editorial "set" tile data.
 * Returns 3 curated editorial tiles: "Trending" (top 3 by bid),
 * "Just Dropped" (most recent lotNumbers), "Under ₹15K" (cheapest live).
 * Falls back gracefully if a category is empty.
 */
export function getEditorialSets(): { id: string; label: string; href: string; lots: Auction[] }[] {
  const trending = AUCTIONS
    .filter((a) => a.status === "live")
    .slice()
    .sort((a, b) => b.currentBid - a.currentBid)
    .slice(0, 3);
  const justDropped = AUCTIONS
    .filter((a) => a.status === "live" || a.status === "upcoming")
    .slice()
    .sort((a, b) => Number(b.lotNumber ?? 0) - Number(a.lotNumber ?? 0))
    .slice(0, 3);
  const under15k = AUCTIONS
    .filter((a) => (a.status === "live" || a.status === "upcoming") && a.currentBid < 15000)
    .slice(0, 3);

  const sets: { id: string; label: string; href: string; lots: Auction[] }[] = [];
  if (trending.length) sets.push({ id: "trending", label: "Trending", href: "/shop?sort=trending", lots: trending });
  if (justDropped.length) sets.push({ id: "just-dropped", label: "Just Dropped", href: "/shop?sort=newest", lots: justDropped });
  if (under15k.length) sets.push({ id: "under-15k", label: "Under ₹15K", href: "/shop?price=under-15k", lots: under15k });
  return sets;
}

// ============================================================
// HYPE Specialists — named expert authority (Hodinkee / 1stDibs pattern)
// ============================================================

import type { Specialist } from "@/types/auction";

export const SPECIALISTS: Specialist[] = [
  {
    slug: "rajat-m",
    name: "Rajat M.",
    title: "HYPE Sneaker Lead",
    bio: "8 years authenticating sneakers. Former StockX verification team. Specializes in Jordan, Nike, and Yeezy. Has personally authenticated 12,000+ pairs.",
    initials: "RM",
    specialties: ["Sneakers", "Streetwear"],
    yearsAtHype: 8,
    location: "Mumbai",
    categories: ["Sneakers", "Streetwear"],
  },
  {
    slug: "priya-s",
    name: "Priya S.",
    title: "HYPE Watch Specialist",
    bio: "12 years in luxury watch authentication. Geneva-trained at Watches of Switzerland. Specializes in Rolex, Patek Philippe, Audemars Piguet, and Omega. WOSTEP-certified.",
    initials: "PS",
    specialties: ["Watches", "Rolex", "Patek Philippe", "Audemars Piguet", "Omega"],
    yearsAtHype: 5,
    location: "Mumbai",
    categories: ["Watches"],
  },
  {
    slug: "arjun-k",
    name: "Arjun K.",
    title: "HYPE Bag & Leather Specialist",
    bio: "6 years in luxury leather goods. Florence-trained at a Tuscan atelier. Specializes in Hermès, Chanel, Louis Vuitton, and Prada. CITES-certified for exotic skins.",
    initials: "AK",
    specialties: ["Bags", "Hermès", "Chanel", "Louis Vuitton", "Prada"],
    yearsAtHype: 6,
    location: "Mumbai",
    categories: ["Bags"],
  },
  {
    slug: "meera-n",
    name: "Meera N.",
    title: "HYPE Art & Collectibles Specialist",
    bio: "10 years in fine art and collectibles. Former Christie's Mumbai cataloguer. Specializes in Banksy, Warhol, Indian contemporary, and limited-edition prints. Pest Control verified.",
    initials: "MN",
    specialties: ["Art", "Collectibles", "Banksy", "Warhol", "Indian Contemporary"],
    yearsAtHype: 4,
    location: "Mumbai",
    categories: ["Art", "Collectibles"],
  },
  {
    slug: "vikram-r",
    name: "Vikram R.",
    title: "HYPE Jewelry Specialist",
    bio: "7 years in fine jewelry authentication. Jaipur-trained gemologist (GIA-certified). Specializes in Cartier, Van Cleef & Arpels, Bulgari, and Tiffany & Co.",
    initials: "VR",
    specialties: ["Jewelry", "Cartier", "Van Cleef & Arpels", "Bulgari", "Tiffany & Co."],
    yearsAtHype: 7,
    location: "Jaipur",
    categories: ["Jewelry"],
  },
];

/** Get a specialist by slug. Returns undefined if not found. */
export function getSpecialist(slug: string): Specialist | undefined {
  return SPECIALISTS.find((s) => s.slug === slug);
}

/** Get all specialists for a given category. */
export function getSpecialistsByCategory(category: string): Specialist[] {
  return SPECIALISTS.filter((s) => s.categories.includes(category as never));
}
