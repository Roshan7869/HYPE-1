"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Bookmark,
  ShieldCheck,
  Eye,
  Users,
} from "lucide-react";
import { motion } from "framer-motion";
import { Timer } from "@/components/shared/timer";
import { LiveBadge } from "@/components/shared/live-badge";
import { formatINR } from "@/lib/utils";
import { reduceMotion } from "@/lib/motion";
import type { Auction } from "@/types/auction";

interface HeroProductsProps {
  auctions: Auction[];
}

/**
 * HeroProducts — full-viewport single product image with text overlay.
 *
 * Composition (desktop):
 *   - One featured lot's image fills the entire hero (100dvh - 64px header)
 *   - Left column: eyebrow + "Bid. Win. Repeat." headline + lede + CTAs
 *   - Right column: lot card (frosted glass) with name, bid, timer, Place Bid
 *   - Soft warm cream veil on left/right edges + bottom for legibility
 *   - Grain texture preserved
 *
 * Mobile: image fills the top 58vh, headline + lot card stack below.
 * No auto-rotation, no side strip — one product, one moment.
 */
export function HeroProducts({ auctions }: HeroProductsProps) {
  const featured = auctions.find((a) => a.status === "live") ?? auctions[0];
  if (!featured) return null;

  const palette = featured.palette ?? ["#c4a882", "#8c7356", "#5a4a36"];
  const gradient = `linear-gradient(135deg, ${palette[0]} 0%, ${palette[1]} 50%, ${palette[2]} 100%)`;

  return (
    <section className="relative w-full overflow-hidden bg-cream-2">
      {/* Full-bleed product image */}
      <div className="relative h-[58vh] min-h-[360px] w-full md:absolute md:inset-0 md:h-[calc(100dvh-64px)]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: featured.imageUrl
              ? `url(${featured.imageUrl})`
              : undefined,
            background: gradient,
          }}
          aria-hidden
        />
        {/* Warm veil — left/right edges + bottom for text legibility */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `
              linear-gradient(180deg, rgba(250,247,241,.3) 0%, rgba(250,247,241,0) 22%, rgba(250,247,241,0) 55%, rgba(250,247,241,.55) 100%),
              linear-gradient(90deg, rgba(250,247,241,.7) 0%, rgba(250,247,241,.12) 25%, rgba(250,247,241,0) 50%, rgba(250,247,241,0) 72%, rgba(250,247,241,.55) 100%)
            `,
          }}
          aria-hidden
        />
        {/* Grain */}
        <div className="absolute inset-0 bg-grain pointer-events-none" aria-hidden />
      </div>

      {/* Content — overlaid on image (desktop) / stacked below (mobile) */}
      <div className="relative md:absolute md:inset-0 md:z-10 md:flex md:items-end">
        <div className="wrap w-full py-10 md:py-14 lg:py-16">
          <div className="grid items-end gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
            {/* Left: Headline column */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={reduceMotion({ duration: 0.7, ease: [0.22, 1, 0.36, 1] })}
              className="max-w-[600px]"
            >
              <div className="mb-6 flex items-center gap-3 md:mb-7">
                <span className="relative inline-flex h-2 w-2 items-center justify-center rounded-full border border-gold/60">
                  <span className="h-1 w-1 rounded-full bg-gold" />
                </span>
                <span className="text-2xs font-semibold uppercase tracking-eyebrow text-gold-dark">
                  Hype Auction House · Est. 2024
                </span>
              </div>

              <h1 className="font-disp text-[clamp(52px,8.2vw,120px)] font-normal leading-[0.84] tracking-tighter text-ink">
                Bid.
                <br />
                Win.
                <br />
                <span className="italic text-ink-muted">Repeat.</span>
              </h1>

              <p className="mt-6 max-w-[38ch] text-base leading-[1.55] text-ink-muted md:mt-7">
                India&apos;s auction house for the rare and coveted. Hand-authenticated
                sneakers, streetwear, watches, and one-of-one collectibles.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3 md:mt-9">
                <Link
                  href="/live-auctions"
                  className="group/btn inline-flex h-12 items-center gap-0 rounded-full bg-ink pl-6 pr-1.5 text-xs font-semibold uppercase tracking-button text-cream-2 shadow-[0_1px_2px_rgba(8,7,6,0.06)] transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:shadow-gold hover:-translate-y-[1px] active:scale-[0.97]"
                >
                  <span>Watch the live floor</span>
                  <span className="ml-3 flex h-9 w-9 items-center justify-center rounded-full bg-cream-2/10 transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover/btn:bg-gold group-hover/btn:scale-105">
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                      strokeWidth={2}
                    />
                  </span>
                </Link>
                <Link
                  href="/sell-with-us"
                  className="group/ghost inline-flex h-12 items-center gap-2.5 rounded-full border border-ink/15 bg-cream-2/50 px-6 text-xs font-semibold uppercase tracking-button text-ink backdrop-blur-sm transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-ink/40 hover:bg-cream-2/80 hover:-translate-y-[1px] active:scale-[0.97]"
                >
                  Consign with us
                  <ArrowUpRight
                    className="h-3 w-3 -translate-x-1 opacity-0 transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover/ghost:translate-x-0 group-hover/ghost:opacity-100"
                    strokeWidth={2}
                  />
                </Link>
              </div>

              <div className="mt-7 flex items-center gap-2 text-sm text-ink-muted md:mt-8">
                <Users className="h-3.5 w-3.5" />
                Trusted by 12,000+ collectors across India.
              </div>
            </motion.div>

            {/* Right: Featured lot card — frosted glass on the image */}
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={reduceMotion({
                duration: 0.7,
                delay: 0.15,
                ease: [0.22, 1, 0.36, 1],
              })}
            >
              <article className="glass rounded-md p-6 md:p-7">
                {/* Lot header */}
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <LiveBadge size="sm" />
                    <span className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-muted">
                      {featured.category}
                    </span>
                  </div>
                  <span className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim tabular-nums">
                    Lot {featured.id.replace("ax-", "").toUpperCase()}
                  </span>
                </div>

                {/* Lot title */}
                <h2 className="font-disp text-2xl leading-[1.05] tracking-tight text-ink md:text-hero">
                  {featured.name}
                </h2>

                {/* Brand + size line */}
                <div className="mt-2.5 flex items-center gap-2 text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
                  <span>{featured.brand}</span>
                  <span className="h-2 w-px bg-line" />
                  <span>{featured.size}</span>
                  <span className="h-2 w-px bg-line" />
                  <span>{featured.condition}</span>
                </div>

                <div className="my-5 h-px bg-line/60" />

                {/* Current bid */}
                <div>
                  <div className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
                    Current bid
                  </div>
                  <div className="mt-1.5 flex items-baseline gap-2">
                    <b className="font-disp text-3xl font-normal leading-none tracking-tight text-ink tabular-nums md:text-display-sm">
                      {formatINR(featured.currentBid)}
                    </b>
                    <span className="text-2xs font-semibold uppercase tracking-eyebrow text-gold-dark">
                      +{formatINR(featured.minIncrement)}
                    </span>
                  </div>
                </div>

                <div className="my-5 h-px bg-line/60" />

                {/* Closes in */}
                <div>
                  <div className="flex items-center justify-between">
                    <div className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
                      Closes in
                    </div>
                    <div className="flex items-center gap-1.5 text-2xs font-semibold uppercase tracking-eyebrow text-ink-muted">
                      <Eye className="h-2.5 w-2.5" />
                      <span className="tabular-nums">{featured.watchers}</span>
                      <span>watching</span>
                    </div>
                  </div>
                  <Timer
                    initialSeconds={featured.endsIn}
                    variant="hero"
                    className="mt-2"
                  />
                  <div className="mt-1 flex gap-9 text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
                    <span>HR</span>
                    <span>MIN</span>
                    <span>SEC</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-6 flex gap-2.5">
                  <Link
                    href={`/live-auctions/${featured.id}`}
                    className="group/btn inline-flex h-12 flex-1 items-center gap-0 rounded-full bg-ink pl-5 pr-1.5 text-xs font-semibold uppercase tracking-button text-cream-2 shadow-[0_1px_2px_rgba(8,7,6,0.06)] transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:shadow-gold hover:-translate-y-[1px] active:scale-[0.97]"
                  >
                    <span>Place bid</span>
                    <span className="ml-2 flex h-9 w-9 items-center justify-center rounded-full bg-cream-2/10 transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover/btn:bg-gold group-hover/btn:scale-105">
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                        strokeWidth={2}
                      />
                    </span>
                  </Link>
                  <button
                    aria-label="Save to watchlist"
                    className="flex h-12 w-12 flex-none items-center justify-center rounded-full border border-ink/15 bg-cream-2/40 backdrop-blur-sm transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-ink/40 hover:bg-ink/5 hover:-translate-y-[1px] active:scale-[0.95]"
                  >
                    <Bookmark className="h-4 w-4" strokeWidth={1.6} />
                  </button>
                </div>

                {/* Authentication line */}
                <div className="mt-4 flex items-center gap-2 border-t border-line/40 pt-3.5">
                  <ShieldCheck
                    className="h-3 w-3 text-gold"
                    strokeWidth={2.2}
                  />
                  <span className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-muted">
                    Verified by HYPE · Mumbai
                  </span>
                </div>
              </article>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
