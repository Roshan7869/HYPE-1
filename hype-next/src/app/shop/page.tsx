import { Footer } from "@/components/layout/footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { ShopView } from "@/components/shop/shop-view";
import { ShopEditorialStrip } from "@/components/shop/shop-editorial-strip";
import { ErrorBoundary } from "@/components/motion/error-boundary";
import { RecentlyViewed } from "@/components/shared/recently-viewed";
import { AUCTIONS } from "@/lib/mock-data";

export const metadata = {
  title: "Shop — HYPE",
  description:
    "Browse hand-authenticated sneakers, streetwear, watches, and collectibles on HYPE — India's auction house for the rare and coveted.",
};

export default function ShopPage() {
  const live = AUCTIONS.filter((a) => a.status === "live");
  const upcoming = AUCTIONS.filter((a) => a.status === "upcoming");
  const allShop = [...live, ...upcoming];

  return (
    <div className="page">
      <SiteHeader />

      <Breadcrumb crumbs={[{ label: "Home", href: "/" }, { label: "Shop" }]} />

      <main className="flex-1 bg-shop-bg">
        {/* Compact title bar — 1 line, then immediately filters + grid */}
        <section className="pt-4 pb-2">
          <div className="wrap flex items-center justify-between">
            <h1 className="font-disp text-2xl tracking-tight text-ink">Shop</h1>
            <p className="text-sm text-ink-muted">
              {allShop.length} {allShop.length === 1 ? "item" : "items"}
            </p>
          </div>
        </section>

        <section className="pb-16">
          <div className="wrap">
            <ErrorBoundary label="Shop grid">
              <ShopView auctions={allShop} />
            </ErrorBoundary>
          </div>
        </section>

        {/* Editorial sets + brand row + trust strip + recently-sold */}
        <ShopEditorialStrip />

        {/* Additive: recently viewed rail (S-02) */}
        <RecentlyViewed />
      </main>

      <Footer />
    </div>
  );
}
