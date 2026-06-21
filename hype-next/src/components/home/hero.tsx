"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Eye,
  Pause,
  Play,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Timer } from "@/components/shared/timer";
import { formatINR, cn } from "@/lib/utils";
import { reduceMotion, ease } from "@/lib/motion";
import { auctionsForCategory } from "@/lib/categories";
import { onCategoryActive } from "@/lib/category-events";
import { getHoverImage } from "@/lib/mock-data";
import { ProductImage } from "@/components/shared/product-image";
import type { Auction } from "@/types/auction";

interface HeroProps {
  /** Fallback live auctions used only if the active category has no lots. */
  auctions: Auction[];
}

const AUTOPLAY_MS = 5000;

/**
 * Hero — full-viewport editorial layout driven by the CategoryNavBar.
 *
 * Round-2 agentation redesign. The layout splits into three regions:
 *   - TOP EDGE (border line): the "Bid. Win. Repeat." brand line + tagline +
 *     description, pushed to the screen's top border (no longer the focal point).
 *   - CENTRE: a products billboard carousel — the active category's best
 *     product shown as a large image with the product NAME overlaid on the
 *     image. This "follows the hover motion of categories": the bar broadcasts
 *     the centered/hovered category (`hype:category-active`), and the carousel
 *     swaps to that category's hottest live lots, cycling continuously as each
 *     category rotates through the bar's centre.
 *   - RIGHT SIDE (aside): the live-auction lot details (current bid, timer,
 *     Place Bid, watchers) for the product currently in the centre billboard.
 *
 * The product name appears both overlaid on the centre image (cinematic) and in
 * the aside details panel. Controls (dots / counter / play-pause / prev-next)
 * remain at the bottom and now cycle products within the active category.
 */
