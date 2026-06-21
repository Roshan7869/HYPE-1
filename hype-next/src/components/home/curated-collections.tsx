import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CURATED_COLLECTIONS, getCollectionLots } from "@/lib/collections";
import { formatINR } from "@/lib/utils";

/**
 * CuratedCollections — 1stDibs "Editor's Picks" pattern.
 *
 * Renders 6 curated collection cards on the homepage. Each card shows the
 * collection label, description, and 3 product thumbnails.
 *
 * Server component — no hooks needed.
 */
export function CuratedCollections() {
  return (
    <section className="bg-cream-3/40 py-16 md:py-20">
      <div className="wrap">
        <div className="mb-10 max-w-2xl">
          <p className="flex items-center gap-2 text-2xs font-semibold uppercase tracking-eyebrow text-gold-dark">
            <span className="h-px w-6 bg-gold" />
            Curated by HYPE
          </p>
          <h2 className="mt-3 font-disp text-[clamp(32px,5vw,56px)] font-normal leading-[0.95] tracking-tighter text-ink">
            Collections worth collecting.
          </h2>
          <p className="mt-3 text-base text-ink-muted">
            Our specialists select the lots worth watching — from grail watches
            to entry-tier sneakers.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CURATED_COLLECTIONS.map((collection) => {
            const lots = getCollectionLots(collection.id).slice(0, 3);
            if (lots.length === 0) return null;

            return (
              <Link
                key={collection.id}
                href={collection.href}
                className="group flex flex-col rounded-xl border border-line/60 bg-cream-2 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-lg"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-disp text-xl font-normal leading-tight tracking-tight text-ink">
                      {collection.label}
                    </h3>
                    <p className="mt-1 text-sm text-ink-muted">
                      {collection.description}
                    </p>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 flex-none text-ink-dim transition-transform duration-200 group-hover:translate-x-1 group-hover:text-gold-dark"
                    strokeWidth={1.8}
                  />
                </div>

                {/* Thumbnails */}
                <div className="mt-4 flex gap-2">
                  {lots.map((lot) => {
                    const palette = lot.palette ?? ["#c4a882", "#8c7356", "#5a4a36"];
                    const gradient = `linear-gradient(135deg, ${palette[0]} 0%, ${palette[1]} 50%, ${palette[2]} 100%)`;
                    return (
                      <div
                        key={lot.id}
                        className="relative h-16 flex-1 overflow-hidden rounded-md"
                        style={{ background: gradient }}
                      >
                        {lot.imageUrl && (
                          <div
                            className="absolute inset-0 bg-cover bg-center"
                            style={{ backgroundImage: `url(${lot.imageUrl})` }}
                          />
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="mt-3 flex items-center justify-between text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
                  <span>{lots.length} lots featured</span>
                  <span>From {formatINR(Math.min(...lots.map((l) => l.currentBid)))}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
