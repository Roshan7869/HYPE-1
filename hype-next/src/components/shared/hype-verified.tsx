"use client";

import { ShieldCheck, Award } from "lucide-react";
import { cn } from "@/lib/utils";

interface HypeVerifiedProps {
  /** Lot number used to build the certificate ID. */
  lotNumber?: string | number;
  /** Visual prominence. */
  size?: "sm" | "md" | "lg";
  /** Optional provenance line shown under the pill. */
  provenance?: string;
  /** Whether the item is verified. */
  verified?: boolean;
  className?: string;
}

/**
 * HYPE Verified trust pill.
 *
 * Nike / StockX / GOAT all anchor trust with a verified badge near the product
 * name. We keep ours warm-luxury: gold border, champagne tint, serif lot code.
 */
export function HypeVerified({
  lotNumber,
  size = "md",
  provenance,
  verified = true,
  className,
}: HypeVerifiedProps) {
  if (!verified) return null;

  const certificateId = lotNumber ? `HYP-${lotNumber}-AUTH` : "HYPE-VERIFIED";

  const sizeClasses = {
    sm: "gap-1 px-1.5 py-0.5 text-2xs",
    md: "gap-1.5 px-2.5 py-1 text-2xs",
    lg: "gap-2 px-3 py-1.5 text-xs",
  };

  const iconSizes = { sm: 10, md: 12, lg: 14 };

  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <span
        className={cn(
          "inline-flex w-fit items-center rounded-full border border-gold/40 bg-gold/10 font-semibold uppercase tracking-eyebrow text-gold-dark backdrop-blur-sm",
          sizeClasses[size],
        )}
      >
        <ShieldCheck className="h-3 w-3" strokeWidth={2} style={{ width: iconSizes[size], height: iconSizes[size] }} />
        HYPE Verified
        <span className="hidden text-ink-muted/70 sm:inline">· {certificateId}</span>
      </span>
      {provenance && (
        <span className="flex items-center gap-1 text-2xs text-ink-muted">
          <Award className="h-3 w-3 text-gold" />
          {provenance}
        </span>
      )}
    </div>
  );
}
