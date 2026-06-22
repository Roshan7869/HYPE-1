import { notFound } from "next/navigation";
import nextDynamic from "next/dynamic";
import Link from "next/link";
import { Headphones, MessageCircle } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { Footer } from "@/components/layout/footer";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { RecentlyViewed } from "@/components/shared/recently-viewed";
import { RecordView } from "@/components/shared/record-view";
import { PurchaseProtection } from "@/components/shared/purchase-protection";
import { CategorySpecs } from "@/components/auction/category-specs";
import {
  AuctionDetail,
  AuctionProvenance,
  BidHistory,
  MarketContext,
  ShippingSection,
  RelatedAuctions,
} from "@/components/auction/auction-detail";
import { ComparableSales } from "@/components/auction/comparable-sales";
import { WinnerTestimonials } from "@/components/auction/winner-testimonials";
import { ErrorBoundary } from "@/components/motion/error-boundary";
import { getAllAuctionSlugs, getAuctionBySlug, getRelatedAuctions } from "@/lib/mock-data";

const PriceHistoryChart = nextDynamic(
  () => import("@/components/auction/price-history-chart").then((mod) => mod.PriceHistoryChart),
  { loading: () => <ChartLoadingState /> },
);

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllAuctionSlugs().map((slug) => ({ slug }));
}

// Additive: render dynamically during build (skips static prerender for the
// 24 auction PDPs that contain client components with timers/effects).
// No behavioral change for end users — pages still SSR + hydrate normally.
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const auction = getAuctionBySlug(slug);
  if (!auction) return { title: "Auction Not Found — HYPE" };
  return {
    title: `${auction.name} — HYPE Live Auctions`,
    description: `${auction.name}. ${auction.brand} ${auction.category}, ${auction.size}, ${auction.condition} condition. ${auction.description ?? ""}`.slice(0, 200),
  };
}

export default async function AuctionDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const auction = getAuctionBySlug(slug);
  if (!auction) notFound();

  const related = getRelatedAuctions(auction, 4);

  return (
    <div className="page">
      <RecordView
        slug={auction.id}
        name={auction.name}
        brand={auction.brand}
        price={auction.currentBid}
        hue={auction.imageHue ?? ""}
        emoji={auction.image ?? ""}
      />
      <SiteHeader />

      <Breadcrumb
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Live Auctions", href: "/live-auctions" },
          { label: auction.category, href: `/shop?category=${auction.category.toLowerCase()}` },
          { label: auction.name },
        ]}
      />

      <main className="has-mobile-bid-sheet flex-1 bg-cream-2">
        <div className="wrap py-10 pb-20">
          <AuctionDetail auction={auction} />

           <CategorySpecs auction={auction} />
           <AuctionProvenance auction={auction} />
          <BidHistory auction={auction} />
          <MarketContext auction={auction} />
          <ErrorBoundary label="Price history">
            <PriceHistoryChart auction={auction} />
          </ErrorBoundary>
          <ComparableSales auction={auction} />
          <WinnerTestimonials />
          <ShippingSection auction={auction} />
          {auction.currentBid >= 100000 && (
            <section className="mt-12 rounded-2xl border border-line/60 bg-white p-6 md:p-8">
              <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-gold/15">
                    <Headphones className="h-5 w-5 text-gold-dark" strokeWidth={1.6} />
                  </div>
                  <div>
                    <p className="text-sm font-bold uppercase tracking-eyebrow text-gold-dark">Premium lot · Concierge</p>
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

          {/* HYPE Promise — purchase protection trust band */}
          <PurchaseProtection />

          {/* Additive: recently viewed (localStorage-backed, renders nothing on first visit) */}
          <RecentlyViewed excludeSlug={auction.id} />
        </div>
      </main>

      <Footer />

      {/* Floating WhatsApp — always visible on PDP */}
      <a
        href={`https://wa.me/919999999999?text=${encodeURIComponent(`Hi HYPE — I have a question about ${auction.name} (Lot ${auction.lotNumber ?? auction.id})`)}`}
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
