export type AuctionStatus = "live" | "upcoming" | "sold" | "ended";

export type AuctionCategory =
  | "Sneakers"
  | "Streetwear"
  | "Accessories"
  | "Collectibles"
  | "Watches"
  | "Bags"
  | "Art"
  | "Jewelry";

export interface BidEntry {
  bidder: string;
  amount: number;
  time: string;
}

export interface Auction {
  // Core
  id: string;
  name: string;
  brand: string;
  category: AuctionCategory;
  size: string;
  condition: "DS" | "VNDS" | "Used";
  status: AuctionStatus;
  currentBid: number;
  minIncrement: number;
  endsIn: number;
  watchers: number;
  image: string;
  imageHue: string;
  verified: boolean;
  topBidder?: string;
  seller: string;

  // Showcase
  description?: string;
  lotNumber?: string;
  colorway?: string;
  releaseYear?: number;
  styleCode?: string;
  authenticator?: string;
  provenance?: string;
  retail?: number;
  lowestAsk?: number;
  highestBid?: number;
  lastSale?: number;
  hypeIndex?: "Cool" | "Warming" | "Hot" | "Premium";
  bidHistory?: BidEntry[];
  palette?: string[];
  tags?: string[];
  region?: string;
  conditionNotes?: string;
  imageUrl?: string;
  galleryUrls?: string[];
  /** Minimum sale price the seller will accept. Lots below this don't fire. */
  reservePrice?: number;
  /** Seller rating 0-5. Drives seller rating widget on PDP. */
  sellerRating?: number;
  /** Number of sales the seller has closed on HYPE. */
  sellerSales?: number;
  /** Active bidders right now — drives urgency patterns. */
  activeBidders?: number;

  // ─── Category-specific specs ───
  // Watches
  /** Watch movement / caliber (e.g., "Caliber 3135, Automatic"). */
  movement?: string;
  /** Watch case material (e.g., "904L Oystersteel"). */
  caseMaterial?: string;
  /** Watch case diameter (e.g., "40mm"). */
  caseDiameter?: string;
  /** Watch water resistance (e.g., "300m / 1000ft"). */
  waterResistance?: string;
  /** Watch crystal type (e.g., "Sapphire"). */
  crystal?: string;
  /** Watch bracelet material (e.g., "Oystersteel"). */
  bracelet?: string;

  // Bags
  /** Bag leather type (e.g., "Togo"). */
  leatherType?: string;
  /** Bag hardware finish (e.g., "Palladium"). */
  hardware?: string;
  /** Bag dimensions (e.g., "30 x 22 x 16 cm"). */
  bagDimensions?: string;
  /** Bag stamp / year code (e.g., "□ 2020"). */
  stamp?: string;

  // Art
  /** Art medium (e.g., "Screen print on paper"). */
  medium?: string;
  /** Art dimensions (e.g., "70 x 50 cm"). */
  artDimensions?: string;
  /** Art edition info (e.g., "Edition 25/50"). */
  edition?: string;
  /** Art signature (e.g., "Signed and numbered on verso"). */
  signature?: string;

  // Jewelry
  /** Jewelry metal / material (e.g., "18k Yellow Gold"). */
  material?: string;
  /** Jewelry carat weight (e.g., "1.2ct"). */
  caratWeight?: string;
  /** Jewelry gemstone (e.g., "Diamond, VS1 clarity"). */
  gemstone?: string;
  /** Jewelry setting type (e.g., "Pavé"). */
  setting?: string;

  // Specialist who authenticated this lot
  /** Slug of the HYPE specialist who authenticated this lot. */
  specialistSlug?: string;
}

export interface Specialist {
  slug: string;
  name: string;
  title: string;
  bio: string;
  initials: string;
  specialties: string[];
  yearsAtHype: number;
  location: string;
  categories: AuctionCategory[];
}
