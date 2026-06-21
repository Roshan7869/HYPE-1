"use client";

/**
 * Task 3.4.2 — Membership tier card.
 * Renders one tier from `MEMBERSHIP_TIERS`. The "featured" tier (Curator)
 * gets a gold border + filled background tint; others sit on cream. CTA
 * is intentionally non-functional: it shows a toast saying the upgrade
 * flow is in development. Demo visual surface.
 */

import { Check, Sparkles } from "lucide-react";
import { useToast } from "@/components/motion/toast";
import { cn } from "@/lib/utils";

type Tier = (typeof import("@/lib/constants").MEMBERSHIP_TIERS)[number];

export function TierCard({ tier }: { tier: Tier }) {
  const toast = useToast();

  function handleCta() {
    toast(
      `${tier.cta} — backend wiring in progress. We'll notify you when enrollment opens.`,
      "info",
    );
  }

  return (
    <div
      className={cn(
        "relative flex h-full flex-col rounded-md border p-7 transition-all duration-200",
        tier.featured
          ? "border-gold/60 bg-gradient-to-br from-gold/8 via-cream-2 to-cream-2 shadow-[0_8px_24px_-12px_rgba(192,154,78,0.45)]"
          : "border-line/50 bg-cream-2",
      )}
    >
      {tier.featured && (
        <span className="absolute -top-3 left-7 inline-flex items-center gap-1 rounded-full bg-ink px-2.5 py-0.5 text-2xs font-bold uppercase tracking-eyebrow text-cream-2">
          <Sparkles className="h-2.5 w-2.5" strokeWidth={2.2} />
          Most popular
        </span>
      )}

      <div>
        <h3 className="font-disp text-xl leading-none tracking-tight text-ink">
          {tier.name}
        </h3>
        <p className="mt-2 text-sm text-ink-muted">{tier.headline}</p>
      </div>

      <div className="mt-5 flex items-baseline gap-1.5">
        <span className="font-disp text-3xl font-normal leading-none tracking-tight text-ink tabular-nums">
          {tier.priceLabel}
        </span>
        <span className="text-sm uppercase tracking-eyebrow text-ink-dim">
          {tier.priceSub}
        </span>
      </div>

      <ul className="mt-6 space-y-2.5">
        {tier.perks.map((perk) => (
          <li key={perk} className="flex items-start gap-2.5 text-sm text-ink">
            <Check
              className={cn(
                "mt-0.5 h-4 w-4 flex-none",
                tier.featured ? "text-gold-dark" : "text-ink-muted",
              )}
              strokeWidth={2.4}
              aria-hidden
            />
            <span>{perk}</span>
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={handleCta}
        className={cn(
          "mt-7 inline-flex h-11 w-full items-center justify-center rounded-full text-xs font-semibold uppercase tracking-button transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]",
          tier.featured
            ? "bg-ink text-cream-2 hover:shadow-gold hover:-translate-y-[1px]"
            : "border border-ink/20 text-ink hover:border-ink/50 hover:bg-cream-3",
        )}
      >
        {tier.cta}
      </button>
    </div>
  );
}
