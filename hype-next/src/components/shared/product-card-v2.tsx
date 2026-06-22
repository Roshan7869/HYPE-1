"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import {
  Heart,
  Eye,
  Gavel,
  Check,
  Timer as TimerIcon,
  ArrowUpRight,
  Loader2,
  ShoppingBag,
} from "lucide-react";
import { ProductImage } from "@/components/shared/product-image";
import { LiveBadge } from "@/components/shared/live-badge";
import { Timer } from "@/components/shared/timer";
import { HypeVerified } from "@/components/shared/hype-verified";
import { cn, formatINR } from "@/lib/utils";
import { getHoverImage, getAuctionSlug } from "@/lib/mock-data";
import { fadeUpSmall, reduceMotion } from "@/lib/motion";
import { useWishlistStatus } from "@/hooks/use-wishlist-status";
import { useCardActions } from "@/hooks/use-card-actions";
import type { Auction } from "@/types/auction";

// Lazy-load QuickView modal only when opened (keeps list/grid bundles lean).
const QuickViewModal = dynamic(
  () => import("@/components/shop/quick-view").then((m) => m.QuickView),
  { ssr: false },
);

type ProductCardVariant = "shop-dark" | "auction-light" | "compact";

interface ProductCardV2Props {
  auction: Auction;
  variant?: ProductCardVariant;
  mode?: "buy-now" | "auction";
  /** Optional index for stagger reveal delay. */
  index?: number;
  /** Optional quick-view handler (used in shop grid). */
  onQuickView?: (a: Auction) => void;
  /** When true, render in horizontal list row layout. */
  list?: boolean;
  /** Override the CTA button text (e.g. "View Sale" for sold items). */
  ctaOverride?: string;
  className?: string;
}

