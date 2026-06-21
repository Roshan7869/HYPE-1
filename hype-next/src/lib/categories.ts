import type { ComponentType } from "react";
import {
  Footprints,
  Shirt,
  Gem,
  Watch,
  ShoppingBag,
  Glasses,
  Flame,
  Palette,
  Sparkles,
} from "lucide-react";
import { AUCTIONS } from "@/lib/mock-data";

/**
 * Shared category catalog for the marketplace surface.
 *
 * Each category maps a display label → an `AuctionCategory` key (the value
 * used by `AUCTIONS[i].category`) via `CATEGORY_TO_KEY`. `liveCount` returns
 * how many auctions in that category are live right now.
 */

export interface Category {
  label: string;
  href: string;
  icon: ComponentType<{ className?: string; strokeWidth?: string | number }>;
  gradient: string;
  count?: number;
}

export const CATEGORY_TO_KEY: Record<string, string> = {
  Sneakers: "Sneakers",
  Apparel: "Streetwear",
  Collectibles: "Collectibles",
  Watches: "Watches",
  Bags: "Bags",
  Art: "Art",
  Jewelry: "Jewelry",
  Accessories: "Accessories",
  "Limited Drops": "Sneakers",
};

export const CATEGORIES: Category[] = [
  { label: "Sneakers", href: "/shop?cat=sneakers", icon: Footprints, gradient: "linear-gradient(150deg,#3a2546,#160a1e)", count: 1842 },
  { label: "Watches", href: "/shop?cat=watches", icon: Watch, gradient: "linear-gradient(150deg,#1a3a3a,#0a1a1a)" },
  { label: "Bags", href: "/shop?cat=bags", icon: ShoppingBag, gradient: "linear-gradient(150deg,#3a3a1a,#1a1a0a)" },
  { label: "Art", href: "/shop?cat=art", icon: Palette, gradient: "linear-gradient(150deg,#2a1a3a,#100a1e)" },
  { label: "Jewelry", href: "/shop?cat=jewelry", icon: Sparkles, gradient: "linear-gradient(150deg,#3a2a1a,#1a120a)" },
  { label: "Apparel", href: "/shop?cat=apparel", icon: Shirt, gradient: "linear-gradient(150deg,#2a2a2e,#0f0f12)" },
  { label: "Collectibles", href: "/shop?cat=collectibles", icon: Gem, gradient: "linear-gradient(150deg,#5a3a1a,#2a1810)" },
  { label: "Accessories", href: "/shop?cat=accessories", icon: Glasses, gradient: "linear-gradient(150deg,#1a2540,#0a1020)" },
  { label: "Limited Drops", href: "/shop?cat=limited", icon: Flame, gradient: "linear-gradient(150deg,#5a1a1a,#2a0a0a)" },
];

/** Live auction count for a category key (e.g. "Sneakers"). 0 if none live. */
export function liveCount(categoryKey: string): number {
  return AUCTIONS.filter((a) => a.category === categoryKey && a.status === "live").length;
}

/** Auctions in a category (any status), for the nav bar slideshow preview. */
export function auctionsForCategory(label: string) {
  const key = CATEGORY_TO_KEY[label] ?? "";
  return AUCTIONS.filter((a) => a.category === key);
}