export function Hero({ auctions }: HeroProps) {
  const [category, setCategory] = useState("Sneakers");
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);

  // Follow the category nav bar's motion — swap the centre carousel to the
  // category currently centered/hovered in the bar.
  useEffect(() => {
    return onCategoryActive((label) => {
      if (label) setCategory(label);
    });
  }, []);

  // Active category's best products: live first (hottest by watchers), then
  // any-status fallback so the carousel is never empty. Fall back to the
  // passed-in live auctions only if the category has no lots at all.
  const slides = useMemo<Auction[]>(() => {
    const inCat = auctionsForCategory(category);
    if (inCat.length > 0) {
      const live = inCat
        .filter((a) => a.status === "live")
        .sort((a, b) => b.watchers - a.watchers);
      const list = live.length ? live : [...inCat].sort((a, b) => b.watchers - a.watchers);
      return list.slice(0, 6);
    }
    return auctions.slice(0, 6);
  }, [category, auctions]);

  // Reset to the first product whenever the category (and thus the slide set) changes.
  useEffect(() => {
    setActive(0);
  }, [category]);

  const goTo = useCallback(
    (i: number) => setActive(((i % slides.length) + slides.length) % slides.length),
    [slides.length],
  );
  const next = useCallback(() => goTo(active + 1), [active, goTo]);
  const prev = useCallback(() => goTo(active - 1), [active, goTo]);

  // Autoplay — cycles products within the active category. Pauses on hover.
  useEffect(() => {
    if (paused || hovered || slides.length <= 1) return;
    const id = setInterval(() => setActive((a) => (a + 1) % slides.length), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused, hovered, slides.length]);

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  if (slides.length === 0) {
    return (
      <section className="relative min-h-[60dvh] bg-sand-hero">
        <div className="wrap flex min-h-[60dvh] items-center justify-center">
          <p className="text-ink-muted">No live auctions at the moment.</p>
        </div>
      </section>
    );
  }

  // Safe active index during render — `active` is reset to 0 in an effect that
  // runs AFTER render, so when a category change shrinks `slides` there's one
  // render where `active` exceeds the new length. Modulo wraps it so
  // `slides[active]` is never out of range (no reliance on the post-render reset).
  const safeActive = slides.length ? active % slides.length : 0;
  const current = slides[safeActive];
  const padded = (n: number) => String(n).padStart(2, "0");

  return (
    <section
      className="relative min-h-[100dvh] overflow-hidden bg-sand-hero"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-roledescription="carousel"
      aria-label={`Featured ${category} live auctions`}
    >
      {/* Ambient full-bleed tint from the active product's palette */}
      <AmbientTint auction={current} />

      {/* CENTRE — product billboard carousel (image + overlaid name) */}
      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-5">
        <AnimatePresence initial={false}>
          <CenterBillboard key={current.id} auction={current} />
        </AnimatePresence>
      </div>

      {/* TOP EDGE — brand line at the screen border */}
      <BrandBlock category={category} liveCount={slides.length} />

      {/* RIGHT SIDE — live-auction lot details */}
      <div className="pointer-events-none absolute right-0 top-1/2 z-30 hidden -translate-y-1/2 px-5 lg:block xl:px-12">
        <LotPanel auction={current} />
      </div>

      {/* Controls layer */}
      <div className="pointer-events-none absolute inset-0 z-40">
        {/* Bottom-left: dot pagination + counter + play/pause */}
        <div className="absolute inset-x-0 bottom-6 z-40 lg:bottom-10">
          <div className="wrap pointer-events-auto flex items-center gap-4">
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Product pagination">
              {slides.map((s, i) => (
                <button
                  key={s.id}
                  onClick={() => goTo(i)}
                  role="tab"
                  aria-selected={i === safeActive}
                  aria-label={`Show ${s.name}`}
                  className={cn(
                    "h-[3px] rounded-full transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]",
                    i === safeActive ? "w-10 bg-ink" : "w-3 bg-ink/25 hover:bg-ink/45",
                  )}
                />
              ))}
            </div>

            <span className="font-disp text-sm font-extrabold tracking-button text-ink-dim tabular-nums">
              {padded(safeActive + 1)} <span className="text-ink-dim/50">/ {padded(slides.length)}</span>
            </span>

            {slides.length > 1 && (
              <button
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? "Play slideshow" : "Pause slideshow"}
                className="flex h-7 w-7 items-center justify-center rounded-full border border-ink/20 bg-cream-2/55 text-ink-muted backdrop-blur-md transition-colors hover:border-ink/40 hover:text-ink"
              >
                {paused ? <Play className="h-3 w-3" strokeWidth={2.2} /> : <Pause className="h-3 w-3" strokeWidth={2.2} />}
              </button>
            )}

            <div className="ml-auto hidden items-center gap-3 text-xs font-semibold uppercase tracking-eyebrow text-ink-dim md:flex">
              <span className="font-disp text-base italic text-ink">{category}</span>
              <span className="h-3 w-px bg-ink/20" />
              <span>{slides.length} live lots</span>
            </div>
          </div>
        </div>

        {/* Bottom-right: prev / next arrows */}
        {slides.length > 1 && (
          <div className="absolute bottom-6 right-5 z-40 flex gap-2 lg:bottom-10 lg:right-12">
            <button
              onClick={prev}
              aria-label="Previous product"
              className="group flex h-11 w-11 items-center justify-center rounded-full border-[1.5px] border-ink/30 bg-cream-2/55 text-ink backdrop-blur-md transition-all duration-200 hover:-translate-y-px hover:border-ink hover:bg-ink hover:text-cream-2 active:scale-[0.95]"
            >
              <ChevronLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" strokeWidth={2} />
            </button>
            <button
              onClick={next}
              aria-label="Next product"
              className="group flex h-11 w-11 items-center justify-center rounded-full border-[1.5px] border-ink/30 bg-cream-2/55 text-ink backdrop-blur-md transition-all duration-200 hover:-translate-y-px hover:border-ink hover:bg-ink hover:text-cream-2 active:scale-[0.95]"
            >
              <ChevronRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" strokeWidth={2} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

/* ──────────────── Ambient tint ──────────────── */

function AmbientTint({ auction }: { auction: Auction }) {
  const palette = auction.palette ?? ["#c4a882", "#8c7356", "#5a4a36"];
  const gradient = `linear-gradient(135deg, ${palette[0]} 0%, ${palette[1]} 50%, ${palette[2]} 100%)`;
  return (
    <AnimatePresence initial={false}>
      <motion.div
        key={auction.id}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.22 }}
        exit={{ opacity: 0 }}
        transition={reduceMotion({ duration: 0.8, ease: ease.smooth })}
        className="absolute inset-0 z-0"
        style={{ background: gradient, filter: "saturate(0.9)" }}
        aria-hidden
      />
    </AnimatePresence>
  );
}

/* ──────────────── Centre billboard ──────────────── */

function CenterBillboard({ auction }: { auction: Auction }) {
  const palette = auction.palette ?? ["#c4a882", "#8c7356", "#5a4a36"];
  const gradient = `linear-gradient(135deg, ${palette[0]} 0%, ${palette[1]} 50%, ${palette[2]} 100%)`;
  const hoverUrl = auction.galleryUrls?.[1] ?? getHoverImage(auction);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.02 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.99 }}
      transition={reduceMotion({ duration: 0.7, ease: ease.smooth })}
      className="pointer-events-auto relative w-[min(82vw,520px)] flex-none"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-[0_40px_90px_-40px_rgba(8,7,6,0.55)] ring-1 ring-ink/10">
        {/* Image over palette gradient (image is the real product photo) */}
        <ProductImage
          primaryUrl={auction.imageUrl}
          hoverUrl={hoverUrl}
          gradient={gradient}
          aspect="4/5"
          rounded={false}
          bottomGradient={0.5}
        />

        {/* Product name overlapped over the product image */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] px-6 pb-6 pt-16">
          <span className="inline-flex items-center gap-2 rounded-full bg-ink/55 px-3 py-1 text-2xs font-semibold uppercase tracking-eyebrow text-gold backdrop-blur-md">
            <span className="relative inline-flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold" />
            </span>
            Live
          </span>
          <h2 className="mt-3 font-disp text-[clamp(26px,4.2vw,46px)] font-extrabold uppercase leading-[0.95] tracking-[-0.02em] text-cream-2 drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
            {auction.name}
          </h2>
          <p className="mt-1.5 text-sm font-semibold uppercase tracking-eyebrow text-cream-2/70">
            {auction.brand} · {auction.size} · {auction.condition}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

