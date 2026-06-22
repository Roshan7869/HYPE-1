"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Banknote,
  Camera,
  Check,
  ChevronDown,
  CreditCard,
  Heart,
  MapPin,
  MessageSquare,
  Package,
  Phone,
  Search,
  Share2,
  ShieldCheck,
  Star,
  Truck,
} from "lucide-react";
import { ImageGallery } from "@/components/shared/image-gallery";
import { SizeGuide } from "@/components/shared/size-guide";
import { ProductImage } from "@/components/shared/product-image";
import { HypeVerified } from "@/components/shared/hype-verified";
import { useToast } from "@/components/motion/toast";
import { useWishlistStatus } from "@/hooks/use-wishlist-status";
import { useCardActions } from "@/hooks/use-card-actions";
import { notifyCartChanged } from "@/lib/cart-wishlist-events";
import { formatINR, cn } from "@/lib/utils";
import { getHoverImage, getRelatedAuctions, getAuctionSlug } from "@/lib/mock-data";
import { reduceMotion, ease, dur } from "@/lib/motion";
import type { Auction } from "@/types/auction";

const UK_SIZES = ["6", "6.5", "7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11", "12"];

interface ProductDetailProps {
  product: Auction;
}

export function ProductDetail({ product }: ProductDetailProps) {
  const router = useRouter();
  const toast = useToast();
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const quantity = 1;
  const [pin, setPin] = useState("");
  const [pinStatus, setPinStatus] = useState<"idle" | "checking" | "ok" | "error">("idle");
  const { isSaved: wishlisted } = useWishlistStatus(product.id);
  const { toggleWishlist: toggleWishlistAction } = useCardActions(product, wishlisted);

  // Buy Now pricing derived from auction data.
  const sellingPrice = product.lastSale ?? product.currentBid;
  const mrp = product.retail && product.retail > sellingPrice ? product.retail : Math.round(sellingPrice * 1.12);
  const savings = Math.max(0, mrp - sellingPrice);
  const savingsPct = Math.round((savings / mrp) * 100);

  const galleryImages = useMemo(() => {
    if (product.galleryUrls && product.galleryUrls.length > 0) return product.galleryUrls.slice(0, 4);
    const hover = getHoverImage(product);
    return [product.imageUrl, hover, product.imageUrl, hover].filter(Boolean) as string[];
  }, [product]);

  const addToBag = () => {
    if (!selectedSize) {
      toast("Please select a UK size first.", "error");
      return;
    }
    notifyCartChanged(1);
    toast(`${product.name} (UK ${selectedSize}) added to bag.`, "success");
  };

  const buyNow = () => {
    if (!selectedSize) {
      toast("Please select a UK size first.", "error");
      return;
    }
    router.push(`/checkout?productId=${product.id}&size=${selectedSize}&qty=${quantity}`);
  };

  const checkPin = () => {
    if (pin.length !== 6 || !/^\d{6}$/.test(pin)) {
      setPinStatus("error");
      return;
    }
    setPinStatus("checking");
    setTimeout(() => {
      setPinStatus("ok");
    }, 600);
  };

  const deliveryDate = useMemo(() => {
    if (pinStatus !== "ok") return null;
    const d = new Date();
    d.setDate(d.getDate() + 3);
    return d.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "short" });
  }, [pinStatus]);

  return (
    <>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
        {/* Left: media + offers + auth + specs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={reduceMotion({ duration: dur.slow, ease: ease.out })}
          className="space-y-5"
        >
          <ImageGallery images={galleryImages} alt={product.name} eyebrow={product.colorway} />
          <BankOffers />
          <AuthenticityBanner />
          <SpecsTable product={product} />
        </motion.div>

        {/* Right: buy panel */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={reduceMotion({ duration: dur.slow, ease: ease.out, delay: 0.1 })}
          className="space-y-5"
        >
          {/* Header */}
          <div>
            <HypeVerified
              lotNumber={product.lotNumber}
              size="md"
              provenance={product.provenance ?? "Authenticated by HYPE specialists"}
              verified={product.verified}
              className="mb-2"
            />
            <div className="flex items-center gap-2 text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
              <span>{product.brand}</span>
            </div>
            <h1 className="mt-2 font-disp text-headline font-normal leading-[0.98] tracking-tighter text-ink">
              {product.name}
            </h1>
            <div className="mt-3 flex items-center gap-3 text-sm text-ink-muted">
              <span className="inline-flex items-center gap-1 font-bold text-gold-dark bg-gold/10 px-2 py-0.5 rounded text-2xs uppercase tracking-wider">
                Deadstock (DS)
              </span>
              <span className="h-3 w-px bg-line" />
              <span className="font-semibold text-ink">HYPE Inspected</span>
              <span className="h-3 w-px bg-line" />
              <span>100% Authentic</span>
              <button aria-label="Share" className="ml-auto inline-flex h-9 w-9 items-center justify-center rounded-full border border-line/70 text-ink-muted transition-colors hover:border-ink/30 hover:text-ink">
                <Share2 className="h-4 w-4" strokeWidth={1.6} />
              </button>
            </div>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <RatingStars rating={4.8} />
            <span className="text-sm text-ink-muted">
              <span className="font-semibold text-ink">4.8</span>
              <span className="mx-1">·</span>
              342 verified reviews
            </span>
          </div>

          {/* Pricing */}
          <div className="rounded-md border border-line/40 bg-cream-2 p-5">
            <div className="flex items-baseline gap-3">
              <span className="font-disp text-3xl font-normal leading-none tracking-tight text-ink tabular-nums">
                {formatINR(sellingPrice)}
              </span>
              <span className="text-base text-ink-dim line-through decoration-ink-dim/40">
                {formatINR(mrp)}
              </span>
            </div>
            <div className="mt-1 flex items-center gap-2 text-sm font-semibold text-gold-dark">
              <span>Save {formatINR(savings)} ({savingsPct}%)</span>
              <span className="text-ink-dim font-normal">Inclusive of all taxes</span>
            </div>
          </div>

          {/* Size */}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <span className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
                Select Size (UK)
              </span>
              <SizeGuide category="Sneakers" selectedSize={product.size} />
            </div>
            <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
              {UK_SIZES.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={cn(
                    "flex h-11 items-center justify-center rounded-md border text-sm font-semibold transition-all duration-200",
                    selectedSize === size
                      ? "border-ink bg-ink text-cream-2"
                      : "border-line/70 bg-cream-2 text-ink hover:border-ink/40",
                  )}
                >
                  {size}
                </button>
              ))}
            </div>
            {selectedSize && (
              <p className="mt-2 text-xs text-ink-muted">Selected: UK {selectedSize}</p>
            )}
          </div>

          {/* Quantity */}
          <div className="flex items-center gap-3">
            <span className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">Qty</span>
            <div className="flex items-center rounded-md border border-line/70 bg-cream-2/50 px-3 py-2 text-sm font-semibold text-ink-muted">
              1 unit <span className="ml-1.5 text-2xs uppercase tracking-wider bg-gold/15 px-1.5 py-0.5 rounded text-gold-dark">resale limit</span>
            </div>
          </div>

          {/* PIN */}
          <div className="rounded-md border border-line/40 bg-cream-2 p-5">
            <div className="mb-2 flex items-center gap-2 text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
              <MapPin className="h-3.5 w-3.5" />
              Check delivery
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={pin}
                onChange={(e) => {
                  setPin(e.target.value.replace(/\D/g, ""));
                  setPinStatus("idle");
                }}
                placeholder="Enter PIN code"
                className="h-11 flex-1 rounded-md border border-line/70 bg-cream px-3 text-base text-ink outline-none transition-all focus:border-gold/40 focus:ring-2 focus:ring-gold/20"
              />
              <button
                onClick={checkPin}
                className="h-11 rounded-md bg-ink px-4 text-xs font-bold uppercase tracking-button text-cream-2 transition-colors hover:bg-black"
              >
                Check
              </button>
            </div>
            {pinStatus === "error" && (
              <p className="mt-2 text-sm text-live">Please enter a valid 6-digit PIN.</p>
            )}
            {pinStatus === "ok" && (
              <div className="mt-3 space-y-1.5 text-sm">
                <p className="flex items-center gap-1.5 text-ink">
                  <Truck className="h-3.5 w-3.5 text-gold-dark" /> Delivered by {deliveryDate}
                </p>
                <p className="flex items-center gap-1.5 text-ink">
                  <Banknote className="h-3.5 w-3.5 text-gold-dark" /> COD Available
                </p>
                <p className="flex items-center gap-1.5 text-ink">
                  <Package className="h-3.5 w-3.5 text-gold-dark" /> 7 Days Easy Exchange
                </p>
              </div>
            )}
          </div>

          {/* P-01: Bid CTA for products with linked auction (upcoming status) */}
          {product.status === "upcoming" && (
            <Link
              href={`/live-auctions/${product.id}`}
              className="mb-3 flex items-center justify-between rounded-md border border-gold/30 bg-gold/5 px-4 py-3 transition-all hover:border-gold/50 hover:bg-gold/10"
            >
              <div>
                <p className="text-2xs font-semibold uppercase tracking-eyebrow text-gold-dark">
                  Live auction coming
                </p>
                <p className="mt-0.5 text-sm font-semibold text-ink">
                  Bid starts at {formatINR(product.currentBid)}
                </p>
              </div>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gold/15 text-gold-dark">
                <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
              </span>
            </Link>
          )}

          {/* CTAs */}
          <div className="flex gap-3">
            <button
              onClick={addToBag}
              className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full border border-ink bg-cream-2 px-6 text-xs font-bold uppercase tracking-button text-ink transition-all duration-200 hover:bg-ink hover:text-cream-2 active:scale-[0.97]"
            >
              Add to Bag
            </button>
            <button
              onClick={buyNow}
              className="group/btn inline-flex h-12 flex-1 items-center gap-2 rounded-full bg-ink pl-6 pr-1.5 text-xs font-bold uppercase tracking-button text-cream-2 shadow-md transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-px hover:shadow-gold active:scale-[0.97]"
            >
              <span>Buy Now</span>
              <span className="ml-auto flex h-9 w-9 items-center justify-center rounded-full bg-cream-2/10 transition-all duration-200 group-hover/btn:bg-gold">
                <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
              </span>
            </button>
            <button
              onClick={() => toggleWishlistAction()}
              aria-label="Save to wishlist"
              className={cn(
                "flex h-12 w-12 flex-none items-center justify-center rounded-full border transition-all duration-200 active:scale-[0.97]",
                wishlisted
                  ? "border-gold/50 bg-gold/15 text-gold-dark"
                  : "border-ink/15 text-ink hover:border-ink/40 hover:bg-ink/5",
              )}
            >
              <Heart className="h-5 w-5" strokeWidth={1.8} fill={wishlisted ? "currentColor" : "none"} />
            </button>
          </div>

          {/* Trust line */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-gold-dark" /> Authenticity Guarantee
            </span>
            <span className="flex items-center gap-1.5">
              <Package className="h-3.5 w-3.5 text-gold-dark" /> Ships in 24h
            </span>
          </div>
        </motion.div>
      </div>

      {/* Reviews */}
      <ReviewsSection product={product} />

      {/* Q&A */}
      <QASection />

      {/* Recommendations */}
      <Recommendations product={product} />

      {/* Mobile sticky buy bar */}
      <MobileStickyBar
        price={sellingPrice}
        selectedSize={selectedSize}
        onAddToBag={addToBag}
        onBuyNow={buyNow}
      />
    </>
  );
}

