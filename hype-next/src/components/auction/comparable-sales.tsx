import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getComparableSales } from "@/lib/mock-data";
import { getAuctionSlug } from "@/lib/mock-data";
import { formatINR } from "@/lib/utils";
import type { Auction } from "@/types/auction";

/**
 * ComparableSales — Christie's "Comparable lots" / StockX "Last sale" pattern.
 *
 * Shows 4 sold lots in the same category with hammer price within ±30% of
 * the current lot. Each row: name, date, hammer price, % diff.
 *
 * Server component — pure display.
 */
export function ComparableSales({ auction }: { auction: Auction }) {
  const sales = getComparableSales(auction, 4);
  if (sales.length === 0) return null;

  return (
    <section className="mt-8 rounded-md border border-line/40 bg-cream-2 p-8">
      <div className="mb-5 flex items-end justify-between">
        <div>
          <span className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
            Comparable sales
          </span>
          <h3 className="mt-2 font-disp text-2xl font-normal leading-tight tracking-tight text-ink">
            What similar lots have sold for.
          </h3>
        </div>
        <span className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
          {auction.category} · last 6 months
        </span>
      </div>

      <div className="overflow-x-auto rounded-md border border-line/40">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-line/40 bg-cream-3/60">
              <th className="px-4 py-2.5 text-left text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
                Lot
              </th>
              <th className="px-4 py-2.5 text-left text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
                Brand
              </th>
              <th className="px-4 py-2.5 text-right text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
                Hammer price
              </th>
              <th className="px-4 py-2.5 text-right text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
                vs this lot
              </th>
            </tr>
          </thead>
          <tbody>
            {sales.map(({ lot, hammerPrice, pctDiff }) => (
              <tr
                key={lot.id}
                className="border-b border-line/30 last:border-0 transition-colors hover:bg-cream-3/40"
              >
                <td className="px-4 py-3">
                  <Link
                    href={`/live-auctions/${getAuctionSlug(lot)}`}
                    className="group/sale inline-flex items-center gap-1.5 text-ink hover:text-gold-dark"
                  >
                    <span className="line-clamp-1 font-disp text-sm leading-tight tracking-tight">
                      {lot.name}
                    </span>
                    <ArrowUpRight
                      className="h-3 w-3 flex-none opacity-0 transition-opacity group-hover/sale:opacity-100"
                      strokeWidth={2}
                    />
                  </Link>
                </td>
                <td className="px-4 py-3 text-2xs font-semibold uppercase tracking-eyebrow text-ink-muted">
                  {lot.brand}
                </td>
                <td className="px-4 py-3 text-right font-disp text-sm tabular-nums text-ink">
                  {formatINR(hammerPrice)}
                </td>
                <td className="px-4 py-3 text-right">
                  <span
                    className={`inline-flex items-center rounded-full border px-2 py-0.5 text-2xs font-bold uppercase tracking-eyebrow tabular-nums ${
                      pctDiff > 0
                        ? "border-emerald-600/30 bg-emerald-50 text-emerald-700"
                        : pctDiff < 0
                          ? "border-hype-red/30 bg-hype-red/10 text-hype-red"
                          : "border-line/40 bg-cream text-ink-muted"
                    }`}
                  >
                    {pctDiff > 0 ? "+" : ""}
                    {pctDiff}%
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-3 text-2xs text-ink-dim">
        Based on {sales.length} {sales.length === 1 ? "sale" : "sales"} of comparable {auction.category.toLowerCase()} lots on HYPE.
        Current lot: {formatINR(auction.currentBid)}.
      </p>
    </section>
  );
}
