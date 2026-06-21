import Link from "next/link";
import { Sparkles, ArrowRight, Quote } from "lucide-react";
import { SectionReveal } from "@/components/motion";

/**
 * Task 2.1.2 — "HYPE Story" editorial band.
 * Additive: 3-column brand-voice section sitting above the footer.
 * Left: short manifesto. Middle: 3 numbered tenets. Right: pull-quote.
 */
export function HypeStory() {
  return (
    <SectionReveal>
      <section className="bg-cream-3 py-20">
        <div className="wrap">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-gold-dark">
                <Sparkles className="h-3.5 w-3.5" />
                The HYPE Story
              </p>
              <h2 className="mt-3 font-disp text-3xl font-extrabold leading-[1.05] tracking-tighter text-ink md:text-display">
                Built by collectors,<br />
                <span className="italic text-ink-muted">for collectors.</span>
              </h2>
            </div>
          </div>

          {/* Asymmetric bento — breaks uniform 3-column rhythm */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12 lg:grid-rows-2">
            {/* Manifesto block — large, spans 7 columns + 2 rows on lg */}
            <div className="flex flex-col justify-between rounded-2xl border border-line/60 bg-cream-2 p-7 lg:col-span-7 lg:row-span-2">
              <div className="space-y-5">
                <p className="font-disp text-headline leading-[1.05] tracking-tighter text-ink">
                  India&apos;s auction house for the rare and the coveted.
                </p>
                <p className="max-w-[52ch] text-base leading-relaxed text-ink-muted">
                  Every lot is hand-checked by a specialist — no fakes, no filler,
                  no algorithmic surprises. We built HYPE because the market deserved
                  an auction platform that took authentication as seriously as the
                  people using it.
                </p>
              </div>
              <Link
                href="/about"
                className="group mt-6 inline-flex w-fit items-center gap-1.5 text-sm font-bold uppercase tracking-eyebrow text-ink transition-colors hover:text-gold-dark"
              >
                Read our story
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>

            {/* Pull-quote — spans 5 columns top-right */}
            <div className="relative rounded-2xl border border-line/60 bg-ink p-7 text-cream-2 lg:col-span-5">
              <Quote className="absolute left-5 top-5 h-7 w-7 text-gold/40" strokeWidth={1.2} />
              <blockquote className="pt-6">
                <p className="font-disp text-xl italic leading-snug tracking-tight text-cream-2">
                  &ldquo;It&apos;s the only auction house I trust to authenticate a grail. Everything else feels like a gamble.&rdquo;
                </p>
                <footer className="mt-5 flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full bg-gradient-to-br from-gold/60 to-cream-2/30" />
                  <div>
                    <p className="text-sm font-semibold text-cream-2">Arjun M.</p>
                    <p className="text-2xs font-semibold uppercase tracking-eyebrow text-cream-2/60">
                      Top buyer · 2025
                    </p>
                  </div>
                </footer>
              </blockquote>
            </div>

            {/* Tenets — 3 items stacked, spans 5 columns bottom-right */}
            <div className="grid grid-cols-1 gap-4 rounded-2xl border border-line/60 bg-cream-2 p-5 sm:grid-cols-3 lg:col-span-5">
              {[
                {
                  n: "01",
                  t: "Authenticate everything",
                  d: "Specialists sign off on every lot before it sees the floor.",
                },
                {
                  n: "02",
                  t: "Pay on time, always",
                  d: "Sellers paid in 5 days. Buyers get 7-day returns.",
                },
                {
                  n: "03",
                  t: "Price is what the room says",
                  d: "No hidden reserves, no shill bids, no fake urgency.",
                },
              ].map((tenet) => (
                <div
                  key={tenet.n}
                  className="border-l-2 border-gold/40 pl-4"
                >
                  <p className="text-2xs font-bold uppercase tracking-eyebrow text-gold-dark">
                    {tenet.n}
                  </p>
                  <h3 className="mt-1 font-disp text-lg leading-tight tracking-tight text-ink">
                    {tenet.t}
                  </h3>
                  <p
                    className="mt-1 text-sm leading-relaxed text-ink-muted"
                    dangerouslySetInnerHTML={{ __html: tenet.d }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </SectionReveal>
  );
}