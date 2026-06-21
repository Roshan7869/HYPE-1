"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, Eye, Clock, ShieldCheck, Tag, ArrowRight, Check } from "lucide-react";
import { ProductImage } from "@/components/shared/product-image";
import { getHoverImage } from "@/lib/mock-data";
import { formatINR } from "@/lib/utils";
import { fadeUp, ease, reduceMotion } from "@/lib/motion";
import type { Auction } from "@/types/auction";

interface QuickViewProps {
  auction: Auction | null;
  onClose: () => void;
}

/**
 * Task 2.2.3 — Quick view modal.
 * Triggered from shop card "eye" button. Shows essential lot info
 * (image, brand, condition, current bid, retail, last sale, hypeIndex,
 * key tags, condition notes) and a "View full lot" link to the PDP.
 * Pure additive — sits on top of the existing shop card.
 */
export function QuickView({ auction, onClose }: QuickViewProps) {
  return (
    <AnimatePresence initial={false}>
      {auction && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={reduceMotion({ duration: 0.2 })}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/60 px-4 py-8 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`Quick view · ${auction.name}`}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={reduceMotion({ duration: 0.3, ease })}
            className="grid w-full max-w-[860px] grid-cols-1 overflow-hidden rounded-2xl bg-cream-2 shadow-2xl md:grid-cols-2"
            onClick={(e) => e.stopPropagation()}
          >
            <QuickViewImage auction={auction} />
            <QuickViewBody auction={auction} onClose={onClose} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function QuickViewImage({ auction }: { auction: Auction }) {
  const palette = auction.palette ?? ["#1a1a1a", "#3a3a3a", "#1a1a1a"];
  const gradient = `linear-gradient(135deg, ${palette[0]} 0%, ${palette[1]} 50%, ${palette[2]} 100%)`;
  const hoverUrl = auction.galleryUrls?.[1] ?? getHoverImage(auction);

  return (
    <div className="relative bg-cream-3 p-8 md:p-10">
      <span className="absolute left-8 top-8 z-10 inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/15 px-2.5 py-1 text-2xs font-bold uppercase tracking-eyebrow text-gold-dark">
        <Eye className="h-3 w-3" strokeWidth={2.2} />
        Quick view
      </span>
      <ProductImage
        primaryUrl={auction.imageUrl}
        hoverUrl={hoverUrl}
        gradient={gradient}
        aspect="1/1"
        className="rounded-xl"
        bottomGradient={0.4}
      >
        {auction.image && (
          <div className="pointer-events-none flex items-end p-2">
            <span className="rounded-md bg-cream-2/85 px-2 py-0.5 font-disp text-2xs tracking-wider text-ink shadow-sm backdrop-blur-sm">
              {auction.image}
            </span>
          </div>
        )}
      </ProductImage>
    </div>
  );
}

function QuickViewBody({
  auction,
  onClose,
}: {
  auction: Auction;
  onClose: () => void;
}) {
  return (
    <div className="relative flex flex-col p-8 md:p-10">
      <button
        onClick={onClose}
        aria-label="Close quick view"
        className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-line/60 text-muted transition-colors hover:border-ink/30 hover:text-ink"
      >
        <X className="h-4 w-4" strokeWidth={1.6} />
      </button>

      <motion.div variants={fadeUp} initial="hidden" animate="show">
        <p className="text-2xs font-bold uppercase tracking-eyebrow text-gold-dark">
          {auction.brand} · Lot {auction.lotNumber}
        </p>
        <h2 className="mt-2 font-disp text-hero font-extrabold leading-tight tracking-tighter text-ink">
          {auction.name}
        </h2>
        {auction.colorway && (
          <p className="mt-1 text-sm italic text-muted">{auction.colorway}</p>
        )}

        {/* Meta pills */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          <span className="rounded-full border border-line/60 bg-cream-2 px-3 py-1 text-2xs font-bold uppercase tracking-eyebrow text-ink-muted">
            {auction.condition}
          </span>
          <span className="rounded-full border border-line/60 bg-cream-2 px-3 py-1 text-2xs font-bold uppercase tracking-eyebrow text-ink-muted">
            Size {auction.size}
          </span>
          {auction.region && (
            <span className="rounded-full border border-line/60 bg-cream-2 px-3 py-1 text-2xs font-bold uppercase tracking-eyebrow text-ink-muted">
              Ships from {auction.region}
            </span>
          )}
          {auction.verified && (
            <span className="inline-flex items-center gap-1 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-2xs font-bold uppercase tracking-eyebrow text-gold-dark">
              <ShieldCheck className="h-3 w-3" strokeWidth={2.2} />
              Verified
            </span>
          )}
        </div>

        {/* Price block */}
        <div className="mt-6 rounded-xl border border-line/40 bg-cream-3 p-5">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-2xs font-bold uppercase tracking-eyebrow text-ink-dim">
                Current bid
              </p>
              <p className="mt-1 font-disp text-2xl font-extrabold leading-none tracking-tight text-ink tabular-nums">
                {formatINR(auction.currentBid)}
              </p>
            </div>
            {auction.status === "live" && (
              <div className="text-right">
                <p className="text-2xs font-bold uppercase tracking-eyebrow text-ink-dim">
                  Ends in
                </p>
                <p className="mt-1 inline-flex items-center gap-1 font-disp text-lg font-normal text-gold-dark">
                  <Clock className="h-3.5 w-3.5" />
                  {Math.floor(auction.endsIn / 60)}h {auction.endsIn % 60}m
                </p>
              </div>
            )}
          </div>
          <div className="mt-4 flex items-center gap-4 text-xs tabular-nums text-ink-dim">
            {auction.retail && auction.retail > 0 && (
              <span className="line-through">Retail {formatINR(auction.retail)}</span>
            )}
            {auction.lastSale && auction.lastSale > 0 && (
              <span>Last sale {formatINR(auction.lastSale)}</span>
            )}
          </div>
        </div>

        {/* Hype + condition notes */}
        {auction.hypeIndex && (
          <div className="mt-4 flex items-center gap-2">
            <Tag className="h-3.5 w-3.5 text-ink-dim" strokeWidth={1.6} />
            <span className="text-xs font-bold uppercase tracking-eyebrow text-ink-muted">
              Hype · {auction.hypeIndex}
            </span>
            {auction.bidHistory && auction.bidHistory.length > 0 && (
              <>
                <span className="h-2 w-px bg-line" />
                <span className="text-xs font-bold uppercase tracking-eyebrow text-ink-muted">
                  {auction.bidHistory.length} bids
                </span>
              </>
            )}
          </div>
        )}

        {/* Tags */}
        {auction.tags && auction.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {auction.tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-line/40 bg-cream-2 px-2 py-1 text-2xs font-semibold text-ink-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Verified note */}
        <div className="mt-5 flex items-start gap-2 rounded-lg border border-emerald-600/20 bg-emerald-50 p-3">
          <Check className="mt-0.5 h-3.5 w-3.5 flex-none text-emerald-700" strokeWidth={2.4} />
          <p className="text-xs leading-snug text-emerald-800">
            Authenticated by HYPE specialists. 7-day returns if not as described.
          </p>
        </div>

        {/* CTA */}
        <Link
          href={`/live-auctions/${auction.id}`}
          onClick={onClose}
          className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-ink text-sm font-bold uppercase tracking-button text-cream-2 transition-all hover:-translate-y-[1px] hover:shadow-gold active:scale-[0.97]"
        >
          View full lot
          <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
        </Link>
      </motion.div>
    </div>
  );
}