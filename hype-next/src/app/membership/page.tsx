/**
 * Task 3.4.2 — Membership / Loyalty page (visual-only).
 *
 * Three tiers (Insider / Curator / Vault) sourced from `MEMBERSHIP_TIERS`,
 * plus a mock "Your progress" card that shows points and recent activity.
 *
 * Per the additive-only scope: this does NOT remove or alter any existing
 * footer links beyond adding a "Loyalty" entry. Backend wiring (real
 * subscription management, persistent points ledger) is not in scope —
 * tier CTAs fire an informational toast.
 */

import type { Metadata } from "next";
import { Award, TrendingUp, Sparkles } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { Footer } from "@/components/layout/footer";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { TierCard } from "@/components/membership/tier-card";
import { PerkRow } from "@/components/membership/perk-row";
import { MEMBERSHIP_TIERS, MEMBERSHIP_PROGRESS } from "@/lib/constants";
import { formatINR } from "@/lib/utils";

export const metadata: Metadata = {
  title: "HYPE+ Membership · Bid. Win. Repeat.",
  description:
    "HYPE+ — three tiers, one goal: turn collecting into a craft. Insider is free. Curator unlocks early access. Vault opens the inner room.",
};

export default function MembershipPage() {
  const { points, nextTier, pointsToNext, recentActivity } = MEMBERSHIP_PROGRESS;
  const progressPct = Math.min(100, Math.round((points / 50000) * 100));

  return (
    <div className="page">
      <SiteHeader />
      <Breadcrumb crumbs={[{ label: "Home", href: "/" }, { label: "Membership" }]} />

      <main className="flex-1">
        <section className="wrap py-12 md:py-20">
          {/* Demo notice banner */}
          <div className="mb-8 flex items-center justify-between gap-3 rounded-md border border-warning/30 bg-warning-subtle px-4 py-2.5 text-xs uppercase tracking-eyebrow text-ink">
            <span className="inline-flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5" strokeWidth={2.2} />
              Demo · points and tiers are not persisted. Backend wiring in progress.
            </span>
            <span className="hidden md:inline text-ink-dim normal-case tracking-normal">
              Visual preview only
            </span>
          </div>

          {/* Hero */}
          <header className="mb-12 max-w-3xl">
            <p className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
              HYPE+ Loyalty
            </p>
            <h1 className="mt-3 font-disp text-display font-normal leading-[0.95] tracking-tighter text-ink md:text-poster-md">
              Three tiers. One goal:
              <br />
              turn collecting into a craft.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted">
              Insider is free and always will be. Curator pays for itself in priority
              authentication alone. Vault opens the inner room — private lots,
              direct specialists, fully insured shipping. Pick the room you want
              to bid in.
            </p>
          </header>

      {/* Your progress card */}
      <section className="mb-14 grid grid-cols-1 gap-5 rounded-md border border-line/40 bg-cream-2 p-7 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <div className="flex items-center gap-2 text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
            <Award className="h-3.5 w-3.5" strokeWidth={1.8} />
            Your progress
          </div>
          <h2 className="mt-3 font-disp text-2xl leading-tight tracking-tight text-ink">
            <span className="tabular-nums">{formatINR(points).replace("₹", "")}</span>{" "}
            <span className="text-ink-muted">points</span>
          </h2>
          <p className="mt-2 text-sm text-ink-muted">
            You&apos;re{" "}
            <b className="text-ink tabular-nums">{formatINR(pointsToNext).replace("₹", "")}</b> points
            away from <b className="text-ink">{nextTier}</b>.
          </p>

          <div className="mt-5">
            <div className="relative h-2 overflow-hidden rounded-full bg-line/60">
              <div
                className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-gold-dark to-gold"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <div className="mt-2 flex items-center justify-between text-2xs uppercase tracking-eyebrow text-ink-dim">
              <span>Insider</span>
              <span>Curator</span>
              <span>Vault</span>
              <span>Collector · 50,000</span>
            </div>
          </div>

          <div className="mt-7">
            <p className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
              Recent activity
            </p>
            <ul className="mt-3 divide-y divide-line/30">
              {recentActivity.map((a) => (
                <li
                  key={a.label}
                  className="flex items-center justify-between py-2.5 text-sm"
                >
                  <span className="text-ink">{a.label}</span>
                  <span className="flex items-center gap-3">
                    <span className="font-semibold tabular-nums text-ink">
                      +{a.points} pts
                    </span>
                    <span className="text-ink-dim">{a.when}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Side stat tile */}
        <div className="flex flex-col justify-between rounded-md border border-gold/30 bg-gradient-to-br from-gold/10 to-cream-2 p-6">
          <div>
            <p className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
              Lifetime value
            </p>
            <p className="mt-3 font-disp text-headline leading-none tracking-tight text-ink tabular-nums">
              {formatINR(points * 18)}
            </p>
            <p className="mt-2 text-sm text-ink-muted">
              Estimated based on your 7 won auctions and listing history.
            </p>
          </div>
          <div className="mt-6 flex items-center gap-2 rounded-md border border-line/40 bg-cream-2/70 p-3">
            <TrendingUp className="h-4 w-4 text-gold-dark" strokeWidth={1.8} />
            <p className="text-xs text-ink-muted">
              You&apos;re in the top <b className="text-ink">12%</b> of Mumbai collectors this quarter.
            </p>
          </div>
        </div>
      </section>

      {/* Tier grid */}
      <section className="mb-16">
        <div className="mb-7">
          <h2 className="font-disp text-hero leading-tight tracking-tight text-ink">
            Pick your tier
          </h2>
          <p className="mt-1 text-base text-ink-muted">
            Every tier is a yearly commitment. Cancel anytime — your bids,
            watchlist, and history stay.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {MEMBERSHIP_TIERS.map((tier) => (
            <TierCard key={tier.id} tier={tier} />
          ))}
        </div>
      </section>

      {/* Comparison strip */}
      <section className="mb-12 rounded-md border border-line/40 bg-cream-2 p-7">
        <h2 className="mb-5 font-disp text-xl leading-tight tracking-tight text-ink">
          Why HYPE+
        </h2>
        <div className="grid grid-cols-1 gap-x-10 gap-y-1 md:grid-cols-2">
          <div>
            <PerkRow label="Bid on any live auction" included />
            <PerkRow label="Save up to 50 watchlist items" included />
            <PerkRow label="Standard authentication" included />
            <PerkRow label="Priority authentication (24h)" included={false} />
            <PerkRow label="Early access to drops (6h head start)" included={false} />
          </div>
          <div>
            <PerkRow label="Free return shipping (first mismatch)" included={false} />
            <PerkRow label="Concierge support via WhatsApp" included={false} />
            <PerkRow label="Private vault lots" included={false} />
            <PerkRow label="Dedicated HYPE specialist" included={false} />
            <PerkRow label="Worldwide insured shipping" included={false} />
          </div>
        </div>
      </section>

      {/* FAQ-style footer note */}
      <section className="rounded-md border border-line/40 bg-cream-2 p-7">
        <h2 className="font-disp text-lg leading-tight tracking-tight text-ink">
          Common questions
        </h2>
        <dl className="mt-5 space-y-5 text-base">
          <div>
            <dt className="font-semibold text-ink">Is Insider really free?</dt>
            <dd className="mt-1 text-ink-muted">
              Yes. Bidding, watching, and basic authentication are all on the
              house. We make money when items sell.
            </dd>
          </div>
          <div>
            <dt className="font-semibold text-ink">When does Curator pay off?</dt>
            <dd className="mt-1 text-ink-muted">
              Priority authentication alone saves 48 hours per item. If you win
              three lots a year, the math works.
            </dd>
          </div>
          <div>
            <dt className="font-semibold text-ink">Is Vault by application?</dt>
            <dd className="mt-1 text-ink-muted">
              Yes. Vault is for established collectors — the inner room has a
              door, not a price tag. Apply and we&apos;ll be in touch within 48h.
            </dd>
          </div>
        </dl>
      </section>
    </section>
      </main>

      <Footer />
    </div>
  );
}
