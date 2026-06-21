"use client";

import Link from "next/link";
import { Radio, ArrowRight } from "lucide-react";
import { MARKET_MOVES } from "@/lib/constants";

export function MarketMoves() {
  return (
    <section className="border-y border-line/40 bg-cream-2 py-4 md:py-5">
      <div className="wrap flex items-center gap-3 overflow-hidden text-sm md:gap-5">
        <span className="flex flex-none items-center gap-2 text-2xs font-semibold uppercase tracking-eyebrow text-ink-muted">
          <span className="relative flex h-2.5 w-2.5 items-center justify-center">
            <span className="absolute inset-0 animate-ping rounded-full bg-hype-red opacity-60" />
            <Radio className="relative h-3 w-3 text-gold-dark" />
          </span>
          The Tape
        </span>
        <div className="scrollbar-hide flex flex-1 items-center gap-0 overflow-hidden whitespace-nowrap">
          <div className="flex animate-marquee items-center gap-0">
            {[...MARKET_MOVES, ...MARKET_MOVES, ...MARKET_MOVES].map((m, i) => (
              <span
                key={i}
                className="flex items-center px-4 text-sm text-ink-muted md:text-sm"
              >
                {m}
                <span className="ml-4 inline-block h-1 w-1 rounded-full bg-line" />
              </span>
            ))}
          </div>
        </div>
        <Link
          href="/live-auctions"
          className="group flex flex-none items-center gap-2 border-l border-line/60 pl-3 text-2xs font-semibold uppercase tracking-eyebrow text-ink-muted transition-colors duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:text-gold-dark md:pl-5"
        >
          View market
          <ArrowRight
            className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-1"
            strokeWidth={2}
          />
        </Link>
      </div>
    </section>
  );
}