export function ProductCardV2({
  auction,
  variant = "auction-light",
  mode = "auction",
  index = 0,
  onQuickView,
  list = false,
  ctaOverride,
  className,
}: ProductCardV2Props) {
  const palette = auction.palette ?? ["#c4a882", "#8c7356", "#5a4a36"];
  const gradient = `linear-gradient(135deg, ${palette[0]} 0%, ${palette[1]} 50%, ${palette[2]} 100%)`;
  const hoverUrl = auction.galleryUrls?.[1] ?? getHoverImage(auction);

  const isDark = variant === "shop-dark";
  const href = mode === "buy-now" ? `/shop/${getAuctionSlug(auction)}` : `/live-auctions/${getAuctionSlug(auction)}`;
  const ctaText = ctaOverride ?? (mode === "buy-now" ? "Add to Bag" : "Place Bid");

  // Wishlist + cart wiring (Task 1 — wire dead buttons)
  const { isSaved, isLoading: wishlistLoading } = useWishlistStatus(auction.id);
  const { toggleWishlist, addToCart, isCartLoading } = useCardActions(auction, isSaved);
  // Self-contained QuickView so the eye button works on every page,
  // not just Shop. Falls back to the optional onQuickView prop when
  // a parent (ShopView) prefers to own the modal state.
  const [internalQV, setInternalQV] = useState<Auction | null>(null);

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onQuickView) onQuickView(auction);
    else setInternalQV(auction);
  };

  const handleHeart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!wishlistLoading) toggleWishlist();
  };

  const handleAddToBag = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isCartLoading) addToCart(1);
  };

  if (list) {
    return (
      <motion.div
        variants={fadeUpSmall}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        transition={reduceMotion({ duration: 0.4, ease: [0.23, 1, 0.32, 1], delay: index * 0.05 })}
      >
        <Link
          href={href}
          className={cn(
            "group flex gap-5 rounded-xl border p-4 transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-[1px] hover:shadow-md",
            isDark
              ? "border-line/20 bg-ink hover:border-gold/40"
              : "border-line/60 bg-cream-2 hover:border-ink/20",
            className,
          )}
        >
          <ProductImage
            primaryUrl={auction.imageUrl}
            hoverUrl={hoverUrl}
            gradient={gradient}
            aspect="1/1"
            className="h-28 w-28 flex-none rounded-lg"
            rounded={false}
            bottomGradient={0.4}
            overlay={
              auction.image ? (
                <div className="pointer-events-none flex h-full items-start p-1.5">
                  <span
                    className={cn(
                      "rounded bg-cream-2/90 px-1.5 py-0.5 font-disp text-2xs font-normal tracking-wider shadow-sm backdrop-blur-sm",
                      isDark ? "text-ink" : "text-ink",
                    )}
                  >
                    {auction.image}
                  </span>
                </div>
              ) : null
            }
          />
          <div className="flex flex-1 flex-col justify-center">
            <div className="flex items-start justify-between">
              <div>
                <h3
                  className={cn(
                    "font-disp text-md leading-tight tracking-tight",
                    isDark ? "text-white" : "text-ink",
                  )}
                >
                  {auction.name}
                </h3>
                <p
                  className={cn(
                    "mt-1 text-2xs font-semibold uppercase tracking-eyebrow",
                    isDark ? "text-cream-2/60" : "text-ink-dim",
                  )}
                >
                  {auction.condition} · {auction.size} · {auction.brand}
                </p>
              </div>
              <div className="text-right">
                <p
                  className={cn(
                    "font-disp text-xl leading-none tracking-tight tabular-nums",
                    isDark ? "text-cream-2" : "text-ink",
                  )}
                >
                  {formatINR(mode === "buy-now" ? (auction.lowestAsk ?? auction.currentBid) : auction.currentBid)}
                </p>
                {auction.status === "live" && (
                  <p
                    className={cn(
                      "mt-1.5 text-2xs font-semibold uppercase tracking-eyebrow",
                      isDark ? "text-gold-light" : "text-gold-dark",
                    )}
                  >
                    <Timer initialSeconds={auction.endsIn} className="text-2xs tabular-nums" /> left
                  </p>
                )}
              </div>
            </div>
            <div
              className={cn(
                "mt-3 flex items-center gap-4 text-2xs uppercase tracking-eyebrow",
                isDark ? "text-cream-2/50" : "text-ink-dim",
              )}
            >
              <span className="flex items-center gap-1.5">
                <Eye className="h-3 w-3" /> {auction.watchers} watching
              </span>
              {auction.verified && (
                <span className={cn("flex items-center gap-1", isDark ? "text-gold-light" : "text-gold-dark")}>
                  <Check className="h-3 w-3" /> Verified
                </span>
              )}
            </div>
          </div>
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={fadeUpSmall}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      transition={reduceMotion({ duration: 0.4, ease: [0.23, 1, 0.32, 1], delay: index * 0.06 })}
      className={className}
    >
      <Link href={href} className="group block">
        <article
          className={cn(
            "relative overflow-hidden rounded-xl border transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-1",
            isDark
              ? "border-white/10 bg-ink hover:border-gold/40 hover:shadow-[0_24px_60px_-12px_rgba(192,154,78,0.18)]"
              : "border-line/60 bg-cream-2 hover:border-gold/40 hover:shadow-lg",
          )}
        >
          <ProductImage
            primaryUrl={auction.imageUrl}
            hoverUrl={hoverUrl}
            gradient={gradient}
            aspect={variant === "compact" ? "1/1" : "4/5"}
            className={cn(
              "w-full",
              isDark ? "border-b border-white/10" : "border-b border-line/40",
            )}
            rounded={false}
            bottomGradient={isDark ? 0.55 : 0.45}
            overlay={
              <>
                <div className="pointer-events-none flex items-start justify-between">
                  <div className="flex flex-col items-start gap-2">
                    {auction.verified && (
                      <HypeVerified
                        lotNumber={auction.lotNumber}
                        size="sm"
                        verified={auction.verified}
                        provenance={
                          auction.authenticator
                            ? `Authenticated · ${auction.authenticator.split("·")[0].trim()}`
                            : auction.seller
                              ? `Authenticated · HYPE`
                              : undefined
                        }
                      />
                    )}
                    {auction.colorway && !isDark && (
                      <span className="rounded-full border border-cream-2/30 bg-cream-2/15 px-2 py-0.5 text-2xs font-semibold uppercase tracking-eyebrow text-cream-2/85 backdrop-blur-sm">
                        {auction.colorway}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-col items-end gap-1.5">
                    {auction.status === "live" && mode === "auction" && (
                      <LiveBadge size="sm" />
                    )}
                    {auction.hypeIndex === "Premium" && (
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-2xs font-bold uppercase tracking-eyebrow backdrop-blur-sm",
                          isDark
                            ? "border-gold/40 bg-gold/15 text-gold-light"
                            : "border-gold/40 bg-gold/15 text-gold-dark",
                        )}
                      >
                        <Gavel className="h-2.5 w-2.5" /> Trophy
                      </span>
                    )}
                  </div>
                </div>

                {!isDark && auction.image && (
                  <div className="pointer-events-none flex items-end">
                    <span className="rounded-md bg-cream-2/85 px-2 py-0.5 font-disp text-2xs font-normal tracking-wider text-ink shadow-sm backdrop-blur-sm">
                      {auction.image}
                    </span>
                  </div>
                )}
              </>
            }
          >
            {/* Hover-revealed action cluster */}
            <div className="absolute bottom-3 right-3 z-[2] flex flex-col items-end gap-1.5 opacity-100 transition-opacity duration-200 hover-only:opacity-0 group-hover:hover-only:opacity-100">
              <button
                aria-label="Quick view"
                onClick={handleQuickView}
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full border shadow-sm backdrop-blur-sm transition-all duration-200 hover:scale-105 active:scale-90",
                  isDark
                    ? "border-line-light/30 bg-ink/80 text-cream-2 hover:border-gold/50 hover:text-gold-light"
                    : "border-line bg-cream-2/95 text-ink-muted hover:border-ink/40 hover:text-ink",
                )}
              >
                <Eye className="h-3.5 w-3.5" strokeWidth={1.6} />
              </button>
              <button
                aria-label={isSaved ? "Remove from wishlist" : "Save to wishlist"}
                onClick={handleHeart}
                disabled={wishlistLoading}
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full border shadow-sm backdrop-blur-sm transition-all duration-200 hover:scale-105 active:scale-90 disabled:opacity-60",
                  isDark
                    ? "border-line-light/30 bg-ink/80 text-cream-2 hover:border-gold/50 hover:text-gold-light"
                    : "border-line bg-cream-2/95 text-ink-muted hover:border-gold/40 hover:text-gold-dark",
                  isSaved && (isDark ? "text-gold-light" : "text-gold-dark"),
                )}
              >
                {wishlistLoading ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" strokeWidth={1.6} />
                ) : (
                  <Heart
                    className="h-3.5 w-3.5"
                    strokeWidth={1.6}
                    fill={isSaved ? "currentColor" : "none"}
                  />
                )}
              </button>
            </div>

            {/* Bottom info strip overlaid on image */}
            <div
              className={cn(
                "pointer-events-none absolute bottom-0 left-0 right-0 z-[1] flex items-center justify-between px-3 py-2.5",
              )}
            >
              {auction.status === "live" && mode === "auction" && (
                <span
                  className={cn(
                    "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-2xs font-semibold uppercase tracking-eyebrow backdrop-blur-sm",
                    isDark
                      ? "border-live/30 bg-live/90 text-white"
                      : "border-live/20 bg-live/85 text-white",
                  )}
                >
                  <TimerIcon className="h-2.5 w-2.5" />
                  <Timer initialSeconds={auction.endsIn} className="text-2xs tabular-nums" />
                </span>
              )}
              {auction.status !== "sold" && (
                <span
                  className={cn(
                    "ml-auto inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-2xs font-semibold uppercase tracking-eyebrow backdrop-blur-sm",
                    isDark
                      ? "border-line-light/30 bg-ink/70 text-cream-2/90"
                      : "border-line/60 bg-cream-2/90 text-ink-muted",
                  )}
                >
                  <Eye className="h-2.5 w-2.5" /> {auction.watchers}
                </span>
              )}
            </div>
          </ProductImage>

          {/* Body */}
          <div className={cn("p-4", variant === "compact" && "p-3")}>
            <div
              className={cn(
                "line-clamp-1 font-disp text-base leading-tight tracking-tight transition-colors",
                isDark ? "text-white" : "text-ink",
              )}
            >
              {auction.name}
            </div>
            <div
              className={cn(
                "mt-1 flex items-center justify-between text-2xs font-semibold uppercase tracking-eyebrow",
                isDark ? "text-cream-2/55" : "text-ink-dim",
              )}
            >
              <span>
                {auction.condition} · {auction.size}
              </span>
              <span>{auction.brand}</span>
            </div>

            <div className="mt-3 flex items-baseline gap-2">
              <span
                className={cn(
                  "font-disp text-lg leading-none tracking-tight tabular-nums",
                  isDark ? "text-cream-2" : "text-ink",
                )}
              >
                {formatINR(mode === "buy-now" ? (auction.lowestAsk ?? auction.currentBid) : auction.currentBid)}
              </span>
              {auction.status === "live" && mode === "auction" && (
                <span
                  className={cn(
                    "text-2xs font-semibold uppercase tracking-eyebrow",
                    isDark ? "text-live" : "text-live",
                  )}
                >
                  · Live
                </span>
              )}
            </div>

            <div
              className={cn(
                "mt-1.5 flex items-center gap-2 text-2xs tabular-nums",
                isDark ? "text-cream-2/45" : "text-ink-dim",
              )}
            >
              {auction.retail && (mode === "buy-now" ? (auction.lowestAsk ?? auction.currentBid) : auction.currentBid) > auction.retail && (
                <span className="line-through decoration-white/30">Retail {formatINR(auction.retail)}</span>
              )}
              {auction.lastSale && auction.lastSale !== (mode === "buy-now" ? (auction.lowestAsk ?? auction.currentBid) : auction.currentBid) && (
                <>
                  {auction.retail && (mode === "buy-now" ? (auction.lowestAsk ?? auction.currentBid) : auction.currentBid) > auction.retail && (
                    <span className={cn("h-2 w-px", isDark ? "bg-white/20" : "bg-line")} />
                  )}
                  <span>Last sale {formatINR(auction.lastSale)}</span>
                </>
              )}
            </div>

            {/* Hover-revealed desktop CTA strip — buy-now mutates cart, auction navigates to PDP */}
            <div
              className={cn(
                "mt-3 overflow-hidden transition-all duration-200 hover-only:h-0 hover-only:opacity-0 group-hover:hover-only:h-auto group-hover:hover-only:opacity-100",
                isDark ? "text-cream-2" : "text-ink",
              )}
            >
              {mode === "buy-now" ? (
                <button
                  onClick={handleAddToBag}
                  disabled={isCartLoading}
                  aria-label={`Add ${auction.name} to bag`}
                  className={cn(
                    "flex h-9 w-full items-center justify-center gap-1.5 rounded-full text-2xs font-semibold uppercase tracking-button transition-colors disabled:opacity-60",
                    isDark
                      ? "bg-cream-2 text-ink hover:bg-gold"
                      : "bg-ink text-cream-2 hover:bg-gold hover:text-ink",
                  )}
                >
                  {isCartLoading ? (
                    <>
                      <Loader2 className="h-3 w-3 animate-spin" /> Adding…
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="h-3 w-3" /> {ctaText}
                    </>
                  )}
                </button>
              ) : (
                <span
                  className={cn(
                    "flex h-9 items-center justify-center gap-1.5 rounded-full text-2xs font-semibold uppercase tracking-button transition-colors",
                    isDark
                      ? "bg-cream-2 text-ink hover:bg-gold"
                      : "bg-ink text-cream-2 hover:bg-gold hover:text-ink",
                  )}
                >
                  {ctaText}
                  <ArrowUpRight className="h-3 w-3" />
                </span>
              )}
            </div>
          </div>
        </article>
      </Link>

      {/* Self-contained QuickView — rendered when no parent onQuickView prop is passed.
          Lazy-loaded so it adds zero cost to list/grid bundles until opened. */}
      {internalQV && (
        <QuickViewModal auction={internalQV} onClose={() => setInternalQV(null)} />
      )}
    </motion.div>
  );
}
