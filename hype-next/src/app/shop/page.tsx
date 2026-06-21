import { Footer } from "@/components/layout/footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { ShopView } from "@/components/shop/shop-view";
import { ShopQuickLinks } from "@/components/shop/shop-quick-links";
import { ShopEditorialStrip } from "@/components/shop/shop-editorial-strip";
import { ShopSubCategoryRail } from "@/components/shop/shop-sub-category-rail";
import { CuratorsNote } from "@/components/shop/curators-note";
import { ErrorBoundary } from "@/components/motion/error-boundary";
import { AUCTIONS, getCategoryCounts, getTrendingLots } from "@/lib/mock-data";

export const metadata = {
  title: "Shop — HYPE",
  description:
    "Browse hand-authenticated sneakers, streetwear, watches, and collectibles on HYPE — India's auction house for the rare and coveted.",
};

export default function ShopPage() {
  const live = AUCTIONS.filter((a) => a.status === "live");
  const upcoming = AUCTIONS.filter((a) => a.status === "upcoming");
  const sold = AUCTIONS.filter((a) => a.status === "sold");
  const totalLots = live.length + upcoming.length;
  const categoryCounts = getCategoryCounts();
  const top3 = getTrendingLots(3);

  return (
    <div className="page">
      <SiteHeader />

      <Breadcrumb crumbs={[{ label: "Home", href: "/" }, { label: "Shop" }]} />

      <CuratorsNote />

      <main className="flex-1">
        {/* Editorial header — tightened: py-20 -> py-12, denser stats row */}
        <section className="bg-shop-bg pb-10 pt-12">
          <div className="wrap">
            <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-[1.4fr_1fr]">
              <div>
                <span className="inline-flex items-center gap-2 text-2xs font-semibold uppercase tracking-eyebrow text-gold-dark">
                  <span className="h-px w-6 bg-gold" />
                  The Shop · Everything on the floor
                </span>
                <h1 className="mt-3 max-w-display font-disp text-[clamp(44px,5.5vw,72px)] font-normal leading-[0.92] tracking-tighter text-ink">
                  Find your next
                  <br />
                  <span className="italic text-ink-muted">grail.</span>
                </h1>
                <p className="mt-4 max-w-prose text-[14.5px] leading-relaxed text-ink-muted">
                  Sneakers, streetwear, watches, and one-of-one collectibles — all
                  hand-authenticated by HYPE specialists, all sold at auction-set
                  prices.
                </p>
              </div>
              {/* Right column: live stats + 3 trending mini-tiles. Fills
                  the white space the page used to have on the right. */}
              <div>
                <div className="grid grid-cols-3 gap-px overflow-hidden rounded-md border border-line/40 bg-line/40">
                  <Stat label="Live" value={live.length.toString()} sub="lots open" />
                  <Stat label="Upcoming" value={upcoming.length.toString()} sub="in 7 days" />
                  <Stat label="Sold" value={sold.length.toString()} sub="this month" highlight />
                </div>
                {top3.length > 0 && (
                  <div className="mt-5">
                    <span className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
                      Top bids right now
                    </span>
                    <ul className="mt-2 divide-y divide-line/40 rounded-md border border-line/40 bg-cream">
                      {top3.map((lot) => (
                        <li
                          key={lot.id}
                          className="flex items-center justify-between px-3 py-2 text-[12.5px]"
                        >
                          <span className="flex items-center gap-2">
                            <span
                              className="h-2 w-2 rounded-full"
                              style={{ background: "#C09A4E" }}
                              aria-hidden
                            />
                            <span className="font-medium text-ink">{lot.brand}</span>
                            <span className="text-ink-dim">·</span>
                            <span className="truncate text-ink-muted">{lot.name}</span>
                          </span>
                          <span className="font-disp text-base tabular-nums text-ink">
                            ₹{(lot.currentBid / 1000).toFixed(0)}K
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Quick links (existing — keep) */}
        <ShopQuickLinks />

        {/* Additive: sub-category pill rail (Feedback #2 — density) */}
        <ShopSubCategoryRail />

        {/* Live lots */}
        <section className="bg-shop-bg pb-16 pt-10">
          <div className="wrap">
            <div className="mb-6 flex flex-col items-start gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <span className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
                  On the floor · {totalLots} {totalLots === 1 ? "lot" : "lots"}
                </span>
                <h2 className="mt-2 font-disp text-2xl leading-tight tracking-tight text-ink">
                  Live & upcoming
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
                {Object.entries(categoryCounts).map(([cat, count]) => (
                  <span
                    key={cat}
                    className="rounded-full border border-line/60 bg-cream-2 px-2.5 py-1"
                  >
                    {cat} · {count}
                  </span>
                ))}
              </div>
            </div>
            <ErrorBoundary label="Shop grid">
              <ShopView auctions={live} />
            </ErrorBoundary>
          </div>
        </section>

        {/* Additive: editorial set tiles + brand row + trust strip + recently-sold (Feedback #2) */}
        <ShopEditorialStrip />
      </main>

      <Footer />
    </div>
  );
}

function Stat({
  label,
  value,
  sub,
  highlight = false,
}: {
  label: string;
  value: string;
  sub: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`flex flex-col items-start gap-0.5 p-4 ${
        highlight ? "bg-ink text-cream-2" : "bg-cream-2 text-ink"
      }`}
    >
      <span
        className={`text-2xs font-semibold uppercase tracking-eyebrow ${
          highlight ? "text-cream-2/55" : "text-ink-dim"
        }`}
      >
        {label}
      </span>
      <span
        className={`font-disp text-hero leading-none tracking-tight tabular-nums ${
          highlight ? "text-cream-2" : "text-ink"
        }`}
      >
        {value}
      </span>
      <span
        className={`text-2xs uppercase tracking-eyebrow ${
          highlight ? "text-cream-2/45" : "text-ink-dim"
        }`}
      >
        {sub}
      </span>
    </div>
  );
}
