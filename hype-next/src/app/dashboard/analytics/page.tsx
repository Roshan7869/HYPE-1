"use client";

import nextDynamic from "next/dynamic";
import { useState } from "react";
import {
  TrendingUp,
  Eye,
  Heart,
  IndianRupee,
  Gavel,
  ArrowUpRight,
  ArrowDownRight,
  Download,
  Calendar,
  BarChart3,
} from "lucide-react";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { SkeletonList } from "@/components/motion/skeleton-list";
import { SectionReveal } from "@/components/motion";
import { cn, formatINR } from "@/lib/utils";

const RANGES = ["7 days", "30 days", "90 days", "1 year"] as const;

const SalesViewsChart = nextDynamic(
  () => import("@/components/dashboard/analytics-charts").then((mod) => mod.SalesViewsChart),
  { loading: () => <ChartSkeleton height="h-[280px]" /> },
);

const CategorySalesChart = nextDynamic(
  () => import("@/components/dashboard/analytics-charts").then((mod) => mod.CategorySalesChart),
  { loading: () => <ChartSkeleton height="h-[300px]" /> },
);

const FUNNEL = [
  { label: "Visitors", n: 12480, pct: 100 },
  { label: "Product views", n: 8420, pct: 67 },
  { label: "Bids / Offers", n: 1840, pct: 15 },
  { label: "Checkouts", n: 612, pct: 5 },
  { label: "Sold", n: 384, pct: 3 },
];

const TOP_LISTINGS = [
  { name: "Air Jordan 1 Retro High 'Chicago'", views: 4820, bids: 38, price: "₹18,500", sold: 4, hue: "from-cream-3 to-cream-2" },
  { name: "Yeezy 350 V2 'Beluga'", views: 3210, bids: 24, price: "₹25,200", sold: 3, hue: "from-gold/10 to-gold/20" },
  { name: "Off-White x AF1 'Volt'", views: 2840, bids: 19, price: "₹65,000", sold: 1, hue: "from-cream-3 to-gold/10" },
  { name: "Supreme Box Logo Hoodie", views: 2120, bids: 31, price: "₹31,000", sold: 2, hue: "from-cream-3 to-gold/10" },
  { name: "Travis Scott Cactus Jack", views: 1890, bids: 12, price: "₹31,000", sold: 1, hue: "from-cream-3 to-cream-2" },
];

const RECENT_BIDS = [
  { item: "Air Jordan 1 'Chicago'", bidder: "Rahul M.", amount: 19800, time: "2 min ago" },
  { item: "Air Jordan 1 'Chicago'", bidder: "Sneha K.", amount: 19500, time: "11 min ago" },
  { item: "Yeezy 350 V2 'Beluga'", bidder: "Aakash P.", amount: 26200, time: "1 hour ago" },
  { item: "Off-White x AF1 'Volt'", bidder: "Vikram S.", amount: 67500, time: "3 hours ago" },
  { item: "Supreme Box Logo Hoodie", bidder: "Priya V.", amount: 33200, time: "5 hours ago" },
];

