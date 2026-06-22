"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState, useMemo, useCallback } from "react";
import {
  ShieldCheck,
  Eye,
  Gavel,
  Award,
  Truck,
  Check,
  Minus,
  Plus,
  Share2,
  Heart,
  Tag,
  ChevronRight,
  Clock,
  Package,
  Star,
  AlertCircle,
  TrendingUp,
  Radio,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { reduceMotion, ease, dur } from "@/lib/motion";
import { Timer } from "@/components/shared/timer";
import { LiveBadge } from "@/components/shared/live-badge";
import { ProductImage } from "@/components/shared/product-image";
import { HypeVerified } from "@/components/shared/hype-verified";
import { SellerTier } from "@/components/shared/seller-tier";
import { formatINR } from "@/lib/utils";
import { getHoverImage } from "@/lib/mock-data";
import { useToast } from "@/components/motion/toast";
import type { Auction } from "@/types/auction";
import { useAuctionSocket } from "@/hooks/use-auction-socket";
import { useWishlistStatus } from "@/hooks/use-wishlist-status";
import { useCardActions } from "@/hooks/use-card-actions";
import { ConfirmBidModal } from "@/components/auction/confirm-bid-modal";
import { ProxyBidPanel } from "@/components/auction/proxy-bid-panel";
import { WalletBalance } from "@/components/auction/wallet-balance";

const CertificateModal = dynamic(
  () => import("@/components/auction/certificate-modal").then((mod) => mod.CertificateModal),
  { ssr: false },
);

interface AuctionDetailProps {
  auction: Auction;
}

/**
 * Dedicated product detail page.
 * Magazine layout: large image gallery left, all product info + bid panel right,
 * with provenance, bid history, market context, and related lots below.
 */
export function AuctionDetail({ auction }: AuctionDetailProps) {
  const socket = useAuctionSocket({
    slug: auction.id,
    initialBid: auction.currentBid,
    initialEndsIn: auction.endsIn,
    minIncrement: auction.minIncrement,
  });

  const [bid, setBid] = useState(auction.currentBid + auction.minIncrement);
  const { isSaved: watched } = useWishlistStatus(auction.id);
  const { toggleWishlist: toggleWatched } = useCardActions(auction, watched);
  const [displayBid, setDisplayBid] = useState(auction.currentBid);
  const [placingBid, setPlacingBid] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [walletBalance, setWalletBalance] = useState(500000);
  const [activeThumb, setActiveThumb] = useState(0);
  const [celebrate, setCelebrate] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const [zooming, setZooming] = useState(false);
  const handleZoomEnter = useCallback(() => setZooming(true), []);
  const handleZoomMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      setZoomPos({
        x: ((e.clientX - rect.left) / rect.width) * 100,
        y: ((e.clientY - rect.top) / rect.height) * 100,
      });
    },
    [],
  );
  const handleZoomLeave = useCallback(() => {
    setZooming(false);
    setZoomPos({ x: 50, y: 50 });
  }, []);
  const minNext = displayBid + auction.minIncrement;
  const quickIncrements = useMemo(() => {
    const val = displayBid;
    if (val < 10000) {
      return [
        { label: "+₹200", delta: 200 },
        { label: "+₹500", delta: 500 },
        { label: "+₹1K", delta: 1000 },
        { label: "+₹2K", delta: 2000 },
      ];
    } else if (val < 50000) {
      return [
        { label: "+₹1K", delta: 1000 },
        { label: "+₹2K", delta: 2000 },
        { label: "+₹5K", delta: 5000 },
        { label: "+₹10K", delta: 10000 },
      ];
    } else if (val < 200000) {
      return [
        { label: "+₹5K", delta: 5000 },
        { label: "+₹10K", delta: 10000 },
        { label: "+₹20K", delta: 20000 },
        { label: "+₹50K", delta: 50000 },
      ];
    } else {
      return [
        { label: "+₹20K", delta: 20000 },
        { label: "+₹50K", delta: 50000 },
        { label: "+₹1L", delta: 100000 },
        { label: "+₹2L", delta: 200000 },
      ];
    }
  }, [displayBid]);
  const palette = auction.palette ?? ["#1a1a1a", "#3a3a3a", "#1a1a1a"];
  const gradient = `linear-gradient(135deg, ${palette[0]} 0%, ${palette[1]} 50%, ${palette[2]} 100%)`;
  const toast = useToast();

  // Sync socket real-time simulated bids into display state
  useEffect(() => {
    if (socket.currentBid > displayBid) {
      setDisplayBid(socket.currentBid);
    }
  }, [socket.currentBid, displayBid]);

  // Fetch wallet balance on mount
  useEffect(() => {
    let cancelled = false;
    async function fetchWallet() {
      try {
        const res = await fetch("/api/wallet", { cache: "no-store" });
        if (!res.ok) return;
        const data = await res.json();
        if (!cancelled && typeof data.balance === "number") {
          setWalletBalance(data.balance);
        }
      } catch {
        // keep default balance
      }
    }
    fetchWallet();
    return () => {
      cancelled = true;
    };
  }, []);

  // Generate unique gallery URLs when galleryUrls is missing (A-01 fix)
  const galleryImages = useMemo(() => {
    if (auction.galleryUrls && auction.galleryUrls.length > 0) {
      return auction.galleryUrls.slice(0, 4);
    }
    const base = auction.imageUrl ?? "";
    const sep = base.includes("?") ? "&" : "?";
    return [
      base,
      `${base}${sep}variant=2`,
      `${base}${sep}variant=3`,
      `${base}${sep}variant=4`,
    ];
  }, [auction.galleryUrls, auction.imageUrl]);

  // Additive: real Place Bid handler (Task B1) + Task 3.1.2 outbid tracking
  const userLastBidRef = useRef<number | null>(null);

  function attemptBid() {
    if (placingBid) return;
    if (bid < minNext) {
      toast(`Bid must be at least ${formatINR(minNext)}.`, "error");
      return;
    }
    if (bid > walletBalance) {
      toast(
        `Insufficient wallet balance. Available: ${formatINR(walletBalance)}. Add funds to place this bid.`,
        "error",
      );
      return;
    }
    setConfirmOpen(true);
  }

  async function confirmBid() {
    setPlacingBid(true);
    try {
      const res = await fetch("/api/bids", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ auctionId: auction.id, amount: bid }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error ?? "Bid rejected");
      }
      socket.placeBid(bid);
      setDisplayBid(bid);
      setBid(bid + auction.minIncrement);
      userLastBidRef.current = bid;
      window.dispatchEvent(
        new CustomEvent("hype:bid-placed", {
          detail: {
            auctionId: auction.id,
            bid: { bidder: "You", amount: bid, time: "Just now" },
          },
        }),
      );
      toast(`Bid placed at ${formatINR(bid)} — you're the top bidder.`, "success");
      toast(`We'll notify you if anyone outbids you.`, "info");
      setConfirmOpen(false);
      // E-05: Post-bid celebration micro-interaction
      setCelebrate(true);
      setTimeout(() => setCelebrate(false), 2500);
    } catch (e) {
      toast(e instanceof Error ? e.message : "Couldn't place bid — please try again.", "error");
    } finally {
      setPlacingBid(false);
    }
  }

  // Task 3.1.2 — Outbid notification. Listens to the simulated stream from
  // `<BidHistory>` and fires an error toast when a competitor bid exceeds the
  // user's last placed bid. Includes outbid recovery CTA (Z-02).
  const [outbidInfo, setOutbidInfo] = useState<{ amount: number; bidder: string } | null>(null);
  useEffect(() => {
    if (typeof window === "undefined") return;
    function onStream(e: Event) {
      const detail = (e as CustomEvent<{ amount: number; bidder: string }>).detail;
      const last = userLastBidRef.current;
      if (last != null && detail?.amount > last) {
        const counterBid = detail.amount + auction.minIncrement;
        toast(
          `${detail.bidder} just outbid you at ${formatINR(detail.amount)}. Tap to counter-bid ${formatINR(counterBid)}.`,
          "error",
        );
        userLastBidRef.current = null;
        setDisplayBid(detail.amount);
        setBid(counterBid);
        setOutbidInfo({ amount: detail.amount, bidder: detail.bidder });
        // Auto-clear after 30 seconds
        setTimeout(() => setOutbidInfo(null), 30000);
      }
    }
    window.addEventListener("hype:bid-stream", onStream as EventListener);
    return () => window.removeEventListener("hype:bid-stream", onStream as EventListener);
  }, [auction.minIncrement, toast]);

  // Z-03: Scarcity escalation — when <5 min left, highlight bid panel
  const [scarcityMode, setScarcityMode] = useState(false);
  useEffect(() => {
    if (auction.status !== "live") return;
    const threshold = 5 * 60; // 5 minutes
    const interval = setInterval(() => {
      const remaining = socket.timeLeftSeconds ?? auction.endsIn;
      setScarcityMode(remaining > 0 && remaining < threshold);
    }, 1000);
    return () => clearInterval(interval);
  }, [auction.endsIn, auction.status, socket.timeLeftSeconds]);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.15fr_1fr]">
      {/* Image gallery */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-3"
      >
        {/* Main image */}
        <div
          className="relative aspect-[4/3] overflow-hidden rounded-md border border-line/40"
          style={{
            background: gradient,
            boxShadow:
              "inset 0 1px 0 0 rgba(255, 248, 235, 0.5), 0 1px 3px rgba(10, 9, 8, 0.04)",
          }}
        >
          {auction.imageUrl && (
            <div
              className="absolute inset-0 cursor-zoom-in bg-cover bg-center"
              style={{
                backgroundImage: `url(${galleryImages[activeThumb] ?? auction.imageUrl})`,
                backgroundSize: zooming ? "200%" : "cover",
                backgroundPosition: zooming
                  ? `${zoomPos.x}% ${zoomPos.y}%`
                  : "center",
              }}
              onMouseEnter={handleZoomEnter}
              onMouseMove={handleZoomMove}
              onMouseLeave={handleZoomLeave}
            />
          )}
          <div
            className="absolute inset-0 mix-blend-multiply opacity-30"
            aria-hidden
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(0,0,0,0) 50%, rgba(0,0,0,0.5) 100%)",
            }}
            aria-hidden
          />
          {/* Top badges */}
          <div className="absolute inset-x-0 top-0 z-[1] flex items-start justify-between p-5">
            <div className="flex flex-col items-start gap-2">
              {auction.status === "live" && <LiveBadge size="md" />}
              {auction.colorway && (
                <span className="rounded-full border border-cream-2/30 bg-cream-2/15 px-3 py-1 text-2xs font-semibold uppercase tracking-eyebrow text-cream-2/85 backdrop-blur-sm">
                  {auction.colorway}
                </span>
              )}
            </div>
            <div className="flex flex-col items-end gap-2">
              <span className="rounded-full border border-cream-2/20 bg-cream-2/10 px-3 py-1 text-2xs font-semibold uppercase tracking-eyebrow text-cream-2 backdrop-blur-sm">
                Lot {auction.lotNumber}
              </span>
              {auction.verified && (
                <span className="inline-flex items-center gap-1 rounded-full border border-gold/40 bg-gold/20 px-3 py-1 text-2xs font-semibold uppercase tracking-eyebrow text-gold-light backdrop-blur-sm">
                  <Award className="h-2.5 w-2.5" />
                  HYP-{auction.lotNumber ?? auction.id.toUpperCase()}-AUTH
                </span>
              )}
              {auction.hypeIndex && (
                <span className="inline-flex items-center gap-1 rounded-full border border-gold/40 bg-gold/15 px-3 py-1 text-2xs font-semibold uppercase tracking-eyebrow text-gold-light backdrop-blur-sm">
                  <Award className="h-2.5 w-2.5" />
                  {auction.hypeIndex}
                </span>
              )}
            </div>
          </div>
          {/* Bottom */}
          <div className="absolute inset-x-0 bottom-0 z-[1] flex items-end justify-between p-5">
            {auction.image && (
              <span className="rounded-md bg-cream-2/15 px-3 py-1.5 font-disp text-lg font-normal tracking-wider text-cream-2/85 backdrop-blur-sm">
                {auction.image}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cream-2/20 bg-cream-2/10 px-3 py-1.5 text-2xs font-semibold uppercase tracking-eyebrow text-cream-2/85 backdrop-blur-sm">
              <Eye className="h-3 w-3" />
              {auction.watchers} watching
            </span>
          </div>
        </div>

        {/* Thumbnails / gallery (unique images + click-to-swap main) */}
        <div className="grid grid-cols-4 gap-3">
          {galleryImages
            .slice(0, 4)
            .map((url, i) => (
              <button
                key={i}
                onClick={() => setActiveThumb(i)}
                className={`group relative aspect-square overflow-hidden rounded-md border transition-all duration-200 hover:border-ink/30 ${
                  activeThumb === i ? "border-ink ring-1 ring-ink/20" : "border-line/40"
                }`}
                style={{ background: gradient }}
                aria-label={`View image ${i + 1}`}
              >
                {url && (
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                    style={{ backgroundImage: `url(${url})` }}
                  />
                )}
                <div className="absolute inset-0 mix-blend-multiply opacity-30" />
                {i === 0 && (
                  <span className="absolute bottom-1.5 right-1.5 rounded-full border border-cream-2/30 bg-cream-2/85 px-1.5 py-0.5 text-2xs font-bold uppercase tracking-eyebrow text-ink">
                    Main
                  </span>
                )}
              </button>
            ))}
        </div>

        {/* Quick info card below images */}
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <InfoChip label="Brand" value={auction.brand} />
          <InfoChip label="Style code" value={auction.styleCode ?? "—"} />
          <InfoChip label="Colorway" value={auction.colorway ?? "—"} />
          <InfoChip label="Release" value={auction.releaseYear?.toString() ?? "—"} />
        </div>
      </motion.div>

      {/* Right: Product info + Bid panel */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="space-y-5"
      >
        {/* Header */}
        <div>
          <div className="flex items-center gap-2 text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
            <span>{auction.brand}</span>
            <span className="h-2 w-px bg-line" />
            <span>{auction.category}</span>
            <span className="h-2 w-px bg-line" />
            <span>Lot {auction.lotNumber}</span>
          </div>

          <div className="mt-3">
            <HypeVerified
              lotNumber={auction.lotNumber}
              size="md"
              provenance={auction.provenance ?? "Authenticated by HYPE specialists"}
            />
          </div>

          <h1 className="mt-4 font-disp text-headline font-normal leading-[0.98] tracking-tighter text-ink">
            {auction.name}
          </h1>

          {/* Additive: urgency strip (Task 2.4.2) */}
          <UrgencyStrip auction={auction} />

          {auction.description && (
            <p className="mt-4 max-w-[60ch] text-base leading-[1.6] text-ink-muted">
              {auction.description}
            </p>
          )}

          {/* Tag pills */}
          {auction.tags && auction.tags.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {auction.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-line/60 bg-cream-2 px-2.5 py-1 text-2xs font-semibold uppercase tracking-eyebrow text-ink-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Authenticity + condition row */}
        <div className="flex flex-wrap items-center gap-2 border-y border-line/40 py-4">
          {auction.verified && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-gold/10 px-3 py-1.5 text-2xs font-semibold uppercase tracking-eyebrow text-gold-dark">
              <ShieldCheck className="h-3 w-3" strokeWidth={2.2} />
              HYPE Verified
            </span>
          )}
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line/60 bg-cream-2 px-3 py-1.5 text-2xs font-semibold uppercase tracking-eyebrow text-ink-muted">
            <Tag className="h-3 w-3" />
            {auction.condition} · {auction.size}
          </span>
          {auction.region && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line/60 bg-cream-2 px-3 py-1.5 text-2xs font-semibold uppercase tracking-eyebrow text-ink-muted">
              {auction.region}
            </span>
          )}
        </div>

        {/* Bid panel — primary CTA card */}
        <div
          className={`rounded-md border p-6 shadow-sm transition-all duration-300 ${
            scarcityMode
              ? "border-live/40 bg-live/5 ring-2 ring-live/20"
              : "border-line/40 bg-cream-2"
          }`}
        >
          {/* Current bid + timer row */}
          <div className="flex items-end justify-between border-b border-line/40 pb-5">
            <div>
              <div className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
                Current bid
              </div>
              <div className="mt-1.5 flex items-baseline gap-2">
                <b className="font-disp text-display-sm font-normal leading-none tracking-tight text-ink tabular-nums">
                  {formatINR(displayBid)}
                </b>
                <span className="text-2xs font-semibold uppercase tracking-eyebrow text-gold-dark">
                  +{formatINR(auction.minIncrement)} min
                </span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
                Closes in
              </div>
              <div className="mt-1.5 font-disp text-hero font-normal leading-none tracking-tight text-ink tabular-nums">
                <Timer initialSeconds={auction.endsIn} variant="hero" />
              </div>
            </div>
          </div>

          {/* Z-03: Scarcity escalation badge + Z-02: outbid recovery banner */}
          {scarcityMode && (
            <div className="mt-3 flex items-center gap-2 rounded-md bg-live/10 px-3 py-2 text-2xs font-bold uppercase tracking-eyebrow text-live">
              <span className="h-2 w-2 animate-pulse rounded-full bg-live" />
              Final call — less than 5 minutes left
            </div>
          )}
          {outbidInfo && (
            <div className="mt-3 flex items-center justify-between gap-2 rounded-md border border-live/30 bg-live/5 px-3 py-2.5">
              <span className="text-sm text-live">
                Outbid by {outbidInfo.bidder} at {formatINR(outbidInfo.amount)}
              </span>
              <button
                type="button"
                onClick={attemptBid}
                className="rounded-full bg-live px-3 py-1.5 text-2xs font-bold uppercase tracking-eyebrow text-white transition-all hover:bg-live/90 active:scale-95"
              >
                Counter-bid {formatINR(bid)}
              </button>
            </div>
          )}

          {/* Bid input */}
          <div className="mt-5">
            <div className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
              Your bid
            </div>
            <div className="mt-2 flex items-center gap-2">
              <div className="flex flex-1 items-center rounded-md border border-line/70 bg-cream px-3 py-2.5 transition-all duration-200 focus-within:border-gold/40 focus-within:ring-2 focus-within:ring-gold/20">
                <span className="text-sm text-ink-muted">₹</span>
                <input
                  type="number"
                  value={bid}
                  onChange={(e) => setBid(Number(e.target.value))}
                  min={minNext}
                  step={auction.minIncrement}
                  className="w-full bg-transparent px-1 text-lg font-medium tabular-nums text-ink outline-none"
                />
              </div>
              <button
                onClick={() => setBid((b) => Math.max(minNext, b - auction.minIncrement))}
                aria-label="Decrease"
                className="flex h-11 w-11 flex-none items-center justify-center rounded-md border border-line/70 bg-cream-2 text-ink-muted transition-all duration-200 hover:border-ink/30 hover:text-ink active:scale-95"
              >
                <Minus className="h-4 w-4" />
              </button>
              <button
                onClick={() => setBid((b) => b + auction.minIncrement)}
                aria-label="Increase"
                className="flex h-11 w-11 flex-none items-center justify-center rounded-md border border-line/70 bg-cream-2 text-ink-muted transition-all duration-200 hover:border-ink/30 hover:text-ink active:scale-95"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-2 flex items-center gap-2">
              {quickIncrements.map((d) => (
                <button
                  key={d.label}
                  onClick={() => setBid((b) => b + d.delta)}
                  className="flex-1 rounded-md border border-line/60 bg-cream-2 py-2 text-2xs font-semibold uppercase tracking-eyebrow text-ink-muted transition-all duration-200 hover:border-ink/30 hover:bg-cream-3"
                >
                  {d.label}
                </button>
              ))}
            </div>
            <p className="mt-2 text-sm text-ink-muted">
              Minimum next bid: {formatINR(minNext)}
            </p>
          </div>

          {/* Live connection status */}
          <div className="mt-4 flex items-center gap-2 text-2xs font-semibold uppercase tracking-eyebrow">
            <span className={`h-1.5 w-1.5 rounded-full ${socket.connected ? "bg-hype-green" : "bg-live"}`} />
            <span className="text-muted">{socket.connected ? "Live" : "Reconnecting..."}</span>
            {socket.auctionEnded && (
              <span className="ml-auto text-live">Auction ended</span>
            )}
          </div>

          {/* Wallet balance + proxy bid panel (additive) */}
          <div className="mt-4 space-y-3">
            <WalletBalance balance={walletBalance} />
            <ProxyBidPanel
              auction={auction}
              currentBid={displayBid}
              walletBalance={walletBalance}
            />
          </div>

          {/* CTA — button-in-button (Task B1: real handler) */}
          <div className="mt-3 flex gap-2.5">
            <button
              type="button"
              onClick={attemptBid}
              disabled={placingBid || bid < minNext || socket.auctionEnded}
              className="group/btn inline-flex h-12 flex-1 items-center gap-0 rounded-full bg-ink pl-5 pr-1.5 text-xs font-semibold uppercase tracking-button text-cream-2 shadow-[0_1px_2px_rgba(8,7,6,0.06)] transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:shadow-gold hover:-translate-y-[1px] active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 disabled:hover:shadow-[0_1px_2px_rgba(8,7,6,0.06)]"
            >
              <span className="flex-1">
                {socket.auctionEnded ? "Auction ended" : placingBid ? "Bidding..." : `Place bid · ${formatINR(bid)}`}
              </span>
              <span className="ml-2 flex h-9 w-9 items-center justify-center rounded-full bg-cream-2/10 transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover/btn:bg-gold group-hover/btn:scale-105 group-disabled/btn:bg-cream-2/10">
                <Gavel
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:rotate-[-12deg]"
                  strokeWidth={2}
                />
              </span>
            </button>
            <button
              onClick={() => toggleWatched()}
              aria-label="Save to watchlist"
              className={`flex h-12 w-12 flex-none items-center justify-center rounded-full border transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-[1px] active:scale-95 ${
                watched
                  ? "border-gold/50 bg-gold/15 text-gold-dark"
                  : "border-ink/15 text-ink hover:border-ink/40 hover:bg-ink/5"
              }`}
            >
              <Heart
                className="h-4 w-4"
                strokeWidth={1.8}
                fill={watched ? "currentColor" : "none"}
              />
            </button>
            <button
              aria-label="Share"
              className="flex h-12 w-12 flex-none items-center justify-center rounded-full border border-ink/15 text-ink transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-ink/40 hover:bg-ink/5 hover:-translate-y-[1px] active:scale-95"
            >
              <Share2 className="h-4 w-4" strokeWidth={1.6} />
            </button>
          </div>

          {/* Watching avatars */}
          <div className="mt-5 flex items-center justify-between border-t border-line/40 pt-4">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {["#c91b1b", "#1a3a2a", "#c9a25e", "#8c7356", "#5a4a36", "#d87838"].map(
                  (c, i) => (
                    <span
                      key={i}
                      className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-cream-2 text-2xs font-bold text-white"
                      style={{ background: c }}
                    >
                      {String.fromCharCode(65 + i)}
                    </span>
                  ),
                )}
                <span className="flex h-7 items-center justify-center rounded-full border-2 border-cream-2 bg-cream-3 px-2 text-2xs font-bold text-ink-muted">
                  +{Math.max(auction.watchers - 6, 0)}
                </span>
              </div>
              <span className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
                Watching now
                <span className="ml-1 normal-case tracking-normal text-ink-muted">+ 24 more</span>
              </span>
            </div>
            <span className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
              {auction.bidHistory?.length ?? 0} bids
            </span>
          </div>
        </div>

        {/* Additive: sticky mobile action sheet (Task 3.3.2). Hidden md+ — desktop uses in-panel CTA above. */}
        <div className="fixed inset-x-0 bottom-[64px] z-30 border-t border-line/60 bg-cream-2/95 px-4 py-3 backdrop-blur-md md:hidden">
          <div className="flex items-center gap-3">
            <div className="flex-1">
              <p className="text-2xs font-bold uppercase tracking-eyebrow text-ink-dim">
                Current bid
              </p>
              <p className="mt-0.5 font-disp text-lg leading-none tracking-tight text-ink tabular-nums">
                {formatINR(displayBid)}
              </p>
            </div>
            <button
              type="button"
              onClick={attemptBid}
              disabled={placingBid || bid < minNext}
              className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-ink px-4 text-sm font-bold uppercase tracking-button text-cream-2 shadow-sm transition-all duration-200 active:scale-[0.97] disabled:opacity-60"
            >
              <Gavel className="h-3.5 w-3.5" strokeWidth={2} />
              {placingBid ? "Bidding..." : `Bid ${formatINR(bid)}`}
            </button>
            <button
              type="button"
              onClick={() => toggleWatched()}
              aria-label="Save to watchlist"
              className={`flex h-12 w-12 flex-none items-center justify-center rounded-full border transition-all ${
                watched
                  ? "border-gold/50 bg-gold/15 text-gold-dark"
                  : "border-ink/15 text-ink"
              }`}
            >
              <Heart className="h-4 w-4" strokeWidth={1.8} fill={watched ? "currentColor" : "none"} />
            </button>
          </div>
          <p className="mt-1 text-center text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
            Min next bid · {formatINR(minNext)}
          </p>
        </div>

        {/* Quick links row */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-2xs font-semibold uppercase tracking-eyebrow text-ink-muted">
          <a href="#provenance" className="flex items-center gap-1 hover:text-gold-dark">
            Provenance <ChevronRight className="h-3 w-3" />
          </a>
          <a href="#bid-history" className="flex items-center gap-1 hover:text-gold-dark">
            Bid history <ChevronRight className="h-3 w-3" />
          </a>
          <a href="#market" className="flex items-center gap-1 hover:text-gold-dark">
            Market <ChevronRight className="h-3 w-3" />
          </a>
          <a href="#shipping" className="flex items-center gap-1 hover:text-gold-dark">
            Shipping <ChevronRight className="h-3 w-3" />
          </a>
        </div>
      </motion.div>

      {/* E-05: Post-bid celebration micro-interaction */}
      <AnimatePresence>
        {celebrate && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={reduceMotion({ duration: dur.base, ease: ease.out })}
            className="pointer-events-none fixed inset-x-0 top-1/3 z-[200] flex justify-center"
          >
            <div className="rounded-full bg-gold/95 px-6 py-3 shadow-2xl">
              <p className="font-disp text-lg font-bold tracking-tight text-ink">
                You&apos;re the top bidder!
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bid confirmation modal (additive — A-02 fix) */}
      <ConfirmBidModal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={confirmBid}
        auction={auction}
        bidAmount={bid}
        walletBalance={walletBalance}
        confirming={placingBid}
      />
    </div>
  );
}

function InfoChip({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-line/40 bg-cream-2 p-3">
      <div className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
        {label}
      </div>
      <div className="mt-1 text-sm font-semibold text-ink">{value}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Below-the-fold sections: Provenance · Bid history · Market · Related */
/* ------------------------------------------------------------------ */

export function AuctionProvenance({ auction }: { auction: Auction }) {
  const [certificateOpen, setCertificateOpen] = useState(false);
  return (
    <section
      id="provenance"
      className="mt-12 grid grid-cols-1 gap-6 rounded-md border border-line/40 bg-cream-2 p-8 md:grid-cols-[1.1fr_1fr]"
    >
      <div>
        <span className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
          Provenance
        </span>
        <h3 className="mt-2 font-disp text-hero leading-tight tracking-tight text-ink">
          Where it came from.
        </h3>
        {auction.provenance && (
          <p className="mt-3 max-w-prose text-base leading-relaxed text-ink-muted">
            {auction.provenance}
          </p>
        )}
        {auction.conditionNotes && (
          <p className="mt-3 text-sm leading-relaxed text-ink-dim">
            <b className="text-ink">Condition notes:</b> {auction.conditionNotes}
          </p>
        )}
      </div>
      <div>
        <span className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
          Authentication
        </span>
        <div className="mt-4 flex items-center gap-4 rounded-md border border-line/40 bg-cream p-5">
          <div className="flex h-12 w-12 flex-none items-center justify-center rounded-full border border-gold/40 bg-gold/10 font-disp text-base italic text-gold-dark">
            {auction.authenticator?.[0] ?? "H"}
          </div>
          <div>
            <div className="font-disp text-base italic text-ink">
              {auction.authenticator ?? "HYPE Specialist"}
            </div>
            <div className="mt-0.5 text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
              HYPE In-house · Hand-authenticated
            </div>
          </div>
          <ShieldCheck
            className="ml-auto h-6 w-6 text-gold"
            strokeWidth={1.6}
          />
        </div>
        {/* Additive: HYP-XXX-AUTH certificate ID chip */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-md border border-gold/30 bg-gold/5 p-3">
          <div className="flex items-center gap-2">
            <Award className="h-4 w-4 text-gold-dark" strokeWidth={1.6} />
            <span className="text-2xs font-bold uppercase tracking-eyebrow text-ink-dim">
              Cert ID
            </span>
            <span className="font-disp text-base font-extrabold tracking-tight text-ink">
              HYP-{auction.lotNumber ?? auction.id.toUpperCase()}-AUTH
            </span>
          </div>
          <button
            type="button"
            onClick={() => setCertificateOpen(true)}
            className="text-xs font-semibold text-gold-dark transition-colors hover:text-ink"
          >
            View certificate →
          </button>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {[
            { l: "Original release", y: auction.releaseYear ?? "—" },
            { l: "Previous owner", y: "Verified" },
            { l: "Verified by HYPE", y: "Authentic" },
          ].map((m) => (
            <div
              key={m.l}
              className="flex h-20 flex-col items-center justify-center gap-1 rounded-md border border-line/40 bg-cream-3 px-2 text-center"
            >
              <span className="font-disp text-base font-extrabold tracking-tight text-ink">
                {m.y}
              </span>
              <span className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-muted">
                {m.l}
              </span>
            </div>
          ))}
        </div>
        <ul className="mt-4 space-y-2.5 text-sm">
          {[
            "Inspected by HYPE specialists in Mumbai",
            "Original box, tags, and packaging included",
            "30-day authenticity guarantee",
            "Full refund if proven otherwise",
          ].map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 text-ink-muted"
            >
              <Check
                className="mt-0.5 h-3.5 w-3.5 flex-none text-gold-dark"
                strokeWidth={2.4}
              />
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <span className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
            Supporting evidence
          </span>
          <div className="mt-3 flex gap-3 overflow-x-auto scrollbar-hide">
            {[
              { label: "Original receipt", placeholder: "🧾" },
              { label: "Auth. certificate", placeholder: "📜" },
              { label: "Original box", placeholder: "📦" },
            ].map((t) => (
              <div
                key={t.label}
                className="flex flex-none flex-col items-center gap-2"
              >
                <div className="flex h-20 w-20 items-center justify-center rounded-md border border-line/60 bg-cream-3 text-3xl">
                  {t.placeholder}
                </div>
                <span className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-muted">
                  {t.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <CertificateModal
        auction={auction}
        open={certificateOpen}
        onClose={() => setCertificateOpen(false)}
      />
    </section>
  );
}

export function BidHistory({ auction }: { auction: Auction }) {
  // Task 3.1.1 — Live simulated bid stream. Starts from the static history
  // passed in (or a small fallback) and appends a synthetic bid every 4-8s.
  // Capped at 8 entries so the table doesn't grow unbounded. Stops on unmount
  // and when the auction isn't live. Outbid notifications route through the
  // `onOutbid` callback so the parent can fire a toast.
  const initial = auction.bidHistory ?? [
    { bidder: "Bidder A2F", amount: auction.currentBid, time: "12 min ago" },
    { bidder: "Bidder 8K", amount: auction.currentBid - auction.minIncrement * 2, time: "1 h ago" },
    { bidder: "Bidder 4D", amount: auction.currentBid - auction.minIncrement * 4, time: "3 h ago" },
    { bidder: "Bidder X1", amount: auction.currentBid - auction.minIncrement * 6, time: "Yesterday" },
  ];
  const [bids, setBids] = useState(initial);
  const [streamLive, setStreamLive] = useState(auction.status === "live");

  useEffect(() => {
    function onBidPlaced(e: Event) {
      const detail = (e as CustomEvent<{ auctionId: string; bid: { bidder: string; amount: number; time: string } }>).detail;
      if (detail?.auctionId === auction.id) {
        setBids((prev) => [detail.bid, ...prev].slice(0, 50));
      }
    }
    window.addEventListener("hype:bid-placed", onBidPlaced as EventListener);
    return () => window.removeEventListener("hype:bid-placed", onBidPlaced as EventListener);
  }, [auction.id]);

  const chartPoints = useMemo(() => {
    if (bids.length === 0) return [];
    const chartBids = [...bids].reverse();
    const N = chartBids.length;
    const minVal = Math.min(...chartBids.map((b) => b.amount));
    const maxVal = Math.max(...chartBids.map((b) => b.amount));
    const valRange = maxVal - minVal || 1;

    return chartBids.map((b, i) => {
      const x = N > 1 ? (i / (N - 1)) * 320 : 160;
      const y = 120 - ((b.amount - minVal) / valRange) * 100;
      return { x, y };
    });
  }, [bids]);

  const pathD = useMemo(() => {
    if (chartPoints.length === 0) return "";
    return chartPoints.map((pt, i) => `${i === 0 ? "M" : "L"} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`).join(" ");
  }, [chartPoints]);

  const areaD = useMemo(() => {
    if (chartPoints.length === 0) return "";
    return `${pathD} L 320 140 L 0 140 Z`;
  }, [chartPoints, pathD]);

  const lastPoint = chartPoints[chartPoints.length - 1] ?? { x: 320, y: 20 };

  useEffect(() => {
    if (auction.status !== "live") {
      setStreamLive(false);
      return;
    }
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | null = null;

    function scheduleNext() {
      const delay = 4000 + Math.random() * 4000; // 4-8s
      timer = setTimeout(() => {
        if (cancelled) return;
        setBids((prev) => {
          const last = prev[0]?.amount ?? auction.currentBid;
          const newAmount = last + auction.minIncrement;
          const hash = Math.random().toString(36).slice(2, 8).toUpperCase();
          const entry = {
            bidder: `Bidder ${hash}`,
            amount: newAmount,
            time: "just now",
          };
          // Notify any listener (AuctionDetail listens for outbid detection).
          if (typeof window !== "undefined") {
            window.dispatchEvent(
              new CustomEvent("hype:bid-stream", {
                detail: { amount: newAmount, bidder: entry.bidder },
              }),
            );
          }
          return [entry, ...prev].slice(0, 8);
        });
        scheduleNext();
      }, delay);
    }

    scheduleNext();
    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
  }, [auction.status, auction.currentBid, auction.minIncrement]);

  return (
    <section
      id="bid-history"
      className="mt-8 grid grid-cols-1 gap-6 rounded-md border border-line/40 bg-cream-2 p-8 lg:grid-cols-[1.4fr_1fr]"
    >
      <div>
        <div className="flex items-center justify-between">
          <span className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
            Bid history
          </span>
          {streamLive && (
            <span
              className="inline-flex items-center gap-1.5 rounded-full border border-hype-red/30 bg-hype-red/5 px-2.5 py-0.5 text-2xs font-bold uppercase tracking-eyebrow text-hype-red"
              aria-label="Live bid stream active"
            >
              <Radio className="h-2.5 w-2.5" strokeWidth={2.4} aria-hidden />
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-hype-red opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-hype-red" />
              </span>
              Live stream
            </span>
          )}
        </div>
        <h3 className="mt-2 font-disp text-hero leading-tight tracking-tight text-ink">
          The room.
        </h3>
        <div className="mt-5 overflow-hidden rounded-md border border-line/40 bg-cream">
          <div className="grid grid-cols-[1fr_auto_auto] gap-2 border-b border-line/40 bg-cream-2 px-5 py-3 text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
            <span>Bidder</span>
            <span className="text-right">Time</span>
            <span className="text-right">Amount</span>
          </div>
          <ul>
            {bids.map((b, i) => (
              <li
                key={`${b.bidder}-${i}-${b.time}`}
                className="grid grid-cols-[1fr_auto_auto] items-center gap-2 border-b border-line/30 px-5 py-3 text-sm last:border-b-0"
              >
                <span className="flex items-center gap-2 font-medium text-ink">
                  <span
                    className="flex h-6 w-6 items-center justify-center rounded-full text-2xs font-bold text-white"
                    style={{ background: ["#c91b1b", "#1a3a2a", "#c9a25e", "#8c7356"][i % 4] }}
                  >
                    {b.bidder[0]}
                  </span>
                  {b.bidder}
                </span>
                <span className="text-xs text-ink-dim tabular-nums">{b.time}</span>
                <span className="font-disp text-base font-normal tabular-nums text-ink">
                  {formatINR(b.amount)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Mini chart */}
      <div>
        <span className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
          Bid progression
        </span>
        <div className="mt-4 rounded-md border border-line/40 bg-cream p-4">
          <svg viewBox="0 0 320 140" preserveAspectRatio="none" className="h-32 w-full">
            <defs>
              <linearGradient id="bidg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#C09A4E" stopOpacity=".35" />
                <stop offset="1" stopColor="#C09A4E" stopOpacity="0" />
              </linearGradient>
            </defs>
            <line x1="0" y1="20" x2="320" y2="20" stroke="#0A0908" strokeOpacity=".06" />
            <line x1="0" y1="60" x2="320" y2="60" stroke="#0A0908" strokeOpacity=".06" />
            <line x1="0" y1="100" x2="320" y2="100" stroke="#0A0908" strokeOpacity=".06" />
            <path
              d={areaD}
              fill="url(#bidg)"
            />
            <path
              d={pathD}
              fill="none"
              stroke="#C09A4E"
              strokeWidth="2"
            />
            <circle cx={lastPoint.x} cy={lastPoint.y} r="4" fill="#0A0908" />
          </svg>
          <div className="mt-2 flex justify-between text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
            <span>Open</span>
            <span>Now</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function MarketContext({ auction }: { auction: Auction }) {
  return (
    <section
      id="market"
      className="mt-8 rounded-md border border-line/40 bg-cream-2 p-8"
    >
      <div className="mb-6 flex items-end justify-between">
        <div>
          <span className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
            Market
          </span>
          <h3 className="mt-2 font-disp text-hero leading-tight tracking-tight text-ink">
            Where the bid sits.
          </h3>
        </div>
        <span className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
          Last 30 sales
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {[
          { label: "Retail", value: formatINR(auction.retail ?? 0), sub: "At release" },
          {
            label: "Current bid",
            value: formatINR(auction.currentBid),
            sub: "Hammer price",
            highlight: true,
          },
          {
            label: "Last sale",
            value: formatINR(auction.lastSale ?? auction.currentBid),
            sub: "30 days ago",
          },
          {
            label: "Premium",
            value:
              auction.retail && auction.lastSale
                ? `+${Math.round(((auction.lastSale - auction.retail) / auction.retail) * 100)}%`
                : "—",
            sub: "vs retail",
            gold: true,
          },
        ].map((s) => (
          <div
            key={s.label}
            className={`rounded-md border p-5 ${
              s.highlight
                ? "border-ink/30 bg-ink text-cream-2"
                : s.gold
                  ? "border-gold/30 bg-gold/10"
                  : "border-line/40 bg-cream"
            }`}
          >
            <div
              className={`text-2xs font-semibold uppercase tracking-eyebrow ${
                s.highlight ? "text-cream-2/55" : "text-ink-dim"
              }`}
            >
              {s.label}
            </div>
            <div
              className={`mt-2 font-disp text-2xl font-normal leading-none tracking-tight tabular-nums ${
                s.highlight ? "text-cream-2" : s.gold ? "text-gold-dark" : "text-ink"
              }`}
            >
              {s.value}
            </div>
            <div
              className={`mt-1.5 text-2xs font-semibold uppercase tracking-eyebrow ${
                s.highlight ? "text-cream-2/45" : "text-ink-dim"
              }`}
            >
              {s.sub}
            </div>
          </div>
        ))}
      </div>

      {/* Additive: reserve indicator (Task 2.4.1) */}
      {typeof auction.reservePrice === "number" && auction.status === "live" && (
        <ReserveIndicator
          currentBid={auction.currentBid}
          reservePrice={auction.reservePrice}
        />
      )}

      {/* Range bar */}
      {auction.lowestAsk && auction.highestBid && (
        <div className="mt-6">
          <div className="mb-2 flex items-center justify-between text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
            <span>{formatINR(auction.lowestAsk)}</span>
            <span>Range</span>
            <span>{formatINR(auction.highestBid)}</span>
          </div>
          <div className="relative h-1.5 overflow-hidden rounded-full bg-line">
            <div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-gold-dark to-gold"
              style={{ width: "60%" }}
            />
            <div className="absolute inset-y-0 left-[60%] h-3 w-0.5 -translate-y-1/2 bg-ink" />
          </div>
          <p className="mt-3 text-sm italic text-ink-dim">
            Currently within the typical range for this item.
          </p>
        </div>
      )}
    </section>
  );
}

export function ShippingSection({ auction }: { auction: Auction }) {
  return (
    <section
      id="shipping"
      className="mt-8 grid grid-cols-1 gap-6 rounded-md border border-line/40 bg-cream-2 p-8 md:grid-cols-2"
    >
      <div>
        <span className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
          Shipping
        </span>
        <h3 className="mt-2 font-disp text-xl leading-tight tracking-tight text-ink">
          Ships from Mumbai.
        </h3>
        <div className="mt-4 grid grid-cols-4 gap-2">
          {[
            { Icon: Truck, l: "Insured" },
            { Icon: ShieldCheck, l: "Sealed" },
            { Icon: Clock, l: "24h ship" },
            { Icon: Package, l: "Tracked" },
          ].map(({ Icon, l }) => (
            <div
              key={l}
              className="flex flex-col items-center gap-1 rounded-md border border-line/40 bg-cream-3 px-2 py-2.5 text-center"
            >
              <Icon className="h-4 w-4 text-ink-muted" strokeWidth={1.6} />
              <span className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
                {l}
              </span>
            </div>
          ))}
        </div>

        {/* Insurance callout — lots over ₹1,00,000 are fully insured (Hodinkee + Chubb pattern) */}
        {auction.currentBid >= 100000 && (
          <div className="mt-4 flex items-start gap-3 rounded-md border border-gold/30 bg-gold/5 p-4">
            <div className="mt-0.5 flex h-7 w-7 flex-none items-center justify-center rounded-full bg-gold/15">
              <ShieldCheck className="h-3.5 w-3.5 text-gold-dark" strokeWidth={2} />
            </div>
            <div>
              <p className="text-sm font-semibold text-ink">
                Fully insured during transit
              </p>
              <p className="mt-0.5 text-2xs leading-snug text-ink-dim">
                Coverage up to 150% of hammer price. Underwritten by HYPE&apos;s insurance partner. Zero deductible on covered claims.
              </p>
            </div>
          </div>
        )}
        <div className="mt-4 space-y-2.5">
          {[
            { t: "Worldwide shipping", d: "FedEx International Priority" },
            { t: "3–8 business days", d: "Door-to-door, fully insured" },
            { t: "Ships in 24h", d: "Once payment clears" },
            { t: "Signature required", d: "On delivery" },
          ].map((s) => (
            <div key={s.t} className="flex items-start gap-3">
              <div className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full border border-line/60">
                <Truck className="h-3 w-3 text-ink-muted" />
              </div>
              <div>
                <div className="text-sm font-medium text-ink">{s.t}</div>
                <div className="text-xs text-ink-dim">{s.d}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div>
        <span className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
          Seller
        </span>
        <div className="mt-4 flex items-center gap-4 rounded-md border border-line/40 bg-cream p-5">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-ink font-disp text-base italic text-cream-2">
            {auction.seller?.[0] ?? "H"}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 font-disp text-base italic text-ink">
              {auction.seller ?? "HYPE Specialist"}
              <Check className="h-3.5 w-3.5 text-gold-dark" strokeWidth={2.4} />
            </div>
            {/* Additive: real seller rating widget (Task 3.4.1) */}
            <SellerRating
              rating={auction.sellerRating}
              sales={auction.sellerSales}
            />
            {/* Seller tier badge — 1stDibs "Recognized Dealer" pattern */}
            <SellerTier
              seller={auction.seller}
              sales={auction.sellerSales}
              rating={auction.sellerRating}
              className="mt-2"
            />
          </div>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
          {[
            { v: "98%", l: "Sold" },
            { v: "98%", l: "Positive" },
            { v: "2d", l: "Avg ship" },
          ].map((s) => (
            <div key={s.l} className="rounded-md border border-line/40 bg-cream py-3">
              <div className="font-disp text-lg font-normal leading-none tracking-tight text-ink">
                {s.v}
              </div>
              <div className="mt-0.5 text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
                {s.l}
              </div>
            </div>
          ))}
        </div>

        {/* Additive: return policy + authentication guarantee */}
        <div className="mt-4 rounded-md border border-line/40 bg-cream p-4">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-7 w-7 flex-none items-center justify-center rounded-full bg-hype-green/40">
              <ShieldCheck className="h-3.5 w-3.5 text-hype-green-ink" strokeWidth={2} />
            </div>
            <div>
              <div className="text-sm font-medium text-ink">Source verified by HYPE</div>
              <div className="mt-0.5 text-xs leading-snug text-ink-dim">
                Authenticated by our specialists. Not as described? Free returns within 7 days.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function RelatedAuctions({ auctions }: { auctions: Auction[] }) {
  return (
    <section className="mt-12">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <span className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
            More on the floor
          </span>
          <h2 className="mt-2 font-disp text-2xl leading-tight tracking-tight text-ink">
            You may also like.
          </h2>
        </div>
        <Link
          href="/live-auctions"
          className="group inline-flex items-center gap-1 text-2xs font-semibold uppercase tracking-eyebrow text-ink-muted transition-colors duration-200 hover:text-gold-dark"
        >
          View all
          <ChevronRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5" />
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {auctions.slice(0, 4).map((a) => (
          <RelatedCard key={a.id} auction={a} />
        ))}
      </div>
    </section>
  );
}

function RelatedCard({ auction }: { auction: Auction }) {
  const palette = auction.palette ?? ["#1a1a1a", "#3a3a3a", "#1a1a1a"];
  const gradient = `linear-gradient(135deg, ${palette[0]} 0%, ${palette[1]} 50%, ${palette[2]} 100%)`;
  const hoverUrl = auction.galleryUrls?.[1] ?? getHoverImage(auction);
  return (
    <Link
      href={`/live-auctions/${auction.id}`}
      className="group block"
    >
      <ProductImage
        primaryUrl={auction.imageUrl}
        hoverUrl={hoverUrl}
        gradient={gradient}
        aspect="4/5"
        className="border border-line/40 transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-[2px] group-hover:border-ink/20 group-hover:shadow-[0_16px_40px_-12px_rgba(10,9,8,0.18)]"
        bottomGradient={0.5}
        overlay={
          <>
            <div className="pointer-events-none flex items-start justify-between">
              {auction.colorway && (
                <span className="rounded-full border border-cream-2/30 bg-cream-2/15 px-2 py-0.5 text-2xs font-semibold uppercase tracking-eyebrow text-cream-2/85 backdrop-blur-sm">
                  {auction.colorway}
                </span>
              )}
              {auction.status === "live" && (
                <div className="-mr-1.5">
                  <LiveBadge size="sm" />
                </div>
              )}
            </div>
            {auction.image && (
              <div className="pointer-events-none flex items-end">
                <span className="rounded-md bg-cream-2/85 px-2 py-0.5 font-disp text-2xs font-normal tracking-wider text-ink shadow-sm backdrop-blur-sm">
                  {auction.image}
                </span>
              </div>
            )}
          </>
        }
      />
      <div className="pt-3.5">
        <div className="line-clamp-1 font-disp text-base leading-tight tracking-tight text-ink">
          {auction.name}
        </div>
        <div className="mt-1 flex items-center justify-between text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
          <span>
            {auction.condition} · {auction.size}
          </span>
          <span>{auction.brand}</span>
        </div>
        <div className="mt-2.5 font-disp text-lg font-normal leading-none tracking-tight text-ink tabular-nums">
          {formatINR(auction.currentBid)}
        </div>
      </div>
    </Link>
  );
}

// =============================================================================
// Additive primitives — Tier 3
// Tasks: 2.4.1 (Reserve), 2.4.2 (Urgency), 3.4.1 (Seller rating)
// =============================================================================

/** Task 2.4.2 — "N bidding now" / "Last chance" / "Closing soon" patterns. */
function UrgencyStrip({ auction }: { auction: Auction }) {
  // Don't show for sold/upcoming lots
  if (auction.status !== "live") return null;

  const bidders = auction.activeBidders ?? 0;
  const minsLeft = auction.endsIn / 60;

  // Last chance — under 1 hour
  if (minsLeft < 60) {
    return (
      <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-hype-red/40 bg-hype-red/10 px-3 py-1.5">
        <Clock className="h-3.5 w-3.5 text-hype-red" strokeWidth={2} />
        <span className="text-sm font-bold uppercase tracking-eyebrow text-hype-red">
          Last chance · Closes in {Math.max(1, Math.round(minsLeft))} min
        </span>
      </div>
    );
  }

  // Closing today — under 24h
  if (minsLeft < 24 * 60) {
    return (
      <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-amber-500/40 bg-amber-50 px-3 py-1.5">
        <Clock className="h-3.5 w-3.5 text-amber-700" strokeWidth={2} />
        <span className="text-sm font-bold uppercase tracking-eyebrow text-amber-800">
          Closing today · {Math.round(minsLeft / 60)}h left
        </span>
      </div>
    );
  }

  // Many active bidders
  if (bidders >= 3) {
    return (
      <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3 py-1.5">
        <TrendingUp className="h-3.5 w-3.5 text-gold-dark" strokeWidth={2} />
        <span className="text-sm font-bold uppercase tracking-eyebrow text-gold-dark">
          {bidders} bidders competing · Hot lot
        </span>
      </div>
    );
  }

  // Active watchers fallback
  if (auction.watchers >= 50) {
    return (
      <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-line bg-cream-3 px-3 py-1.5">
        <Eye className="h-3.5 w-3.5 text-ink-muted" strokeWidth={2} />
        <span className="text-sm font-bold uppercase tracking-eyebrow text-ink-muted">
          {auction.watchers} watching · Active bidding
        </span>
      </div>
    );
  }

  return null;
}

/** Task 2.4.1 — Reserve price indicator with met/not-met state. */
function ReserveIndicator({
  currentBid,
  reservePrice,
}: {
  currentBid: number;
  reservePrice: number;
}) {
  const met = currentBid >= reservePrice;
  const ratio = Math.min(1, currentBid / reservePrice);
  const pctLabel = Math.round(ratio * 100);

  return (
    <div
      className={`mt-6 rounded-md border p-5 ${
        met ? "border-emerald-600/30 bg-emerald-50" : "border-amber-500/30 bg-amber-50"
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {met ? (
            <Check className="h-4 w-4 text-emerald-700" strokeWidth={2.4} />
          ) : (
            <AlertCircle className="h-4 w-4 text-amber-700" strokeWidth={2} />
          )}
          <span
            className={`text-sm font-bold uppercase tracking-eyebrow ${
              met ? "text-emerald-800" : "text-amber-800"
            }`}
          >
            {met ? "Reserve met" : "Reserve not yet met"}
          </span>
        </div>
        <span
          className={`text-xs font-semibold ${
            met ? "text-emerald-700" : "text-amber-700"
          }`}
        >
          {pctLabel}% to reserve
        </span>
      </div>
      <div className="relative mt-3 h-1.5 overflow-hidden rounded-full bg-line">
        <div
          className={`absolute inset-y-0 left-0 ${
            met ? "bg-emerald-600" : "bg-gradient-to-r from-amber-500 to-amber-600"
          }`}
          style={{ width: `${pctLabel}%` }}
        />
      </div>
      <p
        className={`mt-2 text-xs ${
          met ? "text-emerald-700" : "text-amber-800"
        }`}
      >
        {met
          ? `Seller will accept this bid. Lot is guaranteed to hammer.`
          : `Reserve is ${formatINR(reservePrice)}. If bidding stops below, the lot may not sell.`}
      </p>
    </div>
  );
}

/** Task 3.4.1 — Star-based seller rating widget. Falls back gracefully. */
function SellerRating({
  rating,
  sales,
}: {
  rating?: number;
  sales?: number;
}) {
  // Backwards-compat fallback if data isn't populated yet
  const r = typeof rating === "number" ? rating : 4.8;
  const s = typeof sales === "number" ? sales : 124;
  const pct = Math.max(0, Math.min(100, (r / 5) * 100));
  const positivePct = Math.round(pct);

  return (
    <div className="mt-1.5 flex items-center gap-2 text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((i) => {
          const filled = i <= Math.floor(r);
          const half = !filled && i - 0.5 <= r;
          return (
            <Star
              key={i}
              className={`h-3 w-3 ${
                filled || half
                  ? "fill-gold-dark text-gold-dark"
                  : "fill-line text-line"
              }`}
              strokeWidth={1.4}
            />
          );
        })}
      </div>
      <span className="text-gold-dark tabular-nums">{r.toFixed(1)}</span>
      <span className="h-2 w-px bg-line" />
      <span className="tabular-nums">{positivePct}% Positive</span>
      <span className="h-2 w-px bg-line" />
      <span className="tabular-nums">{s} sales</span>
    </div>
  );
}
