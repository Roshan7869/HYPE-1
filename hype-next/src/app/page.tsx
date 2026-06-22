import { SiteHeader } from "@/components/layout/site-header";
import { Footer } from "@/components/layout/footer";
import { StoryCarousel } from "@/components/home/story-carousel";
import { HeroV2 } from "@/components/home/hero-v2";
import { CategoryCarousel } from "@/components/home/category-carousel";
import { CuratedCollections } from "@/components/home/curated-collections";
import { NewArrivals } from "@/components/home/new-arrivals";
import { MarketMoves } from "@/components/home/market-moves";
import { StayAhead } from "@/components/home/stay-ahead";
import { TrustSignals } from "@/components/home/trust-signals";
import { LiveRightNow } from "@/components/home/live-right-now";
import { BrandManifesto } from "@/components/home/brand-manifesto";
import { SectionReveal } from "@/components/motion";
import { AUCTIONS } from "@/lib/mock-data";

export default function HomePage() {
  const liveAuctions = AUCTIONS.filter((a) => a.status === "live").slice(0, 6);

  return (
    <div className="page">
      <SiteHeader />
      <main className="flex-1">
        <StoryCarousel />
        <HeroV2 auctions={liveAuctions} />
        <BrandManifesto />
        <CategoryCarousel />
        <CuratedCollections />
        <NewArrivals />
        <LiveRightNow />
        <SectionReveal><MarketMoves /></SectionReveal>
        <TrustSignals />
        <SectionReveal><StayAhead /></SectionReveal>
      </main>
      <Footer />
    </div>
  );
}
