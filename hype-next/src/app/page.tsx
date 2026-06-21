import { SiteHeader } from "@/components/layout/site-header";
import { Footer } from "@/components/layout/footer";
import { StoryCarousel } from "@/components/home/story-carousel";
import { HeroV2 } from "@/components/home/hero-v2";
import { StatsBar } from "@/components/home/stats-bar";
import { HowItWorks } from "@/components/home/how-it-works";
import { CategoryCarousel } from "@/components/home/category-carousel";
import { BrandsRow } from "@/components/home/brands-row";
import { CuratedCollections } from "@/components/home/curated-collections";
import { NewArrivals } from "@/components/home/new-arrivals";
import { MarketMoves } from "@/components/home/market-moves";
import { StayAhead } from "@/components/home/stay-ahead";
import { TrustSignals } from "@/components/home/trust-signals";
import { LiveRightNow } from "@/components/home/live-right-now";
import { HypeStory } from "@/components/home/hype-story";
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
        <SectionReveal><StatsBar /></SectionReveal>
        <CategoryCarousel />
        <BrandsRow />
        <CuratedCollections />
        <NewArrivals />
        <LiveRightNow />
        <SectionReveal><HowItWorks /></SectionReveal>
        <SectionReveal><MarketMoves /></SectionReveal>
        <TrustSignals />
        <HypeStory />
        <SectionReveal><StayAhead /></SectionReveal>
      </main>
      <Footer />
    </div>
  );
}
