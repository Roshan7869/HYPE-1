"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useAnimationFrame, useMotionValue } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CATEGORIES, auctionsForCategory, liveCount } from "@/lib/categories";
import { notifyCategoryActive } from "@/lib/category-events";
import { getHoverImage } from "@/lib/mock-data";
import { ProductImage } from "@/components/shared/product-image";
import { formatINR, cn } from "@/lib/utils";
import { ease, reduceMotion } from "@/lib/motion";
import type { Auction } from "@/types/auction";

/**
 * CategoryNavBar — persistent second row under SiteHeader.
 *
 * Replaces the old homepage CategoriesGrid with a single site-wide (marketplace
 * surface) category nav. Behaviour, per the agentation feedback:
 *   - "all category are present in moving state" — a continuously scrolling
 *     filmstrip of every category (framer-motion rAF offset, seamless loop).
 *   - "always center of category turns" — the tile passing through the bar's
 *     horizontal center is the "active" one (champagne-gold accent + slight
 *     scale); the highlight rotates as the strip moves.
 *   - "hover motion" + "products will be shown in smooth slideshow" — hovering
 *     a tile pauses the scroll, snaps that tile to center, and drops a product
 *     slideshow panel beneath the bar that crossfades through that category's
 *     live auctions (reuses the Hero slide crossfade pattern). Leaving the bar
 *     closes the panel and resumes the marquee.
 *
 * The panel is an overlay (absolute, top-full) so it never pushes page content;
 * idle state keeps it closed so marketplace pages stay clean. If an always-open
 * panel is later wanted, gate the panel on `hovered == null` → active instead.
 *
 * `prefers-reduced-motion` stops the auto-scroll (static, centered row); hover
 * still works.
 *
 * Data + visuals reuse: CATEGORIES/auctionsForCategory/liveCount from
 * `@/lib/categories`, `getHoverImage` + `Auction` palette from mock-data,
 * `ProductImage`, motion helpers `reduceMotion`/`ease` from `@/lib/motion`.
 */

const STRIDE = 156; // tile width (px) — keep in sync with the `w-[156px]` class
const SPEED = 26; // scroll speed (px/sec) — slow, editorial
const PANEL_SLIDE_MS = 3600;

export function CategoryNavBar() {
  const N = CATEGORIES.length;
  const loop = N * STRIDE; // one full set width

  const trackRef = useRef<HTMLDivElement>(null);
  const offset = useRef(0); // mutable px offset, no re-render
  const snapTarget = useRef<number | null>(null);

  const x = useMotionValue(0);
  const [active, setActive] = useState(0); // centered category index (0..N-1)
  const [hovered, setHovered] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const h = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", h);
    return () => mq.removeEventListener("change", h);
  }, []);

  useAnimationFrame((_, delta) => {
    const containerW = trackRef.current?.parentElement?.clientWidth ?? 0;

    if (paused || reduced) {
      // Ease toward the snap target while paused (hover snap-to-center).
      if (snapTarget.current != null) {
        const diff = snapTarget.current - offset.current;
        if (Math.abs(diff) < 0.6) {
          offset.current = snapTarget.current;
          snapTarget.current = null;
        } else {
          offset.current += diff * 0.18;
        }
      }
    } else {
      offset.current = (offset.current + (SPEED * delta) / 1000) % loop;
    }

    x.set(-offset.current);

    // Centered category index — the one "turning" through the middle.
    const raw = Math.round((offset.current + containerW / 2 - STRIDE / 2) / STRIDE);
    const idx = ((raw % N) + N) % N;
    setActive((prev) => (prev === idx ? prev : idx));
  });

  function snapTo(i: number) {
    const containerW = trackRef.current?.parentElement?.clientWidth ?? 0;
    const span = loop;
    let target = i * STRIDE + STRIDE / 2 - containerW / 2;
    target = ((target % span) + span) % span;
    // Pick the equivalent target nearest to the current offset (shortest path).
    const cur = offset.current;
    if (target - cur > span / 2) target -= span;
    if (cur - target > span / 2) target += span;
    snapTarget.current = target;
  }

  function onTileEnter(i: number) {
    setHovered(i);
    setPaused(true);
    snapTo(i);
  }

  function onBarLeave() {
    setHovered(null);
    setPaused(false);
    snapTarget.current = null;
  }

  const activeLabel = hovered != null ? CATEGORIES[hovered].label : CATEGORIES[active].label;

  // Round-2 feedback: broadcast the active (centered/hovered) category so the
  // homepage Hero billboard carousel can follow this motion and show that
  // category's best product in the centre. Fires only when the label changes.
  useEffect(() => {
    notifyCategoryActive(activeLabel);
  }, [activeLabel]);

  return (
    <div className="relative" onMouseLeave={onBarLeave}>
      {/* Filmstrip row */}
      <div
        ref={trackRef}
        className="flex items-center gap-0 overflow-hidden border-b border-line-light/30 bg-ink/95"
      >
        {/* Left edge fade */}
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-16 bg-gradient-to-r from-ink to-transparent" />
        {/* Right edge fade */}
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-16 bg-gradient-to-l from-ink to-transparent" />

        <motion.div className="flex" style={{ x }}>
          {/* Duplicate the set once for a seamless loop */}
          {[0, 1].map((set) =>
            CATEGORIES.map((cat, i) => {
              const Icon = cat.icon;
              const isCenter = (hovered != null ? hovered === i : active === i);
              const live = liveCount(cat.label === "Apparel" ? "Streetwear" : cat.label === "Limited Drops" ? "Sneakers" : cat.label);
              return (
                <Link
                  key={`${set}-${cat.label}`}
                  href={cat.href}
                  onMouseEnter={() => onTileEnter(i)}
                  onClick={onBarLeave}
                  className={cn(
                    "group flex h-11 w-[156px] flex-none items-center justify-center gap-2 text-xs font-semibold uppercase tracking-eyebrow transition-colors duration-200",
                    isCenter ? "text-gold" : "text-cream-2/55 hover:text-cream-2",
                  )}
                >
                  <Icon
                    className={cn(
                      "h-3.5 w-3.5 transition-transform duration-300",
                      isCenter ? "scale-110 text-gold" : "text-cream-2/45 group-hover:text-cream-2/80",
                    )}
                    strokeWidth={1.6}
                  />
                  <span>{cat.label}</span>
                  {live > 0 && (
                    <span className="relative flex h-1 w-1" aria-hidden>
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-60" />
                      <span className="relative inline-flex h-1 w-1 rounded-full bg-gold" />
                    </span>
                  )}
                  {/* Center underline */}
                  <span
                    className={cn(
                      "absolute bottom-0 h-px bg-gold transition-all duration-300 ease-out",
                      isCenter ? "w-8 opacity-100" : "w-0 opacity-0",
                    )}
                  />
                </Link>
              );
            }),
          )}
        </motion.div>
      </div>

      {/* Product slideshow panel — overlay beneath the bar, hover-triggered */}
      <AnimatePresence>
        {hovered != null && <CategorySlideshow key={activeLabel} label={activeLabel} />}
      </AnimatePresence>
    </div>
  );
}

