"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { editorialReveal, reduceMotion, ease, dur } from "@/lib/motion";
import { cn, formatINR } from "@/lib/utils";
import { auctionsForCategory } from "@/lib/categories";
import { onCategoryActive } from "@/lib/category-events";
import { AUCTIONS } from "@/lib/mock-data";
import type { Auction } from "@/types/auction";

/**
 * StoryCarousel — Christie's pattern, now category-reactive.
 *
 * Round-4 Agentation feedback: the billboard should follow the moving
 * CategoryNavBar. When the bar centers a category, this carousel swaps to
 * that category's top products. The implementation mirrors `Hero` verbatim:
 *
 *   - Subscribe to `hype:category-active` (same bus CategoryNavBar writes to).
 *   - Derive slides from `auctionsForCategory(label)` — handle the
 *     `Apparel → Streetwear` and `Limited Drops → Sneakers` aliases.
 *   - Live lots first (sorted by `watchers` desc), any-status fallback, then
 *     a global top-6-live fallback so the billboard is never blank.
 *   - Cap at 6 slides; reset `active` to 0 whenever the category changes.
 *
 * Layout, font sizes, motion timings, autoplay, and pause-on-hover are
 * preserved — the user only asked for the content to track the bar.
 */

interface Story {
  id: string;
  eyebrow: string;
  title: string;
  dek: string;
  cta: string;
  href: string;
  imageUrl: string;
  gradient: string;
}

const AUTO_ADVANCE_MS = 8000;
const SLIDE_CAP = 6;

/** Auction → Story projection. Keeps the Story shape stable for AnimatePresence keys. */
function toStory(a: Auction): Story {
  const live = a.status === "live";
  return {
    id: a.id,
    eyebrow: live ? `Live now · ${a.category}` : `Editor's pick · ${a.category}`,
    title: a.name,
    dek: `${a.brand} · ${formatINR(a.currentBid)} · ${a.watchers.toLocaleString("en-IN")} watching`,
    cta: live ? "Bid now" : "View lot",
    href: `/live-auctions/${a.id}`,
    imageUrl: a.imageUrl ?? "",
    gradient: hueToGradient(a.imageHue),
  };
}

/**
 * `imageHue` is stored as a Tailwind gradient-stop string like
 * "from-[#c4a882] via-[#8c7356] to-[#5a4a36]". Extract the hex stops and
 * emit a CSS `linear-gradient`. Falls back to a warm dark gradient when
 * the input doesn't match the expected shape.
 */
