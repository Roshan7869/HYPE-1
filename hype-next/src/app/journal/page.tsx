import Link from "next/link";
import { ArrowRight, Clock, BookOpen } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { Footer } from "@/components/layout/footer";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import {
  JOURNAL_STORIES,
  JOURNAL_CATEGORIES,
  type JournalCategory,
} from "@/lib/journal-data";
import { AUCTIONS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "Journal — HYPE",
  description:
    "Long reads, buyer&apos;s guides, and market notes from the HYPE editorial desk.",
};

/**
 * Task 2.6.1 — Journal/Stories route.
 * Additive: new /journal section. Editorial content separate from the auction floor.
 * No removal of existing pages or chrome.
 */
export default function JournalPage() {
  const featured = JOURNAL_STORIES[0];
  const rest = JOURNAL_STORIES.slice(1);

  return (
    <div className="page">
      <SiteHeader />

      <Breadcrumb crumbs={[{ label: "Home", href: "/" }, { label: "Journal" }]} />

      <main className="flex-1">
        {/* Editorial header */}
        <section className="bg-cream-2 py-16">
          <div className="wrap">
            <p className="flex items-center gap-2 text-2xs font-bold uppercase tracking-eyebrow text-gold-dark">
              <BookOpen className="h-3.5 w-3.5" />
              The HYPE Journal
            </p>
            <h1 className="mt-3 max-w-display font-disp text-headline md:text-display lg:text-poster-md font-extrabold leading-[0.95] tracking-tighter text-ink">
              Stories from the<br />
              <span className="italic text-ink-muted">grail economy.</span>
            </h1>
            <p className="mt-4 max-w-prose text-base leading-relaxed text-ink-muted">
              Long reads on the people, the products, and the market forces behind India&apos;s most-watched auction floor. Published every other Wednesday.
            </p>

            {/* Category chips */}
            <div className="mt-7 flex flex-wrap gap-2">
              {JOURNAL_CATEGORIES.map((c: JournalCategory) => (
                <span
                  key={c}
                  className={cn(
                    "rounded-full border px-3.5 py-1.5 text-xs font-bold uppercase tracking-eyebrow transition-colors",
                    c === "All"
                      ? "border-ink bg-ink text-cream-2"
                      : "border-line-soft bg-white text-ink-muted hover:border-ink hover:text-ink",
                  )}
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Featured story */}
        <section className="bg-cream-2 pb-12">
          <div className="wrap">
            <Link
              href={`/journal/${featured.slug}`}
              className="group grid grid-cols-1 gap-8 overflow-hidden rounded-hype-lg border border-line-soft bg-white p-6 transition-all hover:border-ink/30 hover:shadow-lg active:scale-[0.97] md:grid-cols-[1.1fr_1fr] md:p-8"
            >
              <div
                className="relative aspect-[4/3] overflow-hidden rounded-lg"
                style={{ background: featured.hero }}
              >
                <span className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full border border-cream-2/30 bg-cream-2/15 px-2.5 py-1 text-2xs font-bold uppercase tracking-eyebrow text-cream-2 backdrop-blur-sm">
                  Featured
                </span>
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-2xs font-bold uppercase tracking-eyebrow text-gold">
                    {featured.category}
                  </p>
                  <p className="mt-1 font-disp text-xl font-extrabold leading-tight text-cream-2">
                    {featured.title}
                  </p>
                </div>
              </div>
              <div className="flex flex-col justify-center">
                <p className="text-2xs font-bold uppercase tracking-eyebrow text-gold-dark">
                  Latest
                </p>
                <h2 className="mt-2 font-disp text-headline font-extrabold leading-[1.05] tracking-tighter text-ink">
                  {featured.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-ink-muted">
                  {featured.subtitle}
                </p>
                <div className="mt-5 flex items-center gap-3 text-xs text-ink-dim">
                  <span className="font-semibold text-ink">{featured.author}</span>
                  <span className="h-3 w-px bg-line" />
                  <span>{featured.publishedOn}</span>
                  <span className="h-3 w-px bg-line" />
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {featured.readTime} min read
                  </span>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold uppercase tracking-eyebrow text-ink transition-colors group-hover:text-gold-dark">
                  Read story
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          </div>
        </section>

        {/* Story grid */}
        <section className="bg-cream-3 py-16">
          <div className="wrap">
            <div className="mb-8 flex items-end justify-between">
              <div>
                <p className="text-2xs font-bold uppercase tracking-eyebrow text-ink-dim">
                  More from the desk
                </p>
                <h2 className="mt-2 font-disp text-2xl font-extrabold leading-tight tracking-tighter text-ink">
                  All stories
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {rest.map((s) => {
                const featuredAuction = s.featuredAuction
                  ? AUCTIONS.find((a) => a.id === s.featuredAuction)
                  : null;
                return (
                  <Link
                    key={s.id}
                    href={`/journal/${s.slug}`}
                    className="group flex flex-col overflow-hidden rounded-xl border border-line-soft bg-white transition-all hover:border-ink/30 hover:shadow-md active:scale-[0.97]"
                  >
                    <div
                      className="relative aspect-[5/3] overflow-hidden"
                      style={{ background: s.hero }}
                    >
                      <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full border border-cream-2/30 bg-cream-2/15 px-2 py-0.5 text-2xs font-bold uppercase tracking-eyebrow text-cream-2 backdrop-blur-sm">
                        {s.category}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="font-disp text-lg font-extrabold leading-[1.15] tracking-tight text-ink transition-colors group-hover:text-gold-dark">
                        {s.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-muted">
                        {s.subtitle}
                      </p>
                      <div className="mt-auto flex items-center gap-3 pt-4 text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
                        <span>{s.publishedOn}</span>
                        <span className="h-2 w-px bg-line" />
                        <span className="flex items-center gap-1">
                          <Clock className="h-2.5 w-2.5" />
                          {s.readTime} min
                        </span>
                      </div>
                      {featuredAuction && (
                        <div className="mt-3 flex items-center gap-2 rounded-lg border border-gold/20 bg-gold/5 px-3 py-2 text-xs">
                          <span className="text-ink-dim">Featured lot:</span>
                          <span className="font-semibold text-ink">
                            {featuredAuction.name}
                          </span>
                        </div>
                      )}
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* Newsletter strip */}
        <section className="bg-ink py-16 text-cream-2">
          <div className="wrap text-center">
            <p className="text-2xs font-bold uppercase tracking-eyebrow text-gold">
              Twice a month
            </p>
            <h2 className="mt-3 font-disp text-headline font-extrabold leading-tight tracking-tighter text-cream-2">
              The Journal in your inbox.
            </h2>
            <p className="mx-auto mt-3 max-w-prose text-base text-cream-2/65">
              Long reads, market notes, and the occasional hot take. No noise, no daily digest.
            </p>
            <form className="mx-auto mt-7 flex max-w-md flex-col gap-2 sm:flex-row">
              <input
                type="email"
                placeholder="you@email.com"
                className="h-12 flex-1 rounded-full border border-cream-2/20 bg-cream-2/5 px-5 text-sm text-cream-2 placeholder:text-cream-2/40 focus:border-gold/50 focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gold px-6 text-sm font-bold uppercase tracking-eyebrow text-ink transition-all hover:shadow-gold active:scale-[0.97]"
              >
                Subscribe
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </form>
            <p className="mt-3 text-2xs uppercase tracking-eyebrow text-cream-2/40">
              No spam · Unsubscribe anytime
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}