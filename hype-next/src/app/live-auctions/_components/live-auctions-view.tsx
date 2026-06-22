"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Gavel, ChevronRight, Filter, Award } from "lucide-react";
import { LiveBadge } from "@/components/shared/live-badge";
import { Timer } from "@/components/shared/timer";
import { ProductCardV2 } from "@/components/shared/product-card-v2";
import { SectionReveal } from "@/components/motion";
import { SkeletonList } from "@/components/motion/skeleton-list";
import { reduceMotion } from "@/lib/motion";
import { getAuctionSlug, getLiveAuctions, getUpcomingAuctions, getSoldAuctions } from "@/lib/mock-data";
import { cn, formatINR } from "@/lib/utils";
import type { Auction } from "@/types/auction";

type StatusFilter = "live" | "upcoming" | "sold";

const CATEGORIES = ["All", "Sneakers", "Watches", "Bags", "Art", "Jewelry", "Streetwear", "Accessories", "Collectibles"];
const SORTS = ["Ending Soon", "Newly Listed", "Most Bids", "Price: Low → High"] as const;
const PER_PAGE = 12;

const titleMap: Record<StatusFilter, { title: string; sub: string; count: string }> = {
  live: { title: "Bid on the drops", sub: "everybody wants.", count: "Live Now" },
  upcoming: { title: "Dropping soon.", sub: "Set your reminders.", count: "Upcoming" },
  sold: { title: "Recently sold.", sub: "See what moved.", count: "Recently Sold" },
};

