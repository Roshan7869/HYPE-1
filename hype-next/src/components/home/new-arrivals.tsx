import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductCardV2 } from "@/components/shared/product-card-v2";
import { AUCTIONS } from "@/lib/mock-data";

/**
 * NewArrivals — Farfetch / 1stDibs "New In" pattern.
 *
 * Shows the 8 most recently listed lots (by lotNumber descending) in a
 * responsive grid. Signals freshness and gives returning visitors a reason
 * to check back.
 *
 * Server component — no hooks needed.
 */
export function NewArrivals() {
  const arrivals = AUCTIONS.slice()
    .sort((a, b) => Number(b.lotNumber ?? 0) - Number(a.lotNumber ?? 0))
    .slice(0, 8);

  if (arrivals.length === 0) return null;

  return (
    <section className="bg-cream-2 py-16 md:py-20">
      <div className="wrap">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="flex items-center gap-2 text-2xs font-semibold uppercase tracking-eyebrow text-gold-dark">
              <span className="h-px w-6 bg-gold" />
              New Arrivals
            </p>
            <h2 className="mt-3 font-disp text-[clamp(28px,4vw,48px)] font-normal leading-[0.98] tracking-tighter text-ink">
              Just landed on the floor.
            </h2>
          </div>
          <Link
            href="/shop?sort=newest"
            className="group hidden items-center gap-2 text-sm font-semibold uppercase tracking-button text-ink-muted transition-colors hover:text-ink md:inline-flex"
          >
            View all
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              strokeWidth={1.8}
            />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {arrivals.map((auction, i) => (
            <ProductCardV2
              key={auction.id}
              auction={auction}
              variant="auction-light"
              mode={auction.status === "live" ? "auction" : "buy-now"}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
