"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Clock, ChevronRight } from "lucide-react";
import { cn, formatINR } from "@/lib/utils";
import { readRecent, type RecentItem } from "@/lib/recently-viewed";

// Re-export for backwards compatibility with existing imports.
// New code should import pushRecent directly from "@/lib/recently-viewed"
// (server-safe) rather than from this client component.
export { pushRecent } from "@/lib/recently-viewed";

interface RecentlyViewedProps {
  /** Maximum tiles to show. Default 4. */
  max?: number;
  /** Slug to exclude (e.g. the current lot on PDP). */
  excludeSlug?: string;
  /** ClassName for the outer wrapper. */
  className?: string;
}

/**
 * Recently viewed items. Persists to localStorage under `hype:recently-viewed`.
 * Uses `pushRecent()` from `@/lib/recently-viewed` to record a view — call it
 * from PDP mount. Renders nothing if there are no items in storage.
 */
export function RecentlyViewed({ max = 4, excludeSlug, className }: RecentlyViewedProps) {
  const [items, setItems] = useState<RecentItem[]>([]);

  useEffect(() => {
    try {
      const parsed = readRecent();
      const filtered = parsed
        .filter((i) => i.slug !== excludeSlug)
        .sort((a, b) => b.viewedAt - a.viewedAt)
        .slice(0, max);
      setItems(filtered);
    } catch {
      // localStorage may be unavailable (private mode) — fail silently
    }
  }, [excludeSlug, max]);

  if (items.length === 0) return null;

  return (
    <section className={cn("mt-16", className)}>
      <div className="mb-5 flex items-end justify-between">
        <div>
          <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-muted">
            <Clock className="h-3 w-3" />
            Recently viewed
          </p>
          <h2 className="mt-1 font-disp text-hero font-extrabold tracking-tighter text-ink">
            Pick up where you left off
          </h2>
        </div>
        <Link
          href="/shop"
          className="hidden items-center gap-1 text-sm font-semibold text-gold-dark hover:underline sm:inline-flex"
        >
          Browse all
          <ChevronRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
        {items.map((it, i) => (
          <motion.div
            key={it.slug}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.04 }}
          >
            <Link
              href={`/live-auctions/${it.slug}`}
              className="group block overflow-hidden rounded-xl border border-line/60 bg-white transition-all hover:border-ink hover:shadow-sm"
            >
              <div
                className={cn(
                  "flex aspect-[4/3] items-center justify-center bg-gradient-to-br text-4xl",
                  it.hue,
                )}
                aria-hidden
              >
                {it.emoji}
              </div>
              <div className="p-3">
                <p className="text-2xs font-bold uppercase tracking-eyebrow text-muted">
                  {it.brand}
                </p>
                <p className="mt-1 line-clamp-2 text-sm font-semibold leading-snug text-ink group-hover:underline">
                  {it.name}
                </p>
                <p className="mt-1.5 text-sm font-bold text-ink">
                  {formatINR(it.price)}
                </p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

