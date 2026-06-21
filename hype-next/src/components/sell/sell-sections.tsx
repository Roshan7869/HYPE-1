"use client";

import Link from "next/link";
import {
  ArrowRight,
  Check,
  Truck,
  ShieldCheck,
  TrendingUp,
  BarChart3,
  Award,
  Lock,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ScrollReveal } from "@/components/shared/scroll-reveal";

const SELL_STEPS = [
  {
    n: "01",
    title: "Verify & Onboard",
    desc: "Create your seller account and verify your documents.",
  },
  {
    n: "02",
    title: "List Your Item",
    desc: "List your item and choose from Hype's suggested starting prices.",
  },
  {
    n: "03",
    title: "We Pick Up",
    desc: "Our delivery partner picks up your item when it's safe.",
  },
  {
    n: "04",
    title: "Get Paid",
    desc: "Item is authenticated and shipped to buyer. You get paid.",
  },
];

const SELL_FEATURES = [
  { icon: Truck, title: "Instant Logistics", desc: "No trips to a courier office." },
  { icon: ShieldCheck, title: "Authentication Handled", desc: "We verify, you just ship to us." },
  { icon: TrendingUp, title: "Live Auction Pricing", desc: "The market pays the real price." },
  { icon: BarChart3, title: "Analytics Dashboard", desc: "Track view, watchlist & conversion." },
  { icon: Award, title: "Badge Tier System", desc: "Build your seller reputation." },
  { icon: Lock, title: "Seller Protection", desc: "Dispute protection & relisting on buyer-fault cancellations." },
];

const TIERS = [
  {
    label: "Bronze",
    name: "New Seller",
    requirement: "Complete registration and list 1 item.",
    perks: ["List upto 5 items", "Basic seller support", "Access to resources"],
    bgClass: "from-gold-dark to-ink",
  },
  {
    label: "Silver",
    name: "Verified Seller",
    requirement: "10+ successful sales and ID verified.",
    perks: ["List upto 50 items", "Priority support", "Insights Dashboard"],
    bgClass: "from-ink-dim to-ink-soft",
  },
  {
    label: "Gold",
    name: "Trusted Seller",
    requirement: "50+ successful sales and 4.8+ rating.",
    perks: ["List upto 200 items", "Lower selling fees", "Early feature access"],
    bgClass: "from-gold to-gold-dark",
  },
  {
    label: "Platinum",
    name: "Elite Seller",
    requirement: "100+ successful sales and ID verified.",
    perks: ["Unlimited listings", "Lowest selling fees", "Dedicated account manager"],
    bgClass: "from-ink-dim to-ink",
  },
];

