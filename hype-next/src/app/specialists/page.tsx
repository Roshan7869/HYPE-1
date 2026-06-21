import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Award, ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { Footer } from "@/components/layout/footer";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { SPECIALISTS } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "Meet the Specialists — HYPE",
  description:
    "The people who authenticate your wins. HYPE's named specialists bring 8-12 years of experience in sneakers, watches, bags, art, and jewelry.",
};

export default function SpecialistsPage() {
  return (
    <div className="page">
      <SiteHeader />
      <Breadcrumb crumbs={[{ label: "Home", href: "/" }, { label: "Specialists" }]} />
      <main className="flex-1 wrap py-12 md:py-20">
        <header className="mb-12 max-w-2xl">
          <p className="text-2xs font-semibold uppercase tracking-eyebrow text-gold-dark">
            Meet the Specialists
          </p>
          <h1 className="mt-3 font-disp text-display font-normal leading-[0.95] tracking-tighter text-ink md:text-poster-md">
            The people who authenticate your wins.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-ink-muted">
            Every lot on HYPE is inspected by a named specialist — not an
            algorithm. Our team brings decades of combined experience from
            Christie&apos;s, StockX, and the world&apos;s great auction houses.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {SPECIALISTS.map((specialist) => (
            <div
              key={specialist.slug}
              id={specialist.slug}
              className="flex flex-col gap-4 rounded-xl border border-line/60 bg-cream-2 p-6 md:flex-row"
            >
              {/* Avatar */}
              <div className="flex h-16 w-16 flex-none items-center justify-center rounded-full border border-gold/30 bg-gold/10 font-disp text-xl font-normal italic text-gold-dark">
                {specialist.initials}
              </div>

              {/* Info */}
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="font-disp text-xl font-normal leading-tight tracking-tight text-ink">
                      {specialist.name}
                    </h2>
                    <p className="mt-0.5 text-2xs font-semibold uppercase tracking-eyebrow text-gold-dark">
                      {specialist.title}
                    </p>
                  </div>
                  <span className="flex items-center gap-1 rounded-full border border-line/60 bg-cream-3 px-2 py-0.5 text-2xs font-bold uppercase tracking-eyebrow text-ink-muted">
                    <Award className="h-3 w-3" strokeWidth={2} />
                    {specialist.yearsAtHype} yrs
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {specialist.bio}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {specialist.specialties.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-line/60 bg-cream-3 px-2.5 py-1 text-2xs font-semibold uppercase tracking-eyebrow text-ink-muted"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-line/40 pt-3">
                  <span className="flex items-center gap-1.5 text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
                    <MapPin className="h-3 w-3" strokeWidth={1.8} />
                    {specialist.location}
                  </span>
                  <Link
                    href="/contact"
                    className="group/spec inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-button text-gold-dark transition-colors hover:text-ink"
                  >
                    Book a consultation
                    <ArrowUpRight
                      className="h-3 w-3 transition-transform duration-200 group-hover/spec:translate-x-0.5 group-hover/spec:-translate-y-0.5"
                      strokeWidth={2}
                    />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
