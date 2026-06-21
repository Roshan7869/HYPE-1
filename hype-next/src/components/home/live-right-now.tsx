import Link from "next/link";
import { Radio, ArrowRight, Flame } from "lucide-react";
import { AUCTIONS } from "@/lib/mock-data";
import { formatINR } from "@/lib/utils";
import { SectionReveal } from "@/components/motion";
import { ProductImage } from "@/components/shared/product-image";
import { Timer } from "@/components/shared/timer";
import { getHoverImage } from "@/lib/mock-data";

/**
 * Task 2.1.2 — "Live Right Now" editorial strip.
 * Additive: 4-tile strip showing the hottest live lots sorted by
 * watchers descending. Wired into homepage between MarketGrid and HowItWorks.
 */
export function LiveRightNow() {
  const live = AUCTIONS
    .filter((a) => a.status === "live")
    .sort((a, b) => b.watchers - a.watchers)
    .slice(0, 4);

  if (live.length === 0) return null;

  return (
    <SectionReveal>
      <section className="bg-ink py-20 text-cream-2">
        <div className="wrap">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-gold">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
                </span>
                <Radio className="h-3.5 w-3.5" />
                Live right now
              </p>
              <h2 className="mt-3 font-disp text-3xl font-extrabold leading-[1.05] tracking-tighter text-cream-2 md:text-display">
                The floor is hot.
              </h2>
              <p className="mt-3 max-w-[58ch] text-base leading-relaxed text-cream-2/65">
                {live.length} lots closing in the next few hours. The most-watched ones go first.
              </p>
            </div>
            <Link
              href="/live-auctions"
              className="group hidden items-center gap-1.5 text-sm font-bold uppercase tracking-eyebrow text-gold transition-colors hover:text-gold-light md:inline-flex"
            >
              See all live
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {live.map((a) => {
              const palette = a.palette ?? ["#1a1a1a", "#3a3a3a", "#1a1a1a"];
              const gradient = `linear-gradient(135deg, ${palette[0]} 0%, ${palette[1]} 50%, ${palette[2]} 100%)`;
              return (
                <Link
                  key={a.id}
                  href={`/live-auctions/${a.id}`}
                  className="group block"
                >
                  <ProductImage
                    primaryUrl={a.imageUrl}
                    hoverUrl={a.galleryUrls?.[1] ?? getHoverImage(a)}
                    gradient={gradient}
                    aspect="4/5"
                    className="border border-cream-2/10 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-gold/40 group-hover:shadow-[0_16px_40px_-12px_rgba(0,0,0,0.5)]"
                    bottomGradient={0.55}
                  >
                    <div className="pointer-events-none flex items-start justify-between p-2">
                      <span className="inline-flex items-center gap-1 rounded-full border border-cream-2/30 bg-cream-2/10 px-2 py-0.5 text-2xs font-bold uppercase tracking-eyebrow text-cream-2/85 backdrop-blur-sm">
                        <Flame className="h-2.5 w-2.5 text-gold" />
                        {a.watchers} watching
                      </span>
                    </div>
                    <div className="pointer-events-none flex items-end p-2">
                      <span className="inline-flex items-center gap-1 rounded-full border border-gold/30 bg-gold px-2 py-0.5 text-2xs font-bold uppercase tracking-eyebrow text-ink shadow-sm">
                        <Timer initialSeconds={a.endsIn} className="text-2xs tabular-nums" />
                      </span>
                    </div>
                  </ProductImage>
                  <div className="pt-3.5">
                    <p className="text-2xs font-bold uppercase tracking-eyebrow text-gold">
                      {a.brand}
                    </p>
                    <h3 className="mt-1 line-clamp-2 font-disp text-md leading-tight tracking-tight text-cream-2">
                      {a.name}
                    </h3>
                    <p className="mt-2 font-disp text-lg tabular-nums text-cream-2">
                      {formatINR(a.currentBid)}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </SectionReveal>
  );
}