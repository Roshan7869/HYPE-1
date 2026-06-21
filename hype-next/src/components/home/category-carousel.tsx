"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState, useCallback, useEffect } from "react";
import { AUCTIONS } from "@/lib/mock-data";
import { formatINR } from "@/lib/utils";
import { ProductImage } from "@/components/shared/product-image";
import { reduceMotion, ease, dur } from "@/lib/motion";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  { id: "Sneakers", label: "Sneakers", count: 0 },
  { id: "Watches", label: "Watches", count: 0 },
  { id: "Bags", label: "Bags", count: 0 },
  { id: "Art", label: "Art", count: 0 },
  { id: "Jewelry", label: "Jewelry", count: 0 },
  { id: "Streetwear", label: "Streetwear", count: 0 },
  { id: "Accessories", label: "Accessories", count: 0 },
  { id: "Collectibles", label: "Collectibles", count: 0 },
];

export function CategoryCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const counts = CATEGORIES.map((c) => ({
    ...c,
    count: AUCTIONS.filter((a) => a.category === c.id).length,
  }));

  const updateScroll = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 8);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    updateScroll();
    el.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);
    return () => {
      el.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, [updateScroll]);

  const scrollBy = useCallback((delta: number) => {
    trackRef.current?.scrollBy({ left: delta, behavior: "smooth" });
  }, []);

  // Featured lot per category
  const featured = counts.map((c) => ({
    ...c,
    lot: AUCTIONS.find((a) => a.category === c.id && a.status === "live") ?? AUCTIONS.find((a) => a.category === c.id),
  }));

  return (
    <section className="bg-cream-3 py-16 md:py-20">
      <div className="wrap">
        <div className="mb-8 flex items-end justify-between md:mb-10">
          <div>
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-eyebrow text-gold-dark">
              <span className="h-px w-6 bg-gold" />
              Curator&apos;s note · Shop by category
            </p>
            <h2 className="mt-3 font-disp text-[clamp(32px,4vw,48px)] font-normal leading-[1.05] tracking-tighter text-ink">
              Find your next grail.
            </h2>
          </div>
          <div className="hidden items-center gap-2 md:flex">
            <button
              onClick={() => scrollBy(-320)}
              disabled={!canScrollLeft}
              aria-label="Previous categories"
              className={cn(
                "group flex h-10 w-10 items-center justify-center rounded-full border border-line/70 bg-white text-ink transition-all duration-200 hover:border-ink/40 hover:bg-ink hover:text-cream-2",
                !canScrollLeft && "opacity-40",
              )}
            >
              <ChevronLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
            </button>
            <button
              onClick={() => scrollBy(320)}
              disabled={!canScrollRight}
              aria-label="Next categories"
              className={cn(
                "group flex h-10 w-10 items-center justify-center rounded-full border border-line/70 bg-white text-ink transition-all duration-200 hover:border-ink/40 hover:bg-ink hover:text-cream-2",
                !canScrollRight && "opacity-40",
              )}
            >
              <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="scrollbar-hide -mx-6 flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto px-6 pb-4 md:gap-5"
        >
          {featured.map((c, i) => {
            const isFeatured = i === 0;
            return (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={reduceMotion({ duration: dur.base, ease: ease.out, delay: i * 0.08 })}
                className={cn(
                  "flex-none snap-start",
                  isFeatured ? "w-[320px] sm:w-[380px]" : "w-[260px] sm:w-[300px]",
                )}
              >
                <Link href={`/shop?category=${c.id}`} className="group block h-full">
                  <article
                    className={cn(
                      "flex h-full flex-col overflow-hidden rounded-xl border border-line/60 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-lg",
                      isFeatured && "border-gold/30 ring-1 ring-gold/10",
                    )}
                  >
                    <div
                      className={cn(
                        "relative overflow-hidden bg-cream-2",
                        isFeatured ? "aspect-[3/4]" : "aspect-[4/5]",
                      )}
                    >
                      {c.lot ? (
                        <ProductImage
                          primaryUrl={c.lot.imageUrl}
                          hoverUrl={c.lot.galleryUrls?.[1] ?? undefined}
                          gradient={`linear-gradient(135deg, ${(c.lot.palette ?? ["#c4a882", "#8c7356", "#5a4a36"]).join(", ")})`}
                          aspect={isFeatured ? "3/4" : "4/5"}
                          rounded={false}
                          bottomGradient={0.4}
                          className="h-full w-full"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-ink-muted">No lots</div>
                      )}
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-ink/70 to-transparent p-4">
                        <h3
                          className={cn(
                            "font-disp text-cream-2",
                            isFeatured ? "text-2xl" : "text-xl",
                          )}
                        >
                          {c.label}
                        </h3>
                        <p className="text-sm text-cream-2/70">{c.count} lots</p>
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-4">
                      {c.lot && (
                        <div className="flex items-center justify-between gap-3">
                          <div className="min-w-0">
                            <p className="line-clamp-1 text-sm font-semibold text-ink">{c.lot.name}</p>
                            <p className="text-sm text-ink-muted">From {formatINR(c.lot.currentBid)}</p>
                          </div>
                          <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full border border-line/70 text-ink transition-colors group-hover:border-ink/40 group-hover:bg-ink group-hover:text-cream-2">
                            <ArrowRight className="h-3.5 w-3.5" />
                          </span>
                        </div>
                      )}
                    </div>
                  </article>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