export function LiveAuctionsView({
  status,
  items,
  featured,
  others,
}: {
  status: StatusFilter;
  items: Auction[];
  featured: Auction | null;
  others: Auction[];
}) {
  const t = titleMap[status];

  // ─── Filter / sort / pagination state (P0-001, P0-002, P0-003) ───
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [sortBy, setSortBy] = useState<(typeof SORTS)[number]>("Ending Soon");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const result = activeCategory === "All"
      ? [...others]
      : others.filter((a) => a.category === activeCategory);

    result.sort((a, b) => {
      switch (sortBy) {
        case "Ending Soon": return a.endsIn - b.endsIn;
        case "Newly Listed": return Number(b.lotNumber ?? 0) - Number(a.lotNumber ?? 0);
        case "Most Bids": return (b.bidHistory?.length ?? 0) - (a.bidHistory?.length ?? 0);
        case "Price: Low → High": return a.currentBid - b.currentBid;
        default: return 0;
      }
    });
    return result;
  }, [others, activeCategory, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <main className="flex-1 bg-sand">
      <SectionReveal>
        <section className="bg-cream-2 py-20">
          <div className="wrap">
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={reduceMotion({ duration: 0.4, ease: [0.16, 1, 0.3, 1] })}
              className="flex items-center gap-3 text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim"
            >
              {status === "live" ? (
                <>
                  <LiveBadge size="sm" />
                  <span className="ml-1">{t.count} · {items.length} active auctions</span>
                </>
              ) : (
                <span>{t.count} · {items.length} items</span>
              )}
              <SkeletonList count={items.length} delay={500} className="ml-auto" />
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={reduceMotion({ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: 0.05 })}
              className="mt-4 max-w-display font-disp text-display font-normal leading-[0.92] tracking-tighter"
            >
              {t.title}
              <br />
              <span className="italic text-ink-muted">{t.sub}</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={reduceMotion({ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.12 })}
              className="mt-5 max-w-prose text-base leading-relaxed text-ink-muted"
            >
              Every item is hand-authenticated by HYPE specialists before
              going on the floor. Real-time bidding. Sealed and shipped only
              after payment clears.
            </motion.p>
            <div className="mt-8 flex flex-wrap gap-2">
              {(["live", "upcoming", "sold"] as const).map((s) => {
                const labels: Record<StatusFilter, string> = { live: "Live now", upcoming: "Upcoming", sold: "Sold" };
                const isActive = status === s;
                return (
                  <Link
                    key={s}
                    href={s === "live" ? "/live-auctions" : `/live-auctions?status=${s}`}
                    className={cn(
                      "flex h-10 items-center gap-2 rounded-full px-5 text-xs font-semibold uppercase tracking-button transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]",
                      isActive
                        ? "bg-ink text-cream-2 shadow-sm"
                        : "border border-line/70 bg-cream-2 text-ink hover:border-ink/40 hover:-translate-y-[1px]",
                    )}
                  >
                    {labels[s]}
                    <span
                      className={cn(
                        "flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-2xs font-semibold uppercase tracking-eyebrow",
                        isActive ? "bg-cream-2/15 text-cream-2" : "bg-cream-3 text-ink-muted",
                      )}
                    >
                      {s === "live"
                        ? getLiveAuctions().length
                        : s === "upcoming"
                          ? getUpcomingAuctions().length
                          : getSoldAuctions().length}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      </SectionReveal>

      <section className="sticky top-[64px] z-30 border-b border-line/40 bg-cream-2/85 shadow-sm backdrop-blur-md transition-shadow duration-200">
        <div className="wrap flex items-center gap-3 overflow-x-auto py-3.5">
          <div className="flex flex-none items-center gap-2 pr-3 text-2xs font-semibold uppercase tracking-eyebrow text-ink-muted">
            <Filter className="h-3.5 w-3.5" />
            Filter
          </div>
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => { setActiveCategory(c); setPage(1); }}
              className={cn(
                "flex h-9 flex-none items-center rounded-full px-4 text-sm font-semibold uppercase tracking-button transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]",
                activeCategory === c
                  ? "bg-ink text-cream-2 shadow-sm"
                  : "border border-line/70 bg-cream-2 text-ink hover:border-ink/40 hover:-translate-y-[1px]",
              )}
            >
              {c}
            </button>
          ))}
          <div className="ml-auto hidden flex-none items-center gap-2 md:flex">
            {SORTS.map((f) => (
              <button
                key={f}
                onClick={() => { setSortBy(f); setPage(1); }}
                className={cn(
                  "flex h-9 items-center rounded-full px-4 text-sm font-medium transition-colors duration-200",
                  sortBy === f
                    ? "border border-ink/30 bg-ink/[0.04] text-ink"
                    : "text-ink-muted hover:text-ink",
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="wrap py-10 pb-24">
        {items.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={reduceMotion({ duration: 0.4 })}
            className="rounded-md border border-dashed border-line/60 bg-cream-2 p-16 text-center"
          >
            <Gavel className="mx-auto h-10 w-10 text-ink-dim" strokeWidth={1.4} />
            <p className="mt-4 font-disp text-xl leading-tight tracking-tight text-ink">
              No {status} items right now
            </p>
            <p className="mt-2 text-base text-ink-muted">
              Check back soon — new drops every day.
            </p>
            <Link
              href="/live-auctions"
              className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-xs font-semibold uppercase tracking-button text-cream-2 shadow-sm transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:shadow-gold hover:-translate-y-[1px]"
            >
              View live auctions
            </Link>
          </motion.div>
        ) : (
          <>
            {featured && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={reduceMotion({ duration: 0.55, ease: [0.16, 1, 0.3, 1] })}
                className="mb-12"
              >
                <Link
                  href={`/live-auctions/${getAuctionSlug(featured)}`}
                  className="group block overflow-hidden rounded-md border border-line-soft bg-cream-2 transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-1 hover:border-gold/40 hover:shadow-lg md:grid md:grid-cols-[1.1fr_1fr]"
                >
                  <div
                    className="relative flex aspect-[16/10] items-end overflow-hidden md:aspect-auto"
                    style={{
                      background: featured.palette
                        ? `linear-gradient(135deg, ${featured.palette[0]} 0%, ${featured.palette[1]} 50%, ${featured.palette[2]} 100%)`
                        : "linear-gradient(135deg, #c4a882 0%, #8c7356 50%, #5a4a36 100%)",
                    }}
                  >
                    {featured.imageUrl && (
                      <div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105"
                        style={{ backgroundImage: `url(${featured.imageUrl})` }}
                      />
                    )}
                    <div
                      className="absolute inset-0 mix-blend-multiply opacity-50"
                      aria-hidden
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(0,0,0,0) 30%, rgba(0,0,0,0.55) 100%)",
                      }}
                      aria-hidden
                    />
                    <div className="relative z-[1] flex h-full w-full flex-col justify-between p-5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          {status === "live" && <LiveBadge size="md" />}
                          {featured.colorway && (
                            <span className="rounded-full border border-cream-2/30 bg-cream-2/15 px-2.5 py-1 text-2xs font-semibold uppercase tracking-eyebrow text-cream-2/85 backdrop-blur-sm">
                              {featured.colorway}
                            </span>
                          )}
                        </div>
                        <span className="rounded-full border border-cream-2/20 bg-cream-2/10 px-3 py-1.5 text-2xs font-semibold uppercase tracking-eyebrow text-cream-2 backdrop-blur-sm">
                          Lot {featured.lotNumber} · Featured
                        </span>
                      </div>
                      {featured.image && (
                        <span className="self-start rounded-md bg-cream-2/10 px-2.5 py-1 font-disp text-base font-normal tracking-wider text-cream-2/80 backdrop-blur-sm">
                          {featured.image}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-col justify-between p-8">
                    <div>
                      <div className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
                        {featured.brand} · {featured.category}
                      </div>
                      <h2 className="mt-2 font-disp text-2xl leading-[1.05] tracking-tight">
                        {featured.name}
                      </h2>
                      <div className="mt-3 flex items-center gap-2 text-sm text-ink-muted">
                        <Award className="h-3.5 w-3.5 text-success" strokeWidth={2} />
                        Size {featured.size} · {featured.condition}
                      </div>
                    </div>

                    <div className="mt-8 flex items-end justify-between border-t border-line/40 pt-6">
                      <div>
                        <div className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
                          {status === "sold" ? "Sold for" : "Current bid"}
                        </div>
                        <div className="mt-1 font-disp text-3xl font-normal leading-none tracking-tight text-ink">
                          {formatINR(featured.currentBid)}
                        </div>
                      </div>
                      {status === "live" && (
                        <div className="text-right">
                          <div className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
                            Closes in
                          </div>
                          <div className="mt-1 font-disp text-xl font-normal leading-none tracking-tight text-ink">
                            <Timer initialSeconds={featured.endsIn} variant="card" />
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="mt-6 flex items-center gap-3">
                      <span className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-6 text-xs font-semibold uppercase tracking-button text-cream-2 transition-all duration-200 group-hover:bg-gold group-hover:text-ink">
                        {status === "live" ? (
                          <>Place bid <ChevronRight className="h-3.5 w-3.5" strokeWidth={2} /></>
                        ) : status === "upcoming" ? (
                          <>View details <ChevronRight className="h-3.5 w-3.5" strokeWidth={2} /></>
                        ) : (
                          <>View sale <ChevronRight className="h-3.5 w-3.5" strokeWidth={2} /></>
                        )}
                      </span>
                      {status !== "sold" && (
                        <span className="text-xs text-ink-muted">
                          {featured.watchers} watching
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              </motion.div>
            )}

            <div className="mb-8 flex items-end justify-between border-t border-line/30 pt-10">
              <h3 className="font-disp text-hero leading-tight tracking-tight text-ink">
                {status === "live" ? "All live drops" : status === "upcoming" ? "Coming up" : "Past sales"}
              </h3>
              <div className="flex items-center gap-4">
                <span className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-muted">
                  {filtered.length} {filtered.length === 1 ? "item" : "items"}
                </span>
                {totalPages > 1 && (
                  <div className="flex items-center gap-1.5">
                    <button
                      aria-label="Previous page"
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      disabled={page === 1}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-line/60 bg-cream-2 text-ink-muted transition-all duration-200 hover:border-ink/40 hover:text-ink active:scale-[0.95] disabled:opacity-40 disabled:hover:border-line/60 disabled:hover:text-ink-muted"
                    >
                      <ChevronRight className="h-4 w-4 rotate-180" strokeWidth={1.8} />
                    </button>
                    <span className="text-xs font-semibold tabular-nums text-ink-muted">
                      {page} / {totalPages}
                    </span>
                    <button
                      aria-label="Next page"
                      onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                      disabled={page === totalPages}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-line/60 bg-cream-2 text-ink-muted transition-all duration-200 hover:border-ink/40 hover:text-ink active:scale-[0.95] disabled:opacity-40 disabled:hover:border-line/60 disabled:hover:text-ink-muted"
                    >
                      <ChevronRight className="h-4 w-4" strokeWidth={1.8} />
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
              {paginated.map((a, i) => (
                <ProductCardV2
                  key={a.id}
                  auction={a}
                  variant="auction-light"
                  mode="auction"
                  index={i}
                  ctaOverride={
                    a.status === "sold"
                      ? "View Sale"
                      : a.status === "upcoming"
                        ? "View Details"
                        : undefined
                  }
                />
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  );
}