export function SellHero() {
  return (
    <section className="bg-cream">
      <div className="wrap grid items-center gap-10 py-16 md:grid-cols-2">
        <div>
          <h1 className="font-disp text-5xl font-extrabold leading-[0.86] tracking-tighter">
            List, Ship
            <br />
            Get Paid.
          </h1>
          <p className="mt-5 max-w-[520px] text-lg text-ink-muted">
            The Hype Company is the trusted marketplace for verified resale, secure selling, and
            market-driven pricing across all hype categories.
          </p>
          <div className="mt-8 flex flex-wrap gap-3.5">
            <Link
              href="/dashboard/listings/new"
              className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-ink px-7 text-base font-semibold tracking-button text-cream-2 transition-colors hover:bg-black active:scale-[0.97]"
            >
              Start Selling
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="#features"
              className="inline-flex h-14 items-center justify-center gap-2 rounded-full border-2 border-ink px-7 text-base font-semibold tracking-button text-ink transition-colors hover:bg-ink hover:text-cream-2 active:scale-[0.97]"
            >
              Learn More
            </Link>
          </div>
        </div>
        <div className="relative aspect-[5/4] overflow-hidden rounded-hype-lg bg-gradient-to-br from-sand to-ink-dim">
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center">
            <div className="h-px w-12 bg-gold/60" />
            <p className="font-disp text-base italic leading-snug text-cream-2/90 md:text-md">
              From your shelf to the world&apos;s most-watched auction floor.
            </p>
            <span className="font-disp text-lg font-extrabold uppercase tracking-eyebrow text-cream-2/80">
              HYPE Packaging
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SellSteps() {
  return (
    <section className="bg-cream py-20">
      <div className="wrap">
        <h2 className="mb-12 text-center font-disp text-headline font-extrabold tracking-tighter">
          How Selling Works
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SELL_STEPS.map((step, i) => (
            <ScrollReveal key={step.n} delay={i * 0.08}>
              <div className="relative rounded-hype-lg border border-line-soft bg-cream-2 p-6">
                <div className="absolute right-4 top-1 font-disp text-poster-md font-extrabold leading-none text-ink/5">
                  {step.n}
                </div>
                <div className="step-icon">
                  <span className="font-disp text-xl font-extrabold">{step.n}</span>
                </div>
                <div className="mt-4 font-disp text-xl font-extrabold leading-none">
                  {step.n}
                </div>
                <p className="mt-2 text-base text-ink-muted">{step.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SellFeatures() {
  return (
    <section id="features" className="bg-cream py-20">
      <div className="wrap">
        <h2 className="mb-12 font-disp text-headline font-extrabold tracking-tighter">
          Built for sellers
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SELL_FEATURES.map((f, i) => {
            const Icon = f.icon;
            return (
              <ScrollReveal key={f.title} delay={i * 0.06}>
                <div className="flex items-start gap-4 rounded-hype-lg border border-line-soft bg-cream-2 p-6 transition-all hover:border-ink/20 hover:shadow-sm">
                  <div className="step-icon flex-none">
                    <Icon className="h-7 w-7" strokeWidth={1.7} />
                  </div>
                  <div>
                    <h3 className="font-disp text-lg font-extrabold leading-tight tracking-tighter">
                      {f.title}
                    </h3>
                    <p className="mt-1.5 text-base text-ink-muted">{f.desc}</p>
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

export function SellTiers() {
  return (
    <section className="bg-cream py-20">
      <div className="wrap">
        <h2 className="mb-12 text-center font-disp text-headline font-extrabold tracking-tighter">
          Badge Tiers
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TIERS.map((tier, i) => (
            <ScrollReveal key={tier.label} delay={i * 0.06}>
              <div className="relative overflow-hidden rounded-hype-lg border border-line-soft bg-cream-2">
                <div className={cn("bg-gradient-to-br p-6 text-cream-2", tier.bgClass)}>
                  <div className="flex items-center justify-between">
                    <div className="font-disp text-3xl font-extrabold leading-none">
                      {tier.label[0]}
                    </div>
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-7 w-7 text-cream-2/90"
                    >
                      <path d="m12 2 3 6.5 7 .8-5.2 4.7 1.5 6.9L12 17.8 5.7 20.9l1.5-6.9L2 9.3l7-.8z" />
                    </svg>
                  </div>
                  <div className="mt-2 text-sm font-semibold uppercase tracking-eyebrow opacity-80">
                    {tier.label} Tier
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-disp text-xl font-extrabold tracking-tighter">
                    {tier.name}
                  </h3>
                  <div className="mt-3 text-xs font-bold uppercase tracking-eyebrow text-ink-muted">
                    Requirement
                    <b className="mt-1 block text-base font-medium normal-case tracking-normal text-ink">
                      {tier.requirement}
                    </b>
                  </div>
                  <div className="mt-5 text-xs font-bold uppercase tracking-eyebrow text-ink-muted">
                    Perks
                  </div>
                  <div className="mt-2 space-y-1.5">
                    {tier.perks.map((p) => (
                      <div key={p} className="flex items-center gap-2 text-sm">
                        <Check className="h-4 w-4 flex-none text-hype-green-ink" strokeWidth={2.5} />
                        {p}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ReadyToSell() {
  return (
    <section className="bg-cream py-20">
      <div className="wrap">
        <div className="rounded-hype-lg bg-ink p-12 text-center text-cream-2 md:p-16">
          <h2 className="font-disp text-poster-md font-extrabold uppercase leading-[0.86] tracking-tighter">
            Ready To Sell?
          </h2>
          <p className="mt-4 text-lg text-cream-2/70">
            Join thousands of sellers earning with HYPE.
          </p>
          <Link
            href="/dashboard/listings/new"
            className="mt-8 inline-flex h-14 items-center justify-center gap-2 rounded-full bg-cream px-7 text-base font-semibold tracking-button text-ink transition-colors hover:bg-white active:scale-[0.97]"
          >
            Apply To Sell
            <ArrowRight className="h-4 w-4" />
          </Link>
          <div className="mt-6 text-sm font-semibold uppercase tracking-eyebrow text-cream-2/50">
            Note — Application reviewed within 48 hours. Document verification required.
          </div>
        </div>
      </div>
    </section>
  );
}
