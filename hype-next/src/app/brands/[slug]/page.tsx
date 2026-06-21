import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/layout/site-header";
import { Footer } from "@/components/layout/footer";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { ProductCardV2 } from "@/components/shared/product-card-v2";
import { PurchaseProtection } from "@/components/shared/purchase-protection";
import { getBrandBySlug, getAllBrandSlugs, BRANDS } from "@/lib/brands";
import { AUCTIONS } from "@/lib/mock-data";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllBrandSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const brand = getBrandBySlug(slug);
  if (!brand) return { title: "Brand not found — HYPE" };
  return {
    title: `${brand.name} — HYPE`,
    description: brand.description.slice(0, 160),
  };
}

export default async function BrandPage({ params }: PageProps) {
  const { slug } = await params;
  const brand = getBrandBySlug(slug);
  if (!brand) notFound();

  const lots = AUCTIONS.filter((a) => a.brand === brand.name);
  const liveLots = lots.filter((a) => a.status === "live" || a.status === "upcoming");

  return (
    <div className="page">
      <SiteHeader />
      <Breadcrumb
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Brands", href: "/brands" },
          { label: brand.name },
        ]}
      />
      <main className="flex-1">
        {/* Brand hero */}
        <section className="wrap py-12 md:py-16">
          <div className="max-w-3xl">
            <p className="text-2xs font-semibold uppercase tracking-eyebrow text-gold-dark">
              {brand.category} · {brand.country} · Est. {brand.foundedYear}
            </p>
            <h1 className="mt-3 font-disp text-poster-md font-normal leading-[0.9] tracking-tighter text-ink md:text-display">
              {brand.name}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted md:text-lg">
              {brand.description}
            </p>
            <div className="mt-6 flex items-center gap-4">
              <span className="rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-xs font-bold uppercase tracking-eyebrow text-gold-dark">
                {liveLots.length} {liveLots.length === 1 ? "lot" : "lots"} on the floor
              </span>
            </div>
          </div>
        </section>

        {/* Lot grid */}
        {liveLots.length > 0 ? (
          <section className="wrap pb-16">
            <h2 className="mb-6 font-disp text-xl font-normal tracking-tight text-ink">
              Available lots from {brand.name}
            </h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {liveLots.map((auction, i) => (
                <ProductCardV2
                  key={auction.id}
                  auction={auction}
                  variant="auction-light"
                  mode={auction.status === "live" ? "auction" : "buy-now"}
                  index={i}
                />
              ))}
            </div>
          </section>
        ) : (
          <section className="wrap pb-16">
            <div className="rounded-md border border-line/40 bg-cream-2 p-12 text-center">
              <p className="font-disp text-xl tracking-tight text-ink">
                No {brand.name} lots on the floor right now.
              </p>
              <p className="mt-2 text-sm text-ink-muted">
                New {brand.name} consignments arrive weekly. Check back soon.
              </p>
            </div>
          </section>
        )}

        {/* Other brands */}
        <section className="wrap pb-20">
          <h2 className="mb-5 font-disp text-lg font-normal tracking-tight text-ink">
            Explore other brands
          </h2>
          <div className="flex flex-wrap gap-2">
            {BRANDS.filter((b) => b.slug !== brand.slug).map((b) => (
              <a
                key={b.slug}
                href={`/brands/${b.slug}`}
                className="rounded-full border border-line/60 bg-cream-2 px-4 py-2 text-sm font-medium text-ink-muted transition-all duration-200 hover:border-gold/40 hover:text-ink"
              >
                {b.name}
              </a>
            ))}
          </div>
        </section>

        <section className="wrap pb-20">
          <PurchaseProtection />
        </section>
      </main>
      <Footer />
    </div>
  );
}
