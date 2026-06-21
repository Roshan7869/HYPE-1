"use client";

/**
 * Shop density pack (Feedback #2 — "/shop has too much white space").
 *
 * Three additive blocks borrowed from luxury / hype ecom patterns (StockX,
 * GOAT, Farfetch, SSENSE):
 *
 *   1. Editorial "set" tile strip — 3 large curated tiles above the grid
 *      (Trending / Just Dropped / Under ₹15K). Fills the area between the
 *      hero and the catalog without needing more product inventory.
 *   2. Featured brands row — gold-on-cream logo pills, lot count sub-text.
 *      Mirrors the "Featured Brands" rail from GOAT and the A–Z anchor on
 *      Farfetch without being a directory.
 *   3. Trust strip below the grid — 3 columns (Authentication / Buyer
 *      Promise / Sell with us). Pure structural padding, no new content.
 *
 * Each set tile is a link to the matching /shop sort. The whole thing is
 * a server-rendered list — no client state. The brand row counts come
 * from `getBrandCounts()` (live + upcoming lots).
 */

import Link from "next/link";
import { ShieldCheck, Truck, BadgeCheck, ArrowUpRight, Sparkles } from "lucide-react";
import {
  getBrandCounts,
  getEditorialSets,
  getRecentlySold,
} from "@/lib/mock-data";
import { formatINR } from "@/lib/utils";
import type { Auction } from "@/types/auction";

