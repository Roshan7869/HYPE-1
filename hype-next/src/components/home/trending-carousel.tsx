"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Eye,
  ArrowLeft,
  ArrowRight,
  Gavel,
  TrendingUp,
  ChevronRight,
} from "lucide-react";
import type { Auction } from "@/types/auction";
import { Timer } from "@/components/shared/timer";
import { LiveBadge } from "@/components/shared/live-badge";
import { ProductImage } from "@/components/shared/product-image";
import { formatINR, cn } from "@/lib/utils";
import { getHoverImage } from "@/lib/mock-data";
import { fadeUpSmall } from "@/lib/motion";

interface TrendingCarouselProps {
  auctions: Auction[];
}

export function TrendingCarousel({ auctions }: TrendingCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  // Filter to only live, premium/hot lots
  const items = auctions
    .filter((a) => a.status === "live")
    .filter((a) => a.hypeIndex === "Premium" || a.hypeIndex === "Hot")
    .slice(0, 8);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 8);

    // Determine active card index based on scroll position
    const cardWidth = el.scrollWidth / items.length;
    const idx = Math.round(el.scrollLeft / cardWidth);
    setActiveIndex(Math.min(Math.max(idx, 0), items.length - 1));
  }, [items.length]);

  const scrollBy = useCallback((delta: number) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: delta, behavior: "smooth" });
  }, []);

  const scrollToIndex = useCallback((i: number) => {
    const el = trackRef.current;
    if (!el) return;
    const cardWidth = el.scrollWidth / items.length;
    el.scrollTo({ left: cardWidth * i, behavior: "smooth" });
  }, [items.length]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    updateScrollState();
    el.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      el.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [items.length, updateScrollState]);

  // Auto-advance every 6s, pause on hover
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      const el = trackRef.current;
      if (!el) return;
      const next = activeIndex + 1 >= items.length ? 0 : activeIndex + 1;
      scrollToIndex(next);
    }, 6000);
    return () => clearInterval(t);
  }, [paused, activeIndex, items.length, scrollToIndex]);

  return (
    <section
      className="bg-grain-dark relative overflow-hidden bg-ink py-12 text-cream-2 md:py-16 lg:py-20"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="wrap relative">
        {/* Section header */}
        <div className="mb-6 flex flex-col items-start gap-4 md:mb-10 md:flex-row md:items-end md:justify-between md:gap-5">
          <div>
            <span className="inline-flex items-center gap-2 text-2xs font-semibold uppercase tracking-eyebrow text-gold-light">
              <TrendingUp className="h-3 w-3" />
              The Floor · Trending now
            </span>
            <h2 className="mt-2 font-disp text-[clamp(32px,5vw,56px)] font-normal leading-[0.95] tracking-tighter md:mt-3">
              Hot lots closing today.
            </h2>
            <p className="mt-2 hidden max-w-[48ch] text-base leading-relaxed text-cream-2/55 md:mt-3 md:block">
              Real-time bidding on hand-authenticated pieces. Highest bid at
              the hammer takes the lot.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/live-auctions"
              className="group inline-flex items-center gap-2 text-2xs font-semibold uppercase tracking-eyebrow text-cream-2/70 transition-colors duration-200 hover:text-gold-light"
            >
              View all live
              <ChevronRight
                className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5"
                strokeWidth={2.2}
              />
            </Link>
            <div className="ml-3 hidden items-center gap-1 md:flex">
              <button
                onClick={() => scrollBy(-460)}
                disabled={!canScrollLeft}
                aria-label="Previous"
                className="group flex h-10 w-10 items-center justify-center rounded-full border border-line-light/30 text-cream-2/55 transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-line-light-strong hover:text-cream-2 hover:-translate-y-[1px] disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:translate-y-0 active:scale-[0.95]"
              >
                <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
              </button>
              <button
                onClick={() => scrollBy(460)}
                disabled={!canScrollRight}
                aria-label="Next"
                className="group flex h-10 w-10 items-center justify-center rounded-full border border-line-light/30 text-cream-2/55 transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-line-light-strong hover:text-cream-2 hover:-translate-y-[1px] disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:translate-y-0 active:scale-[0.95]"
              >
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Carousel track */}
        <div
          ref={trackRef}
          className="scrollbar-hide -mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-6 pb-4 md:gap-5"
        >
          {items.map((a, i) => (
            <CarouselCard key={a.id} auction={a} index={i} />
          ))}
        </div>

        {/* Pagination dots */}
        <div className="mt-6 flex items-center justify-center gap-2 md:mt-8">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollToIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={cn(
                "h-1 rounded-full transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]",
                activeIndex === i
                  ? "w-8 bg-gold"
                  : "w-3 bg-cream-2/20 hover:bg-cream-2/40",
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function CarouselCard({ auction, index }: { auction: Auction; index: number }) {
  const palette = auction.palette ?? ["#1a1a1a", "#3a3a3a", "#1a1a1a"];
  const gradient = `linear-gradient(135deg, ${palette[0]} 0%, ${palette[1]} 50%, ${palette[2]} 100%)`;
  const hoverUrl = auction.galleryUrls?.[1] ?? getHoverImage(auction);

  return (
    <motion.div
      variants={fadeUpSmall}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: index * 0.05 }}
      className="w-[300px] flex-none snap-start sm:w-[360px] md:w-[420px] lg:w-[460px]"
    >
      <Link
        href={`/live-auctions/${auction.id}`}
        className="group block h-full"
      >
        <article className="relative flex h-full flex-col overflow-hidden rounded-md border border-line-light/20 bg-ink-soft transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-1 hover:border-gold/40 hover:shadow-[0_24px_60px_-12px_rgba(192,154,78,0.18)]">
          {/* Image with Gucci-style crossfade */}
          <ProductImage
            primaryUrl={auction.imageUrl}
            hoverUrl={hoverUrl}
            gradient={gradient}
            aspect="4/3"
            className="flex-none border-b border-line-light/10"
            bottomGradient={0.6}
            overlay={
              <>
                <div className="pointer-events-none flex items-start justify-between">
                  <div className="flex flex-col items-start gap-2">
                    <LiveBadge size="md" />
                    {auction.colorway && (
                      <span className="rounded-full border border-cream-2/30 bg-cream-2/15 px-2.5 py-1 text-2xs font-semibold uppercase tracking-eyebrow text-cream-2/85 backdrop-blur-sm">
                        {auction.colorway}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-col items-end gap-1.5">
                    {auction.hypeIndex === "Premium" && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-gold/50 bg-gold/15 px-2 py-0.5 text-2xs font-bold uppercase tracking-eyebrow text-gold-light backdrop-blur-sm">
                        <Gavel className="h-2.5 w-2.5" />
                        Trophy
                      </span>
                    )}
                    <span className="rounded-full border border-cream-2/20 bg-cream-2/10 px-2.5 py-1 text-2xs font-semibold uppercase tracking-eyebrow text-cream-2/85 backdrop-blur-sm">
                      Lot {auction.lotNumber}
                    </span>
                  </div>
                </div>
                <div className="pointer-events-none flex items-end justify-between">
                  {auction.image && (
                    <span className="rounded-md bg-cream-2/15 px-2.5 py-1 font-disp text-base font-normal tracking-wider text-cream-2/85 backdrop-blur-sm">
                      {auction.image}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-cream-2/20 bg-cream-2/10 px-2.5 py-1 text-2xs font-semibold uppercase tracking-eyebrow text-cream-2/85 backdrop-blur-sm">
                    <Eye className="h-2.5 w-2.5" />
                    {auction.watchers}
                  </span>
                </div>
              </>
            }
          />

          {/* Content */}
          <div className="flex flex-1 flex-col justify-between p-5">
            <div>
              <div className="text-2xs font-semibold uppercase tracking-eyebrow text-cream-2/40">
                {auction.brand} · {auction.releaseYear ?? auction.category}
              </div>
              <h3 className="mt-2 line-clamp-2 font-disp text-lg leading-[1.1] tracking-tight text-cream-2 transition-colors group-hover:text-cream-2">
                {auction.name}
              </h3>
              {auction.description && (
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-cream-2/55">
                  {auction.description}
                </p>
              )}
            </div>

            <div className="mt-5 border-t border-line-light/20 pt-4">
              <div className="flex items-end justify-between">
                <div>
                  <div className="text-2xs font-semibold uppercase tracking-eyebrow text-cream-2/40">
                    Current bid
                  </div>
                  <div className="mt-1 font-disp text-xl font-normal leading-none tracking-tight text-cream-2 tabular-nums">
                    {formatINR(auction.currentBid)}
                  </div>
                  <div className="mt-1 text-2xs font-semibold uppercase tracking-eyebrow text-gold-light">
                    +{formatINR(auction.minIncrement)} min
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xs font-semibold uppercase tracking-eyebrow text-cream-2/40">
                    Closes in
                  </div>
                  <div className="mt-1 font-disp text-md font-normal leading-none tracking-tight text-cream-2 tabular-nums">
                    <Timer initialSeconds={auction.endsIn} variant="card" />
                  </div>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2">
                <span className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-full bg-cream-2 px-4 text-2xs font-semibold uppercase tracking-button text-ink transition-all duration-200 group-hover:bg-gold group-hover:text-ink">
                  <Gavel className="h-3 w-3" />
                  Place bid
                </span>
                <span className="inline-flex h-9 items-center justify-center rounded-full border border-line-light/30 px-4 text-2xs font-semibold uppercase tracking-button text-cream-2/65 transition-all duration-200 group-hover:border-cream-2/60 group-hover:text-cream-2">
                  View lot
                </span>
              </div>
            </div>
          </div>
        </article>
      </Link>
    </motion.div>
  );
}