/* ──────────────── Top-edge brand block ──────────────── */

function BrandBlock({ category, liveCount }: { category: string; liveCount: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={reduceMotion({ duration: 0.6, ease: ease.out, delay: 0.05 })}
      className="pointer-events-auto absolute left-0 right-0 top-0 z-30"
    >
      <div className="wrap flex flex-col gap-3 px-5 pt-6 lg:px-12 lg:pt-10">
        <div className="flex items-end justify-between gap-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-eyebrow text-ink-dim">
              {category} — featured lot
            </span>
            <h1 className="mt-1.5 font-disp text-[clamp(30px,5.4vw,64px)] font-extrabold uppercase leading-[0.86] tracking-[-0.04em] text-ink">
              Bid. Win. Repeat.
            </h1>
            <p className="mt-3 max-w-[420px] text-base leading-[1.5] text-ink-muted">
              India&apos;s first live auction marketplace for hype culture. Authentic
              sneakers, streetwear, watches and collectibles — bid live, win verified.
            </p>
          </div>

          <div className="hidden shrink-0 gap-3 lg:flex">
            <Link
              href="/live-auctions"
              className="group/btn inline-flex h-12 items-center gap-2 rounded-full bg-ink pl-6 pr-1.5 text-xs font-bold uppercase tracking-button text-cream-2 shadow-[0_1px_2px_rgba(8,7,6,0.06)] transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-px hover:shadow-gold active:scale-[0.97]"
            >
              <span>Browse Auctions</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-cream-2/10 transition-all duration-200 group-hover/btn:bg-gold">
                <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
              </span>
            </Link>
            <Link
              href="/sell-with-us"
              className="inline-flex h-12 items-center gap-2 rounded-full border-[1.5px] border-ink bg-cream-2/50 px-6 text-xs font-bold uppercase tracking-button text-ink backdrop-blur-sm transition-all duration-200 hover:bg-cream-2/80"
            >
              Sell With Us
            </Link>
          </div>
        </div>

        <span className="text-xs font-semibold uppercase tracking-eyebrow text-ink-dim/70">
          {liveCount} live lots in {category}
        </span>
      </div>
    </motion.div>
  );
}

