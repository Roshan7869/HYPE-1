import {
  Watch as WatchIcon,
  ShoppingBag,
  Palette,
  Sparkles,
  Footprints,
} from "lucide-react";
import type { Auction } from "@/types/auction";

/**
 * CategorySpecs — Christie's "Lot Notes" / Hodinkee watch specs pattern.
 *
 * Renders a different spec grid based on the lot's category:
 * - Watches: Movement, Case Material, Case Diameter, Water Resistance, Crystal, Bracelet
 * - Bags: Leather Type, Hardware, Dimensions, Stamp
 * - Art: Medium, Dimensions, Edition, Signature
 * - Jewelry: Material, Carat Weight, Gemstone, Setting
 * - Sneakers: Style Code, Colorway, Release Year, Size, Condition
 *
 * Server component — pure display.
 */

interface SpecRow {
  label: string;
  value: string | number | undefined;
}

function buildSpecs(auction: Auction): SpecRow[] {
  switch (auction.category) {
    case "Watches":
      return [
        { label: "Movement", value: auction.movement },
        { label: "Case Material", value: auction.caseMaterial },
        { label: "Case Diameter", value: auction.caseDiameter },
        { label: "Water Resistance", value: auction.waterResistance },
        { label: "Crystal", value: auction.crystal },
        { label: "Bracelet", value: auction.bracelet },
      ];
    case "Bags":
      return [
        { label: "Leather Type", value: auction.leatherType },
        { label: "Hardware", value: auction.hardware },
        { label: "Dimensions", value: auction.bagDimensions },
        { label: "Stamp", value: auction.stamp },
        { label: "Year", value: auction.releaseYear },
        { label: "Condition", value: auction.condition },
      ];
    case "Art":
      return [
        { label: "Medium", value: auction.medium },
        { label: "Dimensions", value: auction.artDimensions },
        { label: "Edition", value: auction.edition },
        { label: "Signature", value: auction.signature },
        { label: "Year", value: auction.releaseYear },
        { label: "Condition", value: auction.condition },
      ];
    case "Jewelry":
      return [
        { label: "Material", value: auction.material },
        { label: "Carat Weight", value: auction.caratWeight },
        { label: "Gemstone", value: auction.gemstone },
        { label: "Setting", value: auction.setting },
        { label: "Size", value: auction.size },
        { label: "Condition", value: auction.condition },
      ];
    default:
      return [
        { label: "Style Code", value: auction.styleCode },
        { label: "Colorway", value: auction.colorway },
        { label: "Release Year", value: auction.releaseYear },
        { label: "Size", value: auction.size },
        { label: "Condition", value: auction.condition },
        { label: "Brand", value: auction.brand },
      ];
  }
}

const CATEGORY_ICON = {
  Watches: WatchIcon,
  Bags: ShoppingBag,
  Art: Palette,
  Jewelry: Sparkles,
  Sneakers: Footprints,
  Streetwear: Footprints,
  Accessories: Sparkles,
  Collectibles: Palette,
} as const;

export function CategorySpecs({ auction }: { auction: Auction }) {
  const specs = buildSpecs(auction).filter((s) => s.value !== undefined && s.value !== null);
  if (specs.length === 0) return null;

  const Icon = CATEGORY_ICON[auction.category] ?? Footprints;

  return (
    <section
      aria-label={`${auction.category} specifications`}
      className="mt-8 rounded-md border border-line/40 bg-cream-2 p-6 md:p-8"
    >
      <div className="mb-5 flex items-center gap-2">
        <Icon className="h-4 w-4 text-gold-dark" strokeWidth={1.6} />
        <span className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
          {auction.category} specifications
        </span>
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {specs.map(({ label, value }) => (
          <div
            key={label}
            className="rounded-md border border-line/40 bg-cream p-3"
          >
            <p className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
              {label}
            </p>
            <p className="mt-1 font-disp text-sm leading-tight tracking-tight text-ink">
              {value}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