function hueToGradient(hue: string): string {
  const stops = Array.from(hue.matchAll(/\[(#[0-9a-f]{3,8})\]/gi), (m) => m[1]);
  return stops.length >= 2
    ? `linear-gradient(135deg, ${stops.join(", ")})`
    : "linear-gradient(135deg, #2a2a2a, #1a1a1a)";
}

export function StoryCarousel() {
  const [category, setCategory] = useState("Sneakers");
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  // Follow the category nav bar's motion. CategoryNavBar dispatches the
  // centered (or hovered) category label; we mirror that in state and let
  // the slides useMemo re-derive the slide set.
  useEffect(() => {
    return onCategoryActive((label) => {
      if (label) setCategory(label);
    });
  }, []);

  // Top-6 of the active category. Live first (sorted by watchers), then any
  // status, then a global live fallback so the billboard is never blank.
  const slides = useMemo<Story[]>(() => {
    const inCat = auctionsForCategory(category);
    let lots: Auction[];
    if (inCat.length > 0) {
      const live = inCat
        .filter((a) => a.status === "live")
        .sort((a, b) => b.watchers - a.watchers);
      lots = live.length ? live : [...inCat].sort((a, b) => b.watchers - a.watchers);
    } else {
      lots = AUCTIONS.filter((a) => a.status === "live").sort(
        (a, b) => b.watchers - a.watchers,
      );
    }
    return lots.slice(0, SLIDE_CAP).map(toStory);
  }, [category]);

  // Reset to the first slide whenever the category (and thus the slide set) changes.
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
    if (paused || slides.length <= 1) return;
    const id = setInterval(() => setActive((a) => (a + 1) % slides.length), AUTO_ADVANCE_MS);
    return () => clearInterval(id);
  }, [paused, slides.length]);

  // Edge case: empty slides (no live auctions across the whole catalog). The
  // demo data is large enough that this should never fire, but mirror Hero's
  // empty-state guard so we never render a broken section.
  if (slides.length === 0) {
    return (
      <section
        className="relative flex min-h-[70vh] items-center justify-center bg-ink"
        aria-label="Stories"
      >
        <p className="text-sm font-semibold uppercase tracking-eyebrow text-cream-2/45">
          Loading stories…
        </p>
      </section>
    );
  }

  // Safe active index during render — `active` is reset to 0 in an effect that
  // runs AFTER render, so when a category change shrinks `slides` there's one
  // render where `active` exceeds the new length. Modulo wraps it.
  const safeActive = active % slides.length;
  const story = slides[safeActive];

  return (
    <section
      className="relative overflow-hidden bg-ink"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Editorial stories"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={story.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={reduceMotion({ duration: dur.base, ease: ease.out })}
          className="relative min-h-[70vh] w-full"
        >
          {/* Background image with gradient overlay */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${story.imageUrl})` }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(10,9,8,0.85) 0%, rgba(10,9,8,0.5) 50%, rgba(10,9,8,0.3) 100%)",
            }}
          />

          {/* Content overlay */}
          <div className="relative flex min-h-[70vh] items-end">
            <div className="wrap pb-16 pt-20">
              <motion.div
                variants={editorialReveal}
                initial="hidden"
                animate="show"
                className="max-w-2xl"
              >
                <span className="inline-flex items-center gap-2 text-2xs font-bold uppercase tracking-eyebrow text-gold-light">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                  {story.eyebrow}
                </span>
                <h2 className="mt-4 font-disp text-[clamp(32px,5vw,56px)] font-normal leading-[0.98] tracking-tighter text-cream-2">
                  {story.title}
                </h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-cream-2/70 md:text-lg">
                  {story.dek}
                </p>
                <Link
                  href={story.href}
                  className="group/story mt-6 inline-flex items-center gap-2.5 rounded-full bg-cream-2 px-6 py-3 text-sm font-bold uppercase tracking-button text-ink transition-all duration-200 hover:bg-gold active:scale-[0.97]"
                >
                  {story.cta}
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover/story:translate-x-0.5 group-hover/story:-translate-y-0.5"
                    strokeWidth={2}
                  />
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Controls — bottom right */}
      <div className="absolute bottom-8 right-6 z-10 flex items-center gap-2 md:right-12">
        <button
          onClick={prev}
          aria-label="Previous story"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-cream-2/20 bg-ink/50 text-cream-2 backdrop-blur-sm transition-all duration-200 hover:border-gold/50 hover:text-gold-light"
        >
          <ChevronLeft className="h-4 w-4" strokeWidth={2} />
        </button>
        <button
          onClick={next}
          aria-label="Next story"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-cream-2/20 bg-ink/50 text-cream-2 backdrop-blur-sm transition-all duration-200 hover:border-gold/50 hover:text-gold-light"
        >
          <ChevronRight className="h-4 w-4" strokeWidth={2} />
        </button>
      </div>

      {/* Dots — bottom left */}
      <div className="absolute bottom-8 left-6 z-10 flex items-center gap-2 md:left-12">
        {slides.map((s, i) => (
          <button
            key={s.id}
            onClick={() => setActive(i)}
            aria-label={`Go to story ${i + 1}`}
            className={cn(
              "h-1.5 rounded-full transition-all duration-300",
              i === safeActive
                ? "w-8 bg-gold"
                : "w-1.5 bg-cream-2/30 hover:bg-cream-2/50",
            )}
          />
        ))}
      </div>
    </section>
  );
}
