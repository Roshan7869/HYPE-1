"use client";

import { ClipboardList, Gavel, Package } from "lucide-react";
import { HOW_IT_WORKS } from "@/lib/constants";
import { ScrollReveal } from "@/components/shared/scroll-reveal";

export function HowItWorks() {
  return (
    <section className="bg-cream py-14 md:py-20 lg:py-24">
      <div className="wrap">
        <div className="mb-8 flex flex-col items-start gap-3 md:mb-12 md:flex-row md:items-end md:justify-between md:gap-4">
          <div>
            <span className="inline-flex items-center gap-2 text-2xs font-semibold uppercase tracking-eyebrow text-gold-dark">
              <Gavel className="h-3.5 w-3.5 text-ink-dim" strokeWidth={1.6} />
              <span className="h-px w-6 bg-gold" />
              How it works
            </span>
            <h2 className="mt-2 font-disp text-[clamp(32px,5vw,56px)] font-normal leading-[0.95] tracking-tight text-ink md:mt-3">
              From consign to hammer.
            </h2>
          </div>
          <p className="hidden max-w-[40ch] text-base leading-relaxed text-ink-muted md:block">
            Three steps. Hand-authenticated at every gate. Real bids, real money,
            real wins.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-[1fr_1fr_1fr] md:gap-0 md:divide-x md:divide-line/40">
          {HOW_IT_WORKS.map((step, i) => {
            const Icon = [ClipboardList, Gavel, Package][i] ?? ClipboardList;
            return (
              <ScrollReveal key={step.n} delay={i * 0.1}>
                <div className="group relative px-0 py-6 md:px-10 md:py-2">
                  <div className="flex items-start gap-4 md:gap-5">
                    <div className="flex h-12 w-12 flex-none items-center justify-center rounded-full border border-ink/15 transition-all duration-300 group-hover:border-gold group-hover:bg-cream-2">
                      <Icon className="h-5 w-5 text-ink transition-transform duration-300 group-hover:scale-110" strokeWidth={1.4} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-baseline gap-3">
                        <span className="font-disp text-headline leading-none tracking-tight text-ink-muted md:text-3xl">
                          {step.n}
                        </span>
                        <span className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
                          Step
                        </span>
                      </div>
                      <h3 className="mt-2 font-disp text-lg leading-tight tracking-tight text-ink md:text-xl">
                        {step.title}
                      </h3>
                      <p className="mt-2 max-w-[28ch] text-sm leading-relaxed text-ink-muted md:text-base">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
