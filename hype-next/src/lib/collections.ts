import { AUCTIONS } from "@/lib/mock-data";
import type { Auction } from "@/types/auction";

/**
 * Curated collections — 1stDibs "Editor's Picks" + "The Icons" pattern.
 *
 * Each collection is a curated group of lots with a label, description, and
 * set of lot IDs. Rendered on the homepage as collection cards.
 */

export interface CuratedCollection {
  id: string;
  label: string;
  description: string;
  href: string;
  lotIds: string[];
}

export const CURATED_COLLECTIONS: CuratedCollection[] = [
  {
    id: "the-icons",
    label: "The Icons",
    description: "Timeless pieces that defined categories.",
    href: "/shop?collection=icons",
    lotIds: ["ax-001", "ax-025", "ax-029"],
  },
  {
    id: "grail-watches",
    label: "Grail Watches",
    description: "Investment-grade timepieces from the great houses.",
    href: "/shop?collection=grail-watches",
    lotIds: ["ax-026", "ax-027", "ax-025"],
  },
  {
    id: "under-50k",
    label: "Under ₹50,000",
    description: "Entry-tier for new collectors. Authenticated, not compromised.",
    href: "/shop?collection=under-50k",
    lotIds: ["ax-031", "ax-032"],
  },
  {
    id: "streetwear-drops",
    label: "Streetwear Drops",
    description: "Latest hype from Travis Scott, Supreme, Off-White.",
    href: "/shop?collection=streetwear",
    lotIds: ["ax-003", "ax-002"],
  },
  {
    id: "art-prints",
    label: "Art & Prints",
    description: "Banksy, Warhol, and contemporary Indian originals.",
    href: "/shop?collection=art",
    lotIds: ["ax-033", "ax-034", "ax-036"],
  },
  {
    id: "new-arrivals",
    label: "New Arrivals",
    description: "Just landed on the floor. Fresh lots, freshly authenticated.",
    href: "/shop?sort=newest",
    lotIds: AUCTIONS.slice()
      .sort((a, b) => Number(b.lotNumber ?? 0) - Number(a.lotNumber ?? 0))
      .slice(0, 8)
      .map((a) => a.id),
  },
];

/** Get lots for a collection by ID. */
export function getCollectionLots(collectionId: string): Auction[] {
  const collection = CURATED_COLLECTIONS.find((c) => c.id === collectionId);
  if (!collection) return [];
  return collection.lotIds
    .map((id) => AUCTIONS.find((a) => a.id === id))
    .filter((a): a is Auction => a !== null);
}
