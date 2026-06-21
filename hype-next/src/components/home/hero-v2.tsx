"use client";

import { useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Bookmark } from "lucide-react";
import { Timer } from "@/components/shared/timer";
import { formatINR } from "@/lib/utils";
import { reduceMotion, ease, dur } from "@/lib/motion";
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
          <h1 className="font-disp text-[clamp(64px,7.4vw,116px)] font-extrabold leading-[0.84] tracking-tighter text-ink uppercase">
            Bid.
            <br />
            Win.
            <br />
            Repeat.
          </h1>
          <p className="mt-6 max-w-[340px] text-lg leading-relaxed text-[#4f4a40]">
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
            <Link
              href="/sell-with-us"
              className="inline-flex h-12 items-center rounded-full border-2 border-ink/20 px-6 text-sm font-bold uppercase tracking-button text-ink transition-all duration-200 hover:bg-ink/5 active:scale-[0.97]"
            >
              Sell With Us
            </Link>
          </div>
        </div>

        <div className="relative flex h-[520px] items-end justify-center">
          <div
            className="absolute bottom-0 left-1/2 h-[160px] w-[62%] -translate-x-[46%] rounded-[48%_42%_30%_36%/60%_60%_40%_40%] shadow-[0_30px_40px_-18px_rgba(60,45,25,0.45)]"
            style={{
              background: "linear-gradient(160deg, #cbb699, #9a8366 60%, #6f5b41)",
            }}
          />
          <div
            className="absolute left-1/2 top-[6%] flex h-[62%] w-[78%] -translate-x-1/2 -rotate-[14deg] items-center justify-center rounded-[30%_38%_42%_30%] text-center text-base font-extrabold tracking-[0.1em] text-[#efe6d6] opacity-[0.96] shadow-[0_40px_60px_-20px_rgba(60,45,25,0.5)]"
            style={{
              background: "radial-gradient(60% 60% at 50% 40%, #cdb89a, #7c6a52 70%, #4a3d2c)",
            }}
          >
            <span className="font-disp">
              AIR&nbsp;JORDAN&nbsp;1
              <br />
              MOCHA
            </span>
          </div>
        </div>

        <div className="pl-0 md:pl-1">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={reduceMotion({ duration: dur.slow, ease: ease.out, delay: 0.2 })}
          >
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold uppercase tracking-[0.14em] text-[#3a352c]">
              <span className="h-2 w-2 rounded-full bg-live" />
              Live Auction
            </span>
            <h2 className="mt-3 font-disp text-2xl font-extrabold leading-[0.98] tracking-tighter uppercase text-ink">
              {heroLot.name}
            </h2>
            <div className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-muted">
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
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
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
                aria-label="Save to watchlist"
                className="flex h-[52px] w-[52px] items-center justify-center rounded-[13px] border-2 border-ink text-ink transition-all duration-200 hover:bg-ink hover:text-cream-2 active:scale-[0.95]"
              >
                <Bookmark className="h-5 w-5" strokeWidth={2} />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