/* ──────────────── Slideshow panel ──────────────── */

function CategorySlideshow({ label }: { label: string }) {
  const products = auctionsForCategory(label).slice(0, 8);
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    if (products.length <= 1) return;
    const id = setInterval(() => setSlide((s) => (s + 1) % products.length), PANEL_SLIDE_MS);
    return () => clearInterval(id);
  }, [products.length]);

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={reduceMotion({ duration: 0.28, ease: ease.out })}
      className="absolute left-0 right-0 top-full z-[60] border-b border-line-light/30 bg-ink shadow-[0_24px_60px_-24px_rgba(0,0,0,0.6)]"
    >
      <div className="wrap flex items-center justify-between py-4">
        <div className="flex items-baseline gap-3">
          <span className="font-disp text-xl font-extrabold uppercase tracking-tighter text-cream-2">
            {label}
          </span>
          <span className="text-xs font-semibold uppercase tracking-eyebrow text-cream-2/45">
            {products.length} live lots
          </span>
        </div>
        <Link
          href={`/shop?cat=${label.toLowerCase()}`}
          className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-eyebrow text-gold-dark transition-colors hover:text-gold"
        >
          Browse {label}
          <ArrowUpRight
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={2}
          />
        </Link>
      </div>

      {products.length === 0 ? (
        <div className="wrap pb-6">
          <p className="text-sm text-cream-2/45">No live auctions in this category right now.</p>
        </div>
      ) : (
        <div className="wrap relative h-[200px] overflow-hidden pb-6">
          <AnimatePresence initial={false}>
            <SlideshowSlide key={products[slide].id} auction={products[slide]} total={products.length} index={slide} />
          </AnimatePresence>
        </div>
      )}
    </motion.div>
  );
}

function SlideshowSlide({
  auction,
  total,
  index,
}: {
  auction: Auction;
  total: number;
  index: number;
}) {
  const palette = auction.palette ?? ["#c4a882", "#8c7356", "#5a4a36"];
  const gradient = `linear-gradient(135deg, ${palette[0]} 0%, ${palette[1]} 50%, ${palette[2]} 100%)`;
  const hoverUrl = auction.galleryUrls?.[1] ?? getHoverImage(auction);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={reduceMotion({ duration: 0.7, ease: ease.smooth })}
      className="absolute inset-0 flex items-stretch gap-6"
    >
      <Link
        href={`/live-auctions/${auction.id}`}
        className="relative h-[176px] w-[140px] flex-none overflow-hidden rounded-md"
      >
        <ProductImage
          primaryUrl={auction.imageUrl}
          hoverUrl={hoverUrl}
          gradient={gradient}
          aspect="140/176"
          rounded={false}
          bottomGradient={0.35}
        />
      </Link>

      <div className="flex flex-col justify-center gap-2 pr-4">
        <span className="inline-flex w-fit items-center gap-2 rounded-full bg-cream-2/10 px-3 py-1 text-2xs font-semibold uppercase tracking-eyebrow text-gold">
          Lot {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
        <h3 className="font-disp text-2xl font-extrabold uppercase leading-[0.98] tracking-tighter text-cream-2">
          {auction.name}
        </h3>
        <p className="text-sm text-cream-2/55">
          {auction.brand} · {auction.size} · {auction.condition}
        </p>
        <div className="mt-1 flex items-center gap-3">
          <span className="font-disp text-xl font-extrabold text-cream-2">
            {formatINR(auction.currentBid)}
          </span>
          <span className="text-xs uppercase tracking-eyebrow text-cream-2/40">current bid</span>
        </div>
        <Link
          href={`/live-auctions/${auction.id}`}
          className="mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-gold px-4 py-2 text-xs font-bold uppercase tracking-button text-ink transition-all duration-200 hover:-translate-y-px hover:bg-gold-light"
        >
          View lot
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
        </Link>
      </div>
    </motion.div>
  );
}