import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen, Tag } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { Footer } from "@/components/layout/footer";
import {
  getStoryBySlug,
  getRelatedStories,
  JOURNAL_STORIES,
} from "@/lib/journal-data";
import { AUCTIONS } from "@/lib/mock-data";

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return JOURNAL_STORIES.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: Props) {
  const story = getStoryBySlug(params.slug);
  if (!story) return { title: "Story not found" };
  return {
    title: `${story.title} — HYPE Journal`,
    description: story.subtitle,
  };
}

export default function JournalStoryPage({ params }: Props) {
  const story = getStoryBySlug(params.slug);
  if (!story) notFound();

  const related = getRelatedStories(story, 3);
  const featuredAuction = story.featuredAuction
    ? AUCTIONS.find((a) => a.id === story.featuredAuction)
    : null;

  return (
    <div className="page">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section
          className="relative overflow-hidden py-20 text-cream-2"
          style={{ background: story.hero }}
        >
          <div className="wrap">
            <Link
              href="/journal"
              className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-cream-2/70 transition-all hover:text-cream-2 active:scale-[0.97]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to journal
            </Link>
            <p className="text-2xs font-bold uppercase tracking-eyebrow text-gold">
              {story.category} · {story.readTime} min read
            </p>
            <h1 className="mt-3 max-w-display font-disp text-headline md:text-display font-extrabold leading-[1.02] tracking-tighter text-cream-2">
              {story.title}
            </h1>
            <p className="mt-4 max-w-prose text-md leading-relaxed text-cream-2/75">
              {story.subtitle}
            </p>
            <div className="mt-6 flex items-center gap-3 text-sm text-cream-2/60">
              <span className="font-semibold text-cream-2">{story.author}</span>
              <span className="h-3 w-px bg-cream-2/30" />
              <span>{story.publishedOn}</span>
            </div>
          </div>
        </section>

        {/* Body */}
        <section className="bg-cream-2 py-16">
          <div className="wrap">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_300px]">
              <article className="max-w-prose space-y-6 text-md leading-relaxed text-ink">
                {story.body.map((p, i) => (
                  <p
                    key={i}
                    className={i === 0 ? "text-lg text-ink" : ""}
                    dangerouslySetInnerHTML={{ __html: p }}
                  />
                ))}

                {/* Tags */}
                <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-line-soft pt-6">
                  <span className="flex items-center gap-1.5 text-2xs font-bold uppercase tracking-eyebrow text-ink-dim">
                    <Tag className="h-3 w-3" />
                    Tags
                  </span>
                  {story.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-line-soft bg-white px-3 py-1 text-xs font-semibold text-ink-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </article>

              {/* Sidebar */}
              <aside className="space-y-6">
                {featuredAuction && (
                  <div className="rounded-hype-lg border border-gold/30 bg-gold/[0.06] p-5">
                    <p className="text-2xs font-bold uppercase tracking-eyebrow text-gold-dark">
                      Featured lot
                    </p>
                    <p className="mt-2 font-disp text-lg font-extrabold leading-tight text-ink">
                      {featuredAuction.name}
                    </p>
                    <p className="mt-1 text-sm text-ink-muted">
                      {featuredAuction.brand} · {featuredAuction.size}
                    </p>
                    <Link
                      href={`/live-auctions/${featuredAuction.id}`}
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-eyebrow text-ink transition-all hover:text-gold-dark active:scale-[0.97]"
                    >
                      View on the floor
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                )}

                <div className="rounded-hype-lg border border-line-soft bg-white p-5">
                  <div className="mb-3 flex items-center gap-2 text-2xs font-bold uppercase tracking-eyebrow text-ink-muted">
                    <BookOpen className="h-3.5 w-3.5" />
                    About the author
                  </div>
                  <p className="text-base leading-relaxed text-ink">
                    {story.author} writes for the HYPE editorial desk.
                  </p>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Related */}
        {related.length > 0 && (
          <section className="bg-cream-3 py-16">
            <div className="wrap">
              <h2 className="font-disp text-hero font-extrabold leading-tight tracking-tighter text-ink">
                More {story.category} stories
              </h2>
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
                {related.map((s) => (
                  <Link
                    key={s.id}
                    href={`/journal/${s.slug}`}
                    className="group flex flex-col overflow-hidden rounded-xl border border-line-soft bg-white transition-all hover:border-ink/30 hover:shadow-md active:scale-[0.97]"
                  >
                    <div
                      className="aspect-[5/3]"
                      style={{ background: s.hero }}
                    />
                    <div className="p-4">
                      <h3 className="font-disp text-md font-extrabold leading-tight tracking-tight text-ink transition-colors group-hover:text-gold-dark">
                        {s.title}
                      </h3>
                      <p className="mt-1 text-xs uppercase tracking-eyebrow text-ink-dim">
                        {s.readTime} min · {s.publishedOn}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}