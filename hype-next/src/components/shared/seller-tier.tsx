import { CheckCircle2, Award, Crown } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Seller tier badge — derives the seller's trust tier from sales volume and
 * rating. 1stDibs "Recognized Dealers" / "Vetted Sellers" pattern.
 *
 * Server component — pure display, no hooks.
 */

type Tier = "verified" | "recognized" | "vault";

interface SellerTierProps {
  seller?: string;
  sales?: number;
  rating?: number;
  className?: string;
}

function deriveTier(sales?: number, rating?: number): Tier {
  if (sales && sales >= 500 && rating && rating >= 4.8) return "vault";
  if (sales && sales >= 100 && rating && rating >= 4.8) return "recognized";
  return "verified";
}

const TIER_CONFIG: Record<
  Tier,
  {
    label: string;
    icon: typeof CheckCircle2;
    className: string;
  }
> = {
  verified: {
    label: "HYPE Verified Seller",
    icon: CheckCircle2,
    className: "border-gold/30 bg-gold/10 text-gold-dark",
  },
  recognized: {
    label: "HYPE Recognized Specialist",
    icon: Award,
    className: "border-gold/50 bg-gold/15 text-gold-dark",
  },
  vault: {
    label: "HYPE Vault Partner",
    icon: Crown,
    className: "border-ink/60 bg-ink text-cream-2",
  },
};

export function SellerTier({ seller, sales, rating, className }: SellerTierProps) {
  if (!seller) return null;

  const tier = deriveTier(sales, rating);
  const config = TIER_CONFIG[tier];
  const Icon = config.icon;

  return (
    <span
      className={cn(
        "inline-flex w-fit items-center gap-1.5 rounded-full border px-2.5 py-1 text-2xs font-bold uppercase tracking-eyebrow",
        config.className,
        className,
      )}
    >
      <Icon className="h-3 w-3" strokeWidth={2} />
      {config.label}
    </span>
  );
}
