import { notFound } from "next/navigation";
import nextDynamic from "next/dynamic";
import Link from "next/link";
import { Headphones, MessageCircle } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { Footer } from "@/components/layout/footer";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { ProductDetail } from "@/components/shop/product-detail";
import {
  AuctionDetail,
  AuctionProvenance,
  BidHistory,
  MarketContext,
  ShippingSection,
  RelatedAuctions,
} from "@/components/auction/auction-detail";
import { ErrorBoundary } from "@/components/motion/error-boundary";
import { RecentlyViewed } from "@/components/shared/recently-viewed";
import { RecordView } from "@/components/shared/record-view";
import { PurchaseProtection } from "@/components/shared/purchase-protection";
import { getAllAuctionSlugs, getAuctionBySlug, getRelatedAuctions } from "@/lib/mock-data";

const PriceHistoryChart = nextDynamic(
  () => import("@/components/auction/price-history-chart").then((mod) => mod.PriceHistoryChart),
  { loading: () => <ChartLoadingState /> },
);

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  return getAllAuctionSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const product = getAuctionBySlug(slug);
  if (!product) return { title: "Product Not Found — HYPE" };
  return {
    title: `${product.name} — HYPE Shop`,
    description: `${product.name}. ${product.brand} ${product.category}, ${product.size}. Buy now on HYPE.`,
  };
}

export default async function ShopProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getAuctionBySlug(slug);
  if (!product) notFound();

  if (product.status === "live") {
    const related = getRelatedAuctions(product, 4);

    return (
      <div className="page">
        <RecordView
          slug={product.id}
          name={product.name}
          brand={product.brand}
          price={product.currentBid}
          hue={product.imageHue ?? ""}
          emoji={product.image ?? ""}
        />
        <SiteHeader />
        <Breadcrumb
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Live Auctions", href: "/live-auctions" },
            { label: product.category, href: `/shop?category=${product.category.toLowerCase()}` },
            { label: product.name },
          ]}
        />
        <main className="has-mobile-bid-sheet flex-1 bg-cream-2">
          <div className="wrap py-10 pb-20">
            <AuctionDetail auction={product} />

            <AuctionProvenance auction={product} />
            <BidHistory auction={product} />
            <MarketContext auction={product} />
            <ErrorBoundary label="Price history">
              <PriceHistoryChart auction={product} />
            </ErrorBoundary>
            <ShippingSection auction={product} />
            {product.currentBid >= 100000 && (
              <section className="mt-12 rounded-2xl border border-line/60 bg-white p-6 md:p-8">
                <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-gold/15">
                      <Headphones className="h-5 w-5 text-gold-dark" strokeWidth={1.6} />
                    </div>
                    <div>
                      <p className="text-sm font-bold uppercase tracking-[0.18em] text-gold-dark">Premium lot · Concierge</p>
                      <h3 className="mt-1 font-disp text-xl font-extrabold tracking-tighter text-ink">
                        Talk to a specialist
                      </h3>
                      <p className="mt-1.5 max-w-[520px] text-base leading-relaxed text-muted">
                        Lots above ₹1,00,000 get a dedicated HYPE specialist — authentication walkthrough, condition notes, and bid strategy.
                      </p>
                    </div>
                  </div>
                  <Link
                    href="/contact"
                    className="inline-flex h-12 flex-none items-center gap-2 rounded-full bg-ink px-6 text-base font-bold text-white transition-colors hover:bg-black"
                  >
                    Book a call <Headphones className="h-4 w-4" strokeWidth={2} />
                  </Link>
                </div>
              </section>
            )}
            {related.length > 0 && <RelatedAuctions auctions={related} />}
            <PurchaseProtection />
            <RecentlyViewed excludeSlug={product.id} />
          </div>
        </main>
        <Footer />
        <a
          href={`https://wa.me/919999999999?text=${encodeURIComponent(`Hi HYPE — I have a question about ${product.name} (Lot ${product.lotNumber ?? product.id})`)}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with HYPE on WhatsApp"
          className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105"
        >
          <MessageCircle className="h-6 w-6" strokeWidth={2} />
        </a>
      </div>
    );
  }

  return (
    <div className="page">
      <RecordView
        slug={product.id}
        name={product.name}
        brand={product.brand}
        price={product.currentBid}
        hue={product.imageHue ?? ""}
        emoji={product.image ?? ""}
      />
      <SiteHeader />
      <Breadcrumb
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Shop", href: "/shop" },
          { label: product.category, href: `/shop?category=${product.category.toLowerCase()}` },
          { label: product.name },
        ]}
      />
      <main className="has-mobile-bid-sheet flex-1 bg-cream-2">
        <div className="wrap py-8 pb-20 md:py-12">
          <ProductDetail product={product} />
        </div>
      </main>
      <Footer />
    </div>
  );
}

function ChartLoadingState() {
  return (
    <section className="mt-8 rounded-md border border-line/40 bg-cream-2 p-8">
      <div className="mb-5 flex items-end justify-between gap-6">
        <div className="min-w-0 flex-1">
          <div className="h-3 w-28 rounded-full bg-line/70" />
          <div className="mt-3 h-7 w-full max-w-sm rounded-md bg-line/60" />
        </div>
        <div className="hidden h-8 w-24 rounded-full bg-line/60 sm:block" />
      </div>
      <div className="h-[260px] rounded-md bg-line/40" />
    </section>
  );
}
