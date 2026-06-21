import Link from "next/link";
import { Users, IndianRupee, Quote, ArrowUpRight } from "lucide-react";
import { AnimatedCounter } from "@/components/shared/animated-counter";
import { SectionReveal } from "@/components/motion";

const PRESS = [
  { name: "Forbes India", tag: "Featured 2025" },
  { name: "YourStory", tag: "Startup of the Year" },
  { name: "Inc42", tag: "Sneaker economy" },
  { name: "Vogue India", tag: "Streetwear edit" },
];

const PRESSLOGOS = ["FORBES", "YOURSTORY", "INC42", "VOGUE"] as const;

export function TrustSignals() {
  return (
    <SectionReveal>
      <section className="bg-cream-2 py-20">
        <div className="wrap">
          {/* Stats row — collector + volume */}
          <div className="mb-16 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-12">
            <div className="md:col-span-1">
              <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-gold-dark">
                <Users className="h-3.5 w-3.5" />
                Community
              </p>
              <h2 className="mt-3 font-disp text-3xl font-extrabold leading-[1.05] tracking-tighter text-ink md:text-display">
                <AnimatedCounter to={125000} suffix="+" />
              </h2>
              <p className="mt-2 text-base leading-relaxed text-muted">
                Active collectors across India — from Mumbai to Bengaluru.
              </p>
            </div>

            <div className="md:col-span-1">
              <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-gold-dark">
                <IndianRupee className="h-3.5 w-3.5" />
                Monthly volume
              </p>
              <h2 className="mt-3 font-disp text-3xl font-extrabold leading-[1.05] tracking-tighter text-ink md:text-display">
                ₹<AnimatedCounter to={4.8} suffix=" Cr" />
              </h2>
              <p className="mt-2 text-base leading-relaxed text-muted">
                In verified lots sold every month. Median lot value ₹24,500.
              </p>
            </div>

            <div className="md:col-span-1 rounded-2xl border border-line/60 bg-white p-6">
              <Quote className="h-5 w-5 text-gold-dark" strokeWidth={1.6} />
              <p className="mt-3 text-base leading-relaxed text-ink">
                &ldquo;HYPE is what StockX wanted to be for India — authentication first, hype second.&rdquo;
              </p>
              <p className="mt-3 text-xs font-bold uppercase tracking-eyebrow text-muted">
                — Vogue India, 2025
              </p>
            </div>
          </div>

          {/* Press logos row */}
          <div className="border-t border-line/60 pt-10">
            <p className="mb-6 text-center text-xs font-bold uppercase tracking-[0.18em] text-muted">
              Featured in
            </p>
            <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
              {PRESS.map((p, i) => (
                <Link
                  key={p.name}
                  href="#"
                  className="group flex flex-col items-center gap-2 text-center transition-opacity hover:opacity-80"
                >
                  <span className="font-poster text-xl font-extrabold uppercase tracking-button text-ink md:text-hero">
                    {PRESSLOGOS[i]}
                  </span>
                  <span className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
                    {p.tag}
                  </span>
                  <ArrowUpRight className="h-3 w-3 text-ink-dim opacity-0 transition-opacity group-hover:opacity-100" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </SectionReveal>
  );
}