/* ──────────────── Right-side lot panel ──────────────── */

function LotPanel({ auction }: { auction: Auction }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={reduceMotion({ duration: 0.6, ease: ease.out, delay: 0.15 })}
      className="pointer-events-auto w-full max-w-[360px] rounded-2xl border border-ink/10 bg-cream-2/70 p-6 text-left backdrop-blur-md"
    >
      <span className="inline-flex items-center gap-2 rounded-full bg-white/55 px-3 py-1.5 text-xs font-semibold uppercase tracking-eyebrow text-ink-muted backdrop-blur-md">
        <span className="relative inline-flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-hype-red opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-hype-red" />
        </span>
        Live Auction
      </span>

      <h3 className="mt-3.5 font-disp text-2xl font-extrabold uppercase leading-[0.98] tracking-[-0.02em] text-ink">
        {auction.name}
      </h3>

      <div className="mt-5 text-2xs font-bold uppercase tracking-eyebrow text-ink-dim">
        Current Bid
      </div>
      <div className="mt-1 flex items-start gap-2">
        <b className="font-disp text-display-sm font-extrabold leading-none tracking-[-0.02em] text-ink tabular-nums">
          {formatINR(auction.currentBid)}
        </b>
        <ArrowUpRight className="mt-2 h-5 w-5 text-ink" strokeWidth={2} />
      </div>
      <div className="mt-0.5 text-base font-bold text-[#8a6a2a]">
        + {formatINR(auction.minIncrement)} min increment
      </div>

      <div className="mt-5">
        <div className="text-2xs font-bold uppercase tracking-eyebrow text-ink-dim">Ends In</div>
        <div className="mt-1.5 font-disp text-headline font-extrabold leading-none tracking-[-0.01em] text-ink">
          <Timer initialSeconds={auction.endsIn} variant="hero" />
        </div>
        <div className="mt-1 flex gap-9 text-2xs font-bold uppercase tracking-eyebrow text-ink-dim">
          <span>HR</span>
          <span>MIN</span>
          <span>SEC</span>
        </div>
      </div>

      <div className="mt-6 flex items-center gap-3">
        <Link
          href={`/live-auctions/${auction.id}`}
          className="group/btn inline-flex h-12 flex-1 items-center gap-2 rounded-full bg-ink pl-5 pr-1.5 text-xs font-bold uppercase tracking-button text-cream-2 shadow-[0_1px_2px_rgba(8,7,6,0.06)] transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-px hover:shadow-gold active:scale-[0.97]"
        >
          <span>Place Bid</span>
          <span className="ml-auto flex h-9 w-9 items-center justify-center rounded-full bg-cream-2/10 transition-all duration-200 group-hover/btn:bg-gold">
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
          </span>
        </Link>
        <button
          aria-label="Save to watchlist"
          className="flex h-12 w-12 flex-none items-center justify-center rounded-[13px] border-[1.5px] border-ink bg-white/60 text-ink backdrop-blur-md transition-all duration-200 hover:-translate-y-px hover:bg-ink hover:text-cream-2 active:scale-[0.97]"
        >
          <Bookmark className="h-5 w-5" strokeWidth={2} />
        </button>
      </div>

      <div className="mt-5 flex items-center gap-2 text-sm text-ink-muted">
        <Eye className="h-3.5 w-3.5" strokeWidth={1.8} />
        <span className="tabular-nums">{auction.watchers}</span>
        <span>watching now</span>
      </div>
    </motion.div>
  );
}