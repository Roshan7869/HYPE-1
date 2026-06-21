import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import { Footer } from "@/components/layout/footer";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { BRANDS } from "@/lib/brands";
import { AUCTIONS } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "Shop by Brand — HYPE",
  description:
    "The houses collectors trust. Rolex, Patek Philippe, Hermès, Chanel, Jordan, Banksy, and more — every lot authenticated by HYPE specialists.",
};

export default function BrandsPage() {
  return (
    <div className="page">
      <SiteHeader />
      <Breadcrumb crumbs={[{ label: "Home", href: "/" }, { label: "Brands" }]} />
      <main className="flex-1 wrap py-12 md:py-20">
        <header className="mb-12 max-w-2xl">
          <p className="text-2xs font-semibold uppercase tracking-eyebrow text-gold-dark">
            Shop by Brand
          </p>
          <h1 className="mt-3 font-disp text-display font-normal leading-[0.95] tracking-tighter text-ink md:text-poster-md">
            The houses collectors trust.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-ink-muted">
            From Rolex to Banksy, Hermès to Jordan — every brand on HYPE is
            represented by authenticated lots, vetted sellers, and specialist
            expertise.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {BRANDS.map((brand) => {
            const lotCount = AUCTIONS.filter(
              (a) => a.brand === brand.name && (a.status === "live" || a.status === "upcoming"),
            ).length;
            return (
              <a
                key={brand.slug}
                href={`/brands/${brand.slug}`}
                className="group flex flex-col rounded-xl border border-line/60 bg-cream-2 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-lg"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
                      {brand.category}
                    </p>
                    <h2 className="mt-2 font-disp text-2xl font-normal leading-tight tracking-tight text-ink">
                      {brand.name}
                    </h2>
                  </div>
                  <span className="rounded-full border border-line/60 bg-cream-3 px-2.5 py-1 text-2xs font-bold uppercase tracking-eyebrow text-ink-muted">
                    {lotCount} {lotCount === 1 ? "lot" : "lots"}
                  </span>
                </div>
                <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-ink-muted">
                  {brand.description}
                </p>
                <div className="mt-4 flex items-center gap-2 text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
                  <span>{brand.country}</span>
                  <span className="h-2 w-px bg-line" />
                  <span>Est. {brand.foundedYear}</span>
                </div>
              </a>
            );
          })}
        </div>
      </main>
      <Footer />
    </div>
  );
}
