"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Bookmark, Eye } from "lucide-react";
import { Timer } from "@/components/shared/timer";
import { formatINR } from "@/lib/utils";
import { reduceMotion, ease, dur } from "@/lib/motion";
import { useWishlistStatus } from "@/hooks/use-wishlist-status";
import { useCardActions } from "@/hooks/use-card-actions";
import type { Auction } from "@/types/auction";

interface HeroV2Props {
  auctions: Auction[];
}

export function HeroV2({ auctions }: HeroV2Props) {
  const heroLot = useMemo(() => {
    const live = auctions.filter((a) => a.status === "live");
    return live.length > 0
      ? live.sort((a, b) => b.watchers - a.watchers)[0]
      : auctions[0];
  }, [auctions]);

  const { isSaved: heroSaved } = useWishlistStatus(heroLot?.id ?? "");
  const { toggleWishlist: toggleHeroSave } = useCardActions(heroLot, heroSaved);
  const [hover, setHover] = useState(false);

  if (!heroLot) {
    return (
      <section className="relative flex min-h-[60dvh] items-center justify-center bg-sand-hero">
        <p className="text-muted">No live auctions at the moment.</p>
      </section>
    );
  }

  return (
    <section className="hero overflow-hidden bg-sand-hero">
      <div className="mx-auto grid max-w-[var(--maxw)] grid-cols-1 items-center gap-6 px-12 pb-10 pt-16 md:grid-cols-[1.15fr_0.95fr_0.9fr]">
        <div>
          <h1 className="font-disp text-poster-md font-extrabold leading-[0.84] tracking-tighter text-ink uppercase">
            Bid.
            <br />
            Win.
            <br />
            Repeat.
          </h1>
          <p className="mt-6 max-w-[340px] text-lg leading-relaxed text-ink-muted">
            India&apos;s first live auction marketplace for hype culture.
          </p>
          <div className="mt-8 flex flex-wrap gap-3.5">
            <Link
              href="/live-auctions"
              className="group/btn inline-flex h-12 items-center gap-2.5 rounded-full bg-ink pl-6 pr-5 text-sm font-bold uppercase tracking-button text-cream-2 shadow-md transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-px hover:shadow-gold active:scale-[0.97]"
            >
              Browse Auctions
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-cream-2/10 transition-all duration-200 group-hover/btn:bg-gold">
                <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
              </span>
            </Link>
          </div>
        </div>

        <div className="relative flex h-[520px] items-end justify-center">
          {heroLot.imageUrl && (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={reduceMotion({ duration: dur.slow, ease: ease.out, delay: 0.15 })}
              className="relative h-full w-full overflow-hidden rounded-[30%_38%_42%_30%_/_38%_42%_30%_38%] shadow-[0_40px_60px_-20px_rgba(60,45,25,0.5)]"
              onMouseEnter={() => setHover(true)}
              onMouseLeave={() => setHover(false)}
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700"
                style={{
                  backgroundImage: `url(${heroLot.imageUrl})`,
                  transform: hover ? "scale(1.05)" : "scale(1)",
                }}
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(0,0,0,0.55) 100%)",
                }}
                aria-hidden
              />
              <div className="absolute inset-x-0 bottom-0 z-[1] flex items-end justify-between p-5">
                {heroLot.image && (
                  <span className="rounded-md bg-cream-2/15 px-3 py-1.5 font-disp text-lg font-normal tracking-wider text-cream-2/85 backdrop-blur-sm">
                    {heroLot.image}
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cream-2/20 bg-cream-2/10 px-3 py-1.5 text-2xs font-semibold uppercase tracking-eyebrow text-cream-2/85 backdrop-blur-sm">
                  <Eye className="h-3 w-3" />
                  {heroLot.watchers} watching
                </span>
              </div>
            </motion.div>
          )}
        </div>

        <div className="pl-0 md:pl-1">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={reduceMotion({ duration: dur.slow, ease: ease.out, delay: 0.2 })}
          >
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold uppercase tracking-eyebrow text-ink-muted">
              <span className="h-2 w-2 rounded-full bg-live" />
              Live Auction
            </span>
            <h2 className="mt-3 font-disp text-2xl font-extrabold leading-[0.98] tracking-tighter uppercase text-ink">
              {heroLot.name}
            </h2>
            <div className="mt-6 text-xs font-semibold uppercase tracking-eyebrow text-muted">
              Current Bid
            </div>
            <div className="mt-1 flex items-start gap-2">
              <b className="font-disp text-display font-extrabold leading-none tracking-tighter text-ink">
                {formatINR(heroLot.currentBid)}
              </b>
              <ArrowUpRight className="mt-2 h-5 w-5 text-ink" strokeWidth={2} />
            </div>
            <div className="mt-[2px] text-base font-semibold text-gold">
              + {formatINR(heroLot.minIncrement)} min increment
            </div>
            <div className="mt-6">
              <div className="text-xs font-semibold uppercase tracking-eyebrow text-muted">
                Ends In
              </div>
              <div className="mt-1.5 font-disp text-headline font-extrabold leading-none tracking-tighter tabular-nums text-ink">
                <Timer initialSeconds={heroLot.endsIn} variant="hero" />
              </div>
            </div>
            <div className="mt-6 flex items-center gap-3">
              <Link
                href={`/live-auctions/${heroLot.id}`}
                className="group/btn inline-flex h-12 items-center gap-2.5 rounded-full bg-ink pl-6 pr-5 text-sm font-bold uppercase tracking-button text-cream-2 shadow-md transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-px hover:shadow-gold active:scale-[0.97]"
              >
                Place Bid
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-cream-2/10 transition-all duration-200 group-hover/btn:bg-gold">
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                </span>
              </Link>
              <button
                onClick={() => toggleHeroSave()}
                aria-label="Save to watchlist"
                className={`flex h-[52px] w-[52px] items-center justify-center rounded-[13px] border-2 transition-all duration-200 active:scale-[0.95] ${
                  heroSaved
                    ? "border-gold bg-gold/15 text-gold-dark"
                    : "border-ink text-ink hover:bg-ink hover:text-cream-2"
                }`}
              >
                <Bookmark className="h-5 w-5" strokeWidth={2} fill={heroSaved ? "currentColor" : "none"} />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