export function ShopEditorialStrip() {
  const sets = getEditorialSets();
  const brands = getBrandCounts();
  const recentSold = getRecentlySold(6);

  if (!sets.length && !brands.length) return null;

  return (
    <>
      {/* Editorial "set" tile strip — 3 large curated tiles */}
      {sets.length > 0 && (
        <section className="bg-cream-2 py-12">
          <div className="wrap">
            <div className="mb-6 flex items-end justify-between">
              <div>
                <span className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
                  Curated sets
                </span>
                <h2 className="mt-2 font-disp text-hero leading-tight tracking-tight text-ink">
                  Three ways in.
                </h2>
              </div>
              <span className="hidden text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim md:inline">
                Hand-picked by HYPE specialists
              </span>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {sets.map((set) => (
                <SetTile key={set.id} set={set} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured brands row — gold-on-cream logo pills */}
      {brands.length > 0 && (
        <section className="border-y border-line/40 bg-cream py-8">
          <div className="wrap">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
                Featured brands · {brands.length}
              </span>
              <Link
                href="/shop"
                className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-muted transition-colors duration-200 hover:text-gold-dark"
              >
                View all
              </Link>
            </div>
            <div className="flex flex-wrap gap-2">
              {brands.map(({ brand, count }) => (
                <Link
                  key={brand}
                  href={`/shop?brand=${encodeURIComponent(brand)}`}
                  className="group inline-flex items-center gap-2 rounded-full border border-line/60 bg-cream-2 px-4 py-2 transition-all duration-200 hover:-translate-y-[1px] hover:border-gold/50 hover:shadow-[0_4px_14px_-8px_rgba(192,154,78,0.45)]"
                >
                  <span className="font-disp text-base leading-none tracking-tight text-ink transition-colors group-hover:text-gold-dark">
                    {brand}
                  </span>
                  <span className="rounded-full bg-cream-3 px-1.5 py-0.5 text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
                    {count}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Trust strip — 3 columns, fills vertical space below the grid */}
      <section className="border-t border-line/40 bg-cream-2 py-10">
        <div className="wrap">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <TrustColumn
              icon={<ShieldCheck className="h-5 w-5" strokeWidth={1.6} />}
              title="Authenticated by HYPE"
              body="Every lot is hand-inspected by our Mumbai specialists. Provenance, condition, and serial verified before hammer."
              cta={{ label: "How we authenticate", href: "/authentication" }}
            />
            <TrustColumn
              icon={<BadgeCheck className="h-5 w-5" strokeWidth={1.6} />}
              title="Buyer promise"
              body="Not as described? Free returns within 7 days. We sit between you and the seller — your bid is protected."
              cta={{ label: "Read the policy", href: "/terms" }}
            />
            <TrustColumn
              icon={<Truck className="h-5 w-5" strokeWidth={1.6} />}
              title="Insured shipping"
              body="Worldwide via FedEx International Priority. Door-to-door, signature required, fully insured door to door."
              cta={{ label: "Start selling", href: "/sell-with-us" }}
            />
          </div>
        </div>
      </section>

      {/* Recently sold ticker — small social-proof row */}
      {recentSold.length > 0 && (
        <section className="border-t border-line/40 bg-cream py-7">
          <div className="wrap">
            <div className="mb-4 flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5 text-gold-dark" strokeWidth={1.8} />
              <span className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
                Recently sold · 30 days
              </span>
            </div>
            <ul className="grid grid-cols-2 gap-2 md:grid-cols-3 lg:grid-cols-6">
              {recentSold.map((lot) => (
                <RecentSoldTile key={lot.id} lot={lot} />
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}

function SetTile({
  set,
}: {
  set: { id: string; label: string; href: string; lots: Auction[] };
}) {
  const hero = set.lots[0];
  const palette = hero.palette ?? ["#c4a882", "#8c7356", "#5a4a36"];
  const gradient = `linear-gradient(135deg, ${palette[0]} 0%, ${palette[1]} 50%, ${palette[2]} 100%)`;

  return (
    <Link
      href={set.href}
      className="group relative flex h-[280px] flex-col justify-between overflow-hidden rounded-md border border-line/40 p-6 transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-[2px] hover:border-ink/30 hover:shadow-[0_18px_40px_-18px_rgba(10,9,8,0.25)]"
      style={{ background: gradient }}
    >
      {/* Optional hero image, dark overlay for legibility */}
      {hero.imageUrl && (
        <div
          className="absolute inset-0 bg-cover bg-center opacity-60 mix-blend-luminosity transition-transform duration-500 group-hover:scale-105"
          style={{ backgroundImage: `url(${hero.imageUrl})` }}
          aria-hidden
        />
      )}
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(180deg, rgba(10,9,8,0.15) 0%, rgba(10,9,8,0.78) 100%)" }}
        aria-hidden
      />
      <div className="relative flex items-start justify-between">
        <span className="rounded-full border border-cream-2/30 bg-cream-2/15 px-2.5 py-0.5 text-2xs font-semibold uppercase tracking-eyebrow text-cream-2 backdrop-blur-sm">
          {set.label}
        </span>
        <ArrowUpRight
          className="h-4 w-4 text-cream-2/70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          strokeWidth={1.8}
        />
      </div>
      <div className="relative">
        <p className="font-disp text-xl leading-tight tracking-tight text-cream-2">
          {set.lots.length} lots
        </p>
        <p className="mt-1 text-sm text-cream-2/75">
          {set.lots
            .slice(0, 2)
            .map((l) => l.brand)
            .join(" · ")}
          {set.lots.length > 2 ? ` · +${set.lots.length - 2} more` : ""}
        </p>
        <div className="mt-3 inline-flex items-center gap-1 text-2xs font-semibold uppercase tracking-eyebrow text-gold">
          Explore the set
          <ArrowUpRight className="h-3 w-3" strokeWidth={2} />
        </div>
      </div>
    </Link>
  );
}

function TrustColumn({
  icon,
  title,
  body,
  cta,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
  cta: { label: string; href: string };
}) {
  return (
    <div className="flex gap-4">
      <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-gold-dark">
        {icon}
      </span>
      <div>
        <h3 className="font-disp text-md leading-tight tracking-tight text-ink">
          {title}
        </h3>
        <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-muted">
          {body}
        </p>
        <Link
          href={cta.href}
          className="mt-2 inline-flex items-center gap-1 text-2xs font-semibold uppercase tracking-eyebrow text-gold-dark transition-colors duration-200 hover:text-ink"
        >
          {cta.label}
          <ArrowUpRight className="h-3 w-3" strokeWidth={2} />
        </Link>
      </div>
    </div>
  );
}

function RecentSoldTile({ lot }: { lot: Auction }) {
  const palette = lot.palette ?? ["#c4a882", "#8c7356", "#5a4a36"];
  const finalPrice = lot.lastSale ?? lot.currentBid;

  return (
    <li>
      <Link
        href={`/live-auctions/${lot.id}`}
        className="group flex items-center gap-3 rounded-md border border-line/40 bg-cream-2 p-2.5 transition-all duration-200 hover:border-gold/30"
      >
        <span
          className="h-10 w-10 flex-none rounded-md bg-gradient-to-br"
          style={{ backgroundImage: `linear-gradient(135deg, ${palette.join(", ")})` }}
          aria-hidden
        />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-xs font-semibold uppercase tracking-eyebrow text-ink">
            {lot.brand}
          </span>
          <span className="block text-2xs text-ink-dim">Hammer</span>
        </span>
        <span className="font-disp text-sm tabular-nums text-ink">
          {formatINR(finalPrice)}
        </span>
      </Link>
    </li>
  );
}
