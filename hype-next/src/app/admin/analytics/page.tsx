"use client";

import { useState } from "react";
import {
  BarChart3,
  IndianRupee,
  Users,
  ThumbsUp,
  AlertTriangle,
  Download,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { SectionReveal } from "@/components/motion";
import { cn, formatINR } from "@/lib/utils";

const RANGES = ["7d", "30d", "90d"] as const;

const STATS = [
  { label: "GMV (30d)", value: formatINR(2845000), icon: IndianRupee, delta: "+18.4%", up: true },
  { label: "New Sellers", value: "12", icon: Users, delta: "+3 from last period", up: true },
  { label: "KYC Approval Rate", value: "84%", icon: ThumbsUp, delta: "+5.2%", up: true },
  { label: "Dispute Rate", value: "2.1%", icon: AlertTriangle, delta: "-0.4%", up: true },
];

const TOP_CATEGORIES = [
  { name: "Sneakers", gmv: 1845000, pct: 65, items: 124 },
  { name: "Streetwear", gmv: 520000, pct: 18, items: 42 },
  { name: "Accessories", gmv: 380000, pct: 13, items: 18 },
  { name: "Collectibles", gmv: 100000, pct: 4, items: 7 },
];

const BAR_DATA = [
  { label: "Mon", value: 65 },
  { label: "Tue", value: 78 },
  { label: "Wed", value: 55 },
  { label: "Thu", value: 82 },
  { label: "Fri", value: 92 },
  { label: "Sat", value: 71 },
  { label: "Sun", value: 45 },
];

export default function AnalyticsPage() {
  const [range, setRange] = useState<(typeof RANGES)[number]>("30d");

  return (
    <div>
      <Breadcrumb
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Admin", href: "/admin" },
          { label: "Analytics & Reports" },
        ]}
      />
      <div className="wrap pb-[90px] pt-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink">
                <BarChart3 className="h-5 w-5 text-gold-light" strokeWidth={1.6} />
              </div>
              <h1 className="font-disp text-3xl font-extrabold leading-[1.02] tracking-tighter">
                Analytics &amp; Reports
              </h1>
            </div>
            <p className="mt-2 text-md text-ink-muted">
              Platform-wide metrics, trends, and performance data.
            </p>
          </div>
          <div className="mt-1 flex items-center gap-2">
            <button className="flex h-10 items-center gap-2 rounded-full border border-line/40 bg-white px-4 text-sm font-medium transition-all hover:border-ink/30 active:scale-[0.97]">
              <Download className="h-4 w-4" />
              Export
            </button>
          </div>
        </div>

        <div className="mt-5 mb-6 flex flex-wrap gap-2">
          {RANGES.map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={cn(
                "rounded-full px-5 py-2.5 text-sm font-semibold transition-all active:scale-[0.97]",
                range === r ? "bg-ink text-cream-2" : "bg-cream-2 text-ink-muted hover:text-ink",
              )}
            >
              {r}
            </button>
          ))}
        </div>

        <SectionReveal>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {STATS.map((s) => (
              <div
                key={s.label}
                className="rounded-hype-lg border border-line/40 bg-white p-5 transition-shadow hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-cream-2">
                    <s.icon className="h-4 w-4" strokeWidth={1.8} />
                  </div>
                  <span
                    className={cn(
                      "flex items-center gap-0.5 rounded-full px-2 py-0.5 text-xs font-bold",
                      s.up ? "bg-success-subtle text-success" : "bg-live/10 text-live",
                    )}
                  >
                    {s.up ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                    {s.delta}
                  </span>
                </div>
                <div className="mt-3 text-sm font-semibold uppercase tracking-eyebrow text-muted">
                  {s.label}
                </div>
                <div className="mt-1 font-disp text-hero font-extrabold leading-none tracking-tighter">
                  {s.value}
                </div>
              </div>
            ))}
          </div>
        </SectionReveal>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_360px]">
          <SectionReveal delay={0.05}>
            <div className="rounded-hype-lg border border-line/40 bg-white p-6 transition-shadow hover:shadow-md">
              <div className="mb-1 flex items-center justify-between">
                <h2 className="font-disp text-lg font-extrabold">GMV Trend</h2>
                <span className="flex items-center gap-1 text-sm font-semibold text-success">
                  <TrendingUp className="h-3.5 w-3.5" /> +12.4%
                </span>
              </div>
              <p className="mb-5 text-sm text-muted">Daily gross merchandise value ({range})</p>
              <div className="flex h-[200px] items-end gap-3">
                {BAR_DATA.map((b) => (
                  <div key={b.label} className="flex flex-1 flex-col items-center gap-2">
                    <div
                      className="w-full rounded-md bg-gradient-to-t from-ink/80 to-ink/40 transition-all duration-500"
                      style={{ height: `${b.value}%` }}
                    />
                    <span className="text-xs font-semibold text-muted">{b.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.1}>
            <div className="rounded-hype-lg border border-line/40 bg-white p-6 transition-shadow hover:shadow-md">
              <h2 className="font-disp text-lg font-extrabold">Top Categories</h2>
              <p className="mt-1 text-sm text-muted">By GMV contribution</p>
              <div className="mt-4 space-y-4">
                {TOP_CATEGORIES.map((c) => (
                  <div key={c.name}>
                    <div className="mb-1.5 flex items-center justify-between text-sm">
                      <span className="font-semibold text-ink">{c.name}</span>
                      <span className="text-muted">
                        {formatINR(c.gmv)} · {c.items} items
                      </span>
                    </div>
                    <div className="h-2.5 overflow-hidden rounded-full bg-cream-2">
                      <div
                        className="h-full rounded-full bg-ink transition-all"
                        style={{ width: `${c.pct}%` }}
                      />
                    </div>
                    <div className="mt-0.5 text-right text-xs font-bold text-muted">{c.pct}%</div>
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>
        </div>

        <SectionReveal delay={0.15}>
          <div className="mt-6 flex items-center justify-between rounded-hype-lg border border-line/40 bg-cream-2 p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/20">
                <Download className="h-4 w-4 text-gold-dark" strokeWidth={1.6} />
              </div>
              <div>
                <div className="font-semibold text-ink">Export Platform Report</div>
                <div className="text-sm text-muted">Download full analytics as CSV or PDF</div>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="rounded-full border border-line/40 bg-white px-5 py-2.5 text-sm font-semibold transition-all hover:border-ink/30 active:scale-[0.97]">
                CSV
              </button>
              <button className="rounded-full border border-line/40 bg-white px-5 py-2.5 text-sm font-semibold transition-all hover:border-ink/30 active:scale-[0.97]">
                PDF
              </button>
            </div>
          </div>
        </SectionReveal>
      </div>
    </div>
  );
}