export default function AnalyticsPage() {
  const [range, setRange] = useState<(typeof RANGES)[number]>("7 days");

  return (
    <div>
      <Breadcrumb
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Dashboard", href: "/dashboard/orders" },
          { label: "Analytics" },
        ]}
      />
      <div className="px-6 md:px-8">
      {/* Additive: loading-state indicator */}
      <div className="mb-4">
        <SkeletonList count={5} delay={500} />
      </div>
      <div className="flex items-start justify-between gap-4">
        <div className="dash-head">
          <BarChart3 className="mb-3 h-7 w-7 text-ink-muted" strokeWidth={1.4} />
          <h1 className="font-disp text-display font-extrabold leading-[1.02] tracking-tighter">
            Analytics
          </h1>
          <p className="mt-2 text-lg text-muted">
            Track sales, traffic and performance across your listings.
          </p>
        </div>
        <div className="mt-1 flex flex-none items-center gap-2">
          <div className="flex items-center gap-2 rounded-[12px] border border-line bg-white px-3.5 py-2.5 text-sm font-medium">
            <Calendar className="h-4 w-4" /> {range}
          </div>
          <button
            onClick={() => setRange(range)}
            className="flex items-center gap-1.5 rounded-[12px] border border-line bg-white px-3.5 py-2.5 text-sm font-medium hover:border-ink"
          >
            Change
          </button>
          <button className="flex h-10 w-10 items-center justify-center rounded-[12px] border border-line bg-white text-muted hover:border-ink hover:text-ink">
            <Download className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mt-5 mb-3 flex flex-wrap gap-2">
        {RANGES.map((r) => (
          <button
            key={r}
            onClick={() => setRange(r)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
              range === r ? "bg-ink text-white" : "bg-cream-2 text-muted hover:text-ink",
            )}
          >
            {r}
          </button>
        ))}
      </div>

      {/* Stat cards */}
      <SectionReveal>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <Stat
            icon={IndianRupee}
            label="Total Revenue"
            value="₹1,84,500"
            delta="+12.4%"
            up
          />
          <Stat icon={Gavel} label="Items Sold" value="32" delta="+8.1%" up />
          <Stat icon={Eye} label="Total Views" value="24,816" delta="+18.7%" up />
          <Stat icon={Heart} label="Watchlist Adds" value="1,243" delta="-2.3%" />
        </div>
      </SectionReveal>

      {/* Sales chart */}
      <SectionReveal delay={0.05}>
        <div className="mt-6 rounded-hype-lg border border-line-soft bg-white p-6 transition-shadow hover:shadow-md">
          <div className="mb-1 flex items-center justify-between">
            <h2 className="font-disp text-lg font-extrabold">Sales &amp; Views</h2>
            <div className="flex items-center gap-4 text-sm font-semibold text-muted">
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-ink" /> Sales (₹)
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-hype-gold" /> Views
              </span>
            </div>
          </div>
          <SalesViewsChart />
        </div>
      </SectionReveal>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Category pie */}
        <SectionReveal delay={0.1}>
          <div className="rounded-hype-lg border border-line-soft bg-white p-6 transition-shadow hover:shadow-md">
            <h2 className="font-disp text-lg font-extrabold">Sales by Category</h2>
            <p className="mt-1 text-sm text-muted">Last 30 days</p>
            <CategorySalesChart />
          </div>
        </SectionReveal>

        {/* Funnel */}
        <SectionReveal delay={0.15}>
          <div className="rounded-hype-lg border border-line-soft bg-white p-6 transition-shadow hover:shadow-md">
            <h2 className="font-disp text-lg font-extrabold">Conversion Funnel</h2>
            <p className="mt-1 text-sm text-muted">Visitor → Sold</p>
            <div className="mt-5 space-y-3">
              {FUNNEL.map((f) => {
                const widthPct = Math.max(8, f.pct);
                return (
                  <div key={f.label}>
                    <div className="mb-1 flex items-center justify-between text-sm">
                      <span className="text-muted">{f.label}</span>
                      <b className="text-ink">
                        {f.n.toLocaleString("en-IN")} · {f.pct}%
                      </b>
                    </div>
                    <div className="h-2.5 overflow-hidden rounded-full bg-cream-2">
                      <div
                        className="h-full bg-ink transition-all"
                        style={{ width: `${widthPct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-5 rounded-[10px] bg-amber-50 p-3 text-sm text-amber-800">
              <b>3.1%</b> conversion — above seller median of <b>2.4%</b>
            </div>
          </div>
        </SectionReveal>

        {/* Recent bids */}
        <SectionReveal delay={0.2}>
          <div className="rounded-hype-lg border border-line-soft bg-white p-6 transition-shadow hover:shadow-md">
            <div className="flex items-center justify-between">
              <h2 className="font-disp text-lg font-extrabold">Recent Bids</h2>
              <a href="/account/bids" className="text-sm font-bold text-ink hover:underline">
                View all
              </a>
            </div>
            <ul className="mt-4 space-y-3">
              {RECENT_BIDS.map((b, i) => (
                <li
                  key={i}
                  className="flex items-center gap-3 border-b border-line-soft pb-3 last:border-b-0 last:pb-0"
                >
                  <div className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-cream-2 text-sm font-extrabold text-ink">
                    {b.bidder
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-bold text-ink">{b.bidder}</div>
                    <div className="truncate text-sm text-muted">{b.item}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-disp text-base font-extrabold">
                      {formatINR(b.amount)}
                    </div>
                    <div className="text-xs text-muted">{b.time}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </SectionReveal>
      </div>

      {/* Top listings table */}
      <SectionReveal delay={0.25}>
        <div className="mt-6 rounded-hype-lg border border-line-soft bg-white p-6 transition-shadow hover:shadow-md">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-disp text-lg font-extrabold">Top Performing Listings</h2>
            <a href="/dashboard/listings" className="text-sm font-bold text-ink hover:underline">
              See all listings
            </a>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-base">
              <thead>
                <tr className="border-b border-line text-xs font-bold uppercase tracking-[0.14em] text-muted">
                  <th className="py-2 pl-2">Item</th>
                  <th className="py-2 text-right">Views</th>
                  <th className="py-2 text-right">Bids</th>
                  <th className="py-2 text-right">Price</th>
                  <th className="py-2 pr-2 text-right">Sold</th>
                </tr>
              </thead>
              <tbody>
                {TOP_LISTINGS.map((row) => (
                  <tr
                    key={row.name}
                    className="border-b border-line-soft transition-colors hover:bg-cream-2 last:border-b-0"
                  >
                    <td className="py-3 pl-2">
                      <div className="flex items-center gap-3">
                        <div
                          className={cn(
                            "h-10 w-10 flex-none rounded-[10px] bg-gradient-to-br",
                            row.hue,
                          )}
                        />
                        <div className="font-bold text-ink">{row.name}</div>
                      </div>
                    </td>
                    <td className="py-3 text-right font-semibold text-ink">
                      {row.views.toLocaleString("en-IN")}
                    </td>
                    <td className="py-3 text-right text-ink">{row.bids}</td>
                    <td className="py-3 text-right font-disp font-extrabold text-ink">
                      {row.price}
                    </td>
                    <td className="py-3 pr-2 text-right">
                      <span className="inline-flex h-7 min-w-[28px] items-center justify-center rounded-full bg-emerald-50 px-2 text-sm font-bold text-emerald-700">
                        {row.sold}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </SectionReveal>
      </div>
    </div>
  );
}

function Stat({
  icon: Icon,
  label,
  value,
  delta,
  up,
}: {
  icon: typeof TrendingUp;
  label: string;
  value: string;
  delta: string;
  up?: boolean;
}) {
  return (
    <div className="rounded-hype-lg border border-line-soft bg-white p-5 transition-shadow hover:shadow-md">
      <div className="flex items-center justify-between">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-cream-2">
          <Icon className="h-4 w-4" strokeWidth={1.8} />
        </div>
        <span
          className={cn(
            "flex items-center gap-0.5 rounded-full px-2 py-0.5 text-xs font-bold",
            up ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700",
          )}
        >
          {up ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
          {delta}
        </span>
      </div>
      <div className="mt-3 text-sm font-semibold uppercase tracking-[0.14em] text-muted">
        {label}
      </div>
      <div className="mt-1 font-disp text-2xl font-extrabold leading-none tracking-tighter">
        {value}
      </div>
    </div>
  );
}

function ChartSkeleton({ height }: { height: string }) {
  return (
    <div className={cn("mt-3 w-full animate-pulse rounded-md bg-line/40", height)} />
  );
}