function BankOffers() {
  return (
    <div className="space-y-3">
      <h3 className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">Bank Offers</h3>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {[
          { icon: CreditCard, title: "HDFC Credit Cards", desc: "10% Instant Discount up to ₹1,500" },
          { icon: Banknote, title: "No Cost EMI", desc: "Available on select banks > ₹10,000" },
          { icon: Phone, title: "UPI Cashback", desc: "Flat ₹300 off on PhonePe payments" },
        ].map((o) => (
          <div
            key={o.title}
            className="rounded-md border border-line/40 bg-cream-2 p-4 transition-colors hover:border-gold/30"
          >
            <o.icon className="h-5 w-5 text-gold-dark" strokeWidth={1.6} />
            <p className="mt-2 text-sm font-semibold text-ink">{o.title}</p>
            <p className="mt-1 text-xs leading-snug text-ink-muted">{o.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function AuthenticityBanner() {
  return (
    <div className="rounded-md border border-gold/20 bg-cream-2 p-5">
      <div className="mb-3 flex items-center gap-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/10">
          <Award className="h-5 w-5 text-gold-dark" strokeWidth={1.6} />
        </div>
        <div>
          <p className="text-sm font-semibold text-ink">HYPE Verified</p>
          <p className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
            Certificate included
          </p>
        </div>
      </div>
      <ul className="space-y-2 text-sm text-ink-muted">
        {[
          "Multi-point physical verification by specialists",
          "Digital verification certificate included",
          "100% money-back authenticity guarantee",
        ].map((item) => (
          <li key={item} className="flex items-start gap-2">
            <Check className="mt-0.5 h-3.5 w-3.5 flex-none text-gold-dark" strokeWidth={2.4} />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function SpecsTable({ product }: { product: Auction }) {
  const rows = [
    { label: "Brand", value: product.brand },
    { label: "Silhouette", value: product.name.split(" · ")[0] },
    { label: "Colorway", value: product.colorway ?? "—" },
    { label: "Release Date", value: product.releaseYear ? `${product.releaseYear}` : "—" },
    { label: "Style SKU", value: product.styleCode ?? "—" },
    { label: "Outer Material", value: "Premium Leather" },
  ];
  return (
    <div className="space-y-3">
      <h3 className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">Specifications</h3>
      <div className="overflow-hidden rounded-md border border-line/40 bg-cream-2">
        {rows.map((r, i) => (
          <div
            key={r.label}
            className={cn(
              "grid grid-cols-[140px_1fr] items-baseline gap-4 px-4 py-3 text-sm",
              i !== rows.length - 1 && "border-b border-line/40",
            )}
          >
            <span className="text-ink-dim">{r.label}</span>
            <span className="font-medium text-ink">{r.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ReviewsSection({ product }: { product: Auction }) {
  const reviews = useMemo(() => generateReviews(product.name), [product.name]);
  return (
    <section className="mt-12 grid grid-cols-1 gap-6 rounded-md border border-line/40 bg-cream-2 p-6 md:grid-cols-[1fr_1.4fr] md:p-8">
      <div>
        <span className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">Ratings</span>
        <div className="mt-2 flex items-end gap-3">
          <span className="font-disp text-poster-md font-normal leading-none tracking-tight text-ink tabular-nums">4.7</span>
          <div className="mb-1.5">
            <RatingStars rating={4.7} />
            <p className="mt-1 text-sm text-ink-muted">342 verified reviews</p>
          </div>
        </div>
        <div className="mt-5 space-y-2">
          {[5, 4, 3, 2, 1].map((star, i) => (
            <div key={star} className="flex items-center gap-3 text-xs">
              <span className="w-3 text-ink-muted">{star}</span>
              <Star className="h-3 w-3 text-gold-dark" fill="currentColor" />
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-line/40">
                <div
                  className="h-full rounded-full bg-gold-dark"
                  style={{ width: `${[68, 22, 6, 3, 1][i]}%` }}
                />
              </div>
              <span className="w-8 text-right text-ink-muted">{[68, 22, 6, 3, 1][i]}%</span>
            </div>
          ))}
        </div>

        {/* Review photos */}
        <div className="mt-6">
          <span className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">Review Photos</span>
          <div className="mt-3 flex gap-3">
            {[
              "linear-gradient(135deg, #fbd38d 0%, #f59e0b 100%)",
              "linear-gradient(135deg, #93c5fd 0%, #3b82f6 100%)",
              "linear-gradient(135deg, #6ee7b7 0%, #14b8a6 100%)",
              "linear-gradient(135deg, #c4b5fd 0%, #a855f7 100%)",
            ].map((gradient, i) => (
              <div
                key={i}
                className="relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-md"
                style={{ background: gradient }}
              >
                <div className="flex h-full w-full items-center justify-center bg-black/10 backdrop-blur-[1px]">
                  <Camera className="h-5 w-5 text-white/90 drop-shadow-sm" strokeWidth={1.6} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div>
        <div className="mb-4 flex items-center justify-between">
          <span className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">Verified Buyer Reviews</span>
          <button className="rounded-full border border-ink/15 px-4 py-2 text-xs font-semibold uppercase tracking-button text-ink transition-colors hover:bg-ink hover:text-cream-2">
            Write a review
          </button>
        </div>
        <div className="space-y-4">
          {reviews.map((r, i) => (
            <div key={i} className="rounded-md border border-line/40 bg-cream p-4">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink font-disp text-sm text-cream-2">
                  {r.name[0]}
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink">{r.name}</p>
                  <p className="text-2xs text-ink-dim">{r.date}</p>
                </div>
                <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-hype-green/30 px-2 py-0.5 text-2xs font-bold uppercase tracking-eyebrow text-hype-green-ink">
                  <Check className="h-3 w-3" /> Verified
                </span>
              </div>
              <div className="mt-2 flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star
                    key={j}
                    className={cn("h-3 w-3", j < r.rating ? "text-gold-dark" : "text-line")}
                    fill={j < r.rating ? "currentColor" : "none"}
                    strokeWidth={1.4}
                  />
                ))}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{r.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Recommendations({ product }: { product: Auction }) {
  const related = useMemo(() => getRelatedAuctions(product, 4), [product]);
  if (related.length === 0) return null;
  return (
    <section className="mt-12">
      <div className="mb-6 flex items-end justify-between">
        <div>
          <span className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">More on the floor</span>
          <h2 className="mt-2 font-disp text-2xl leading-tight tracking-tight text-ink">You may also like.</h2>
        </div>
        <Link href="/shop" className="group inline-flex items-center gap-1 text-2xs font-semibold uppercase tracking-eyebrow text-ink-muted hover:text-gold-dark">
          View all <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {related.map((a) => (
          <Link key={a.id} href={`/shop/${getAuctionSlug(a)}`} className="group block">
            <ProductImage
              primaryUrl={a.imageUrl}
              hoverUrl={a.galleryUrls?.[1] ?? getHoverImage(a)}
              gradient={`linear-gradient(135deg, ${a.palette?.[0] ?? "#c4a882"} 0%, ${a.palette?.[1] ?? "#8c7356"} 50%, ${a.palette?.[2] ?? "#5a4a36"} 100%)`}
              aspect="4/5"
              className="border border-line/40 transition-all duration-300 group-hover:-translate-y-[2px] group-hover:border-ink/20 group-hover:shadow-lg"
              bottomGradient={0.4}
            />
            <div className="pt-3">
              <p className="line-clamp-1 font-disp text-base leading-tight tracking-tight text-ink">{a.name}</p>
              <p className="mt-1 text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
                {a.brand} · {a.condition}
              </p>
              <p className="mt-2 font-disp text-lg leading-none tracking-tight text-ink tabular-nums">
                {formatINR(a.currentBid)}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function MobileStickyBar({
  price,
  selectedSize,
  onAddToBag,
  onBuyNow,
}: {
  price: number;
  selectedSize: string | null;
  onAddToBag: () => void;
  onBuyNow: () => void;
}) {
  return (
    <div className="fixed inset-x-0 bottom-[64px] z-30 border-t border-line/60 bg-cream-2/95 px-4 py-3 backdrop-blur-md md:hidden">
      <div className="flex items-center gap-3">
        <div className="flex-1">
          <p className="text-2xs font-bold uppercase tracking-eyebrow text-ink-dim">Selling price</p>
          <p className="mt-0.5 font-disp text-lg leading-none tracking-tight text-ink tabular-nums">{formatINR(price)}</p>
        </div>
        <button
          onClick={onAddToBag}
          className="inline-flex h-12 flex-none items-center justify-center rounded-full border border-ink bg-cream-2 px-4 text-xs font-bold uppercase tracking-button text-ink active:scale-[0.97]"
        >
          Bag
        </button>
        <button
          onClick={onBuyNow}
          className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-ink px-4 text-sm font-bold uppercase tracking-button text-cream-2 shadow-sm active:scale-[0.97]"
        >
          Buy Now
        </button>
      </div>
      {!selectedSize && (
        <p className="mt-1 text-center text-2xs font-semibold uppercase tracking-eyebrow text-live">Select a UK size</p>
      )}
    </div>
  );
}

function QASection() {
  const [qaSearch, setQaSearch] = useState("");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const qaItems = [
    {
      q: "Is this 100% authentic?",
      a: "Yes, every item on HYPE undergoes multi-point physical verification before it reaches you. A digital authenticity certificate is included with every purchase.",
      buyer: "Verified Buyer",
    },
    {
      q: "What size should I buy if I'm UK 9 in Nike?",
      a: "This fits true to size. If you wear a UK 9 in most Nike models, go with UK 9 here as well. The measurements match standard Nike sizing.",
      buyer: "Verified Buyer",
    },
    {
      q: "Does the box come with it?",
      a: "Yes, the original box and all accessories are included unless stated otherwise in the listing. Deadstock items always ship with the original packaging.",
      buyer: "Verified Buyer",
    },
    {
      q: "How long does delivery take?",
      a: "Orders are shipped within 24 hours of authentication. Standard delivery takes 2-4 business days. Express shipping is available at checkout.",
      buyer: "Verified Buyer",
    },
  ];
  const filtered = qaItems.filter(
    (item) =>
      item.q.toLowerCase().includes(qaSearch.toLowerCase()) ||
      item.a.toLowerCase().includes(qaSearch.toLowerCase()),
  );
  return (
    <section className="mt-12 rounded-md border border-line/40 bg-cream-2 p-6 md:p-8">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
            Have Questions?
          </span>
          <h2 className="mt-2 font-disp text-hero leading-tight tracking-tight text-ink">
            Q&A <span className="text-md font-normal text-ink-muted">({qaItems.length})</span>
          </h2>
        </div>
      </div>

      {/* Search */}
      <div className="relative mt-5">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" strokeWidth={1.6} />
        <input
          type="text"
          value={qaSearch}
          onChange={(e) => setQaSearch(e.target.value)}
          placeholder="Search questions..."
          className="h-11 w-full rounded-lg border border-line/70 bg-cream pl-10 pr-4 text-base text-ink outline-none transition-all focus:border-gold/40 focus:ring-2 focus:ring-gold/20"
        />
      </div>

      {/* Q&A items */}
      <div className="mt-5 space-y-3">
        {filtered.map((item, i) => (
          <div key={i} className="overflow-hidden rounded-lg border border-line/40 bg-cream">
            <button
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="flex w-full items-center justify-between px-5 py-4 text-left transition-colors hover:bg-cream-2"
            >
              <div className="flex items-start gap-3">
                <MessageSquare className="mt-0.5 h-4 w-4 flex-none text-gold-dark" strokeWidth={1.6} />
                <div>
                  <p className="text-base font-semibold text-ink">{item.q}</p>
                  <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-hype-green/30 px-2 py-0.5 text-2xs font-bold uppercase tracking-eyebrow text-hype-green-ink">
                    <Check className="h-2.5 w-2.5" /> {item.buyer}
                  </span>
                </div>
              </div>
              <ChevronDown
                className={cn(
                  "h-4 w-4 flex-none text-ink-muted transition-transform duration-200",
                  openIndex === i && "rotate-180",
                )}
                strokeWidth={1.6}
              />
            </button>
            {openIndex === i && (
              <div className="border-t border-line/40 px-5 py-4">
                <p className="text-sm leading-relaxed text-ink-muted">{item.a}</p>
              </div>
            )}
          </div>
        ))}
        {filtered.length === 0 && (
          <p className="py-6 text-center text-sm text-ink-muted">No questions match your search.</p>
        )}
      </div>

      {/* Ask button */}
      <div className="mt-6 text-center">
        <button className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-6 py-3 text-xs font-semibold uppercase tracking-button text-ink transition-colors hover:bg-ink hover:text-cream-2">
          <MessageSquare className="h-3.5 w-3.5" strokeWidth={1.6} />
          Ask a question
        </button>
      </div>
    </section>
  );
}

function RatingStars({ rating }: { rating: number }) {
  return (
    <span className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => {
        const filled = i < Math.floor(rating);
        const half = !filled && i + 0.5 <= rating;
        return (
          <Star
            key={i}
            className={cn("h-3.5 w-3.5", filled || half ? "text-gold-dark" : "text-line")}
            fill={filled || half ? "currentColor" : "none"}
            strokeWidth={1.4}
          />
        );
      })}
    </span>
  );
}

function generateReviews(name: string) {
  const seed = name.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const reviewers = ["Aarav M.", "Isha K.", "Rohan S.", "Priya T.", "Dev B.", "Neha R."];
  const bodies = [
    "Authentic product, arrived in pristine condition. The verification certificate was a nice touch.",
    "Box and tags were intact. HYPE's authentication process gives real confidence.",
    "Fast shipping and great communication. Will buy again.",
    "Exactly as described. The fit is true to size.",
    "Premium packaging and careful handling. Highly recommended.",
  ];
  return [0, 1, 2].map((i) => ({
    name: reviewers[(seed + i) % reviewers.length],
    rating: [5, 5, 4, 5, 4][(seed + i) % 5],
    date: ["2 days ago", "1 week ago", "2 weeks ago"][i],
    body: bodies[(seed + i) % bodies.length],
  }));
}

