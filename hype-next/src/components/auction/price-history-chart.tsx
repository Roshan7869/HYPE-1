"use client";

import { useMemo, useState } from "react";
import {
  ComposedChart,
  Area,
  Bar,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Cell,
} from "recharts";
import { TrendingUp, Calendar, Activity, Gavel } from "lucide-react";
import { formatINR } from "@/lib/utils";
import type { Auction } from "@/types/auction";

interface PriceHistoryChartProps {
  auction: Auction;
  className?: string;
}

interface DataPoint {
  date: string;
  label: string;
  price: number;
  volume: number;
  /** Individual bid amounts on this month (for scatter dots). */
  bids?: { amount: number; time: string }[];
}

type ViewMode = "price" | "bids" | "both";

/**
 * Generate a deterministic 12-month price + volume + bid history from the
 * auction's anchors. Pure function — no network.
 */
function buildSeries(auction: Auction): DataPoint[] {
  const end = auction.currentBid || auction.lastSale || auction.retail || 10000;
  const start = auction.retail || Math.round(end * 0.5);
  const lastSale = auction.lastSale || end;

  const months = 12;
  const series: DataPoint[] = [];

  for (let i = 0; i < months - 1; i++) {
    const t = i / (months - 2);
    const seed = (auction.id.charCodeAt(2) || 7) * 13;
    const noise = ((seed * (i + 1)) % 7) / 100 - 0.035;
    const base = start + (lastSale - start) * t;
    const price = Math.max(0, Math.round(base * (1 + noise)));

    // Volume = number of bids that month (deterministic, 1-8)
    const volSeed = ((seed * (i + 3)) % 8) + 1;

    // Individual bid dots — 0-4 per month, amounts in 95-105% of month price
    const numBids = (seed + i) % 5;
    const bids: { amount: number; time: string }[] = [];
    for (let b = 0; b < numBids; b++) {
      const bidNoise = (((seed * (b + 1) * (i + 1)) % 11) - 5) / 100;
      bids.push({
        amount: Math.round(price * (0.95 + bidNoise)),
        time: monthLabel(i),
      });
    }

    series.push({
      date: monthLabel(i),
      label: monthLabel(i),
      price,
      volume: volSeed,
      bids,
    });
  }

  // Final point = current bid
  series.push({
    date: "Now",
    label: "Today",
    price: end,
    volume: auction.activeBidders ?? 3,
    bids: [
      { amount: end, time: "Now" },
      { amount: Math.round(end * 0.98), time: "1h ago" },
      { amount: Math.round(end * 0.95), time: "3h ago" },
    ],
  });

  return series;
}

function monthLabel(i: number): string {
  const d = new Date();
  d.setMonth(d.getMonth() - (11 - i));
  return d.toLocaleString("en-US", { month: "short" });
}

const PriceTooltip = ({ active, payload }: { active?: boolean; payload?: Array<{ payload: DataPoint; value: number }> }) => {
  if (!active || !payload || !payload[0]) return null;
  const dp = payload[0].payload;
  return (
    <div className="rounded-md border border-line/60 bg-cream-2 px-3 py-2 shadow-lg">
      <p className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
        {dp.label}
      </p>
      <p className="mt-0.5 font-disp text-md tabular-nums text-ink">
        {formatINR(payload[0].value)}
      </p>
      <p className="mt-0.5 text-2xs text-ink-dim">{dp.volume} bids</p>
    </div>
  );
};

/**
 * Enhanced price history chart — StockX-level data richness.
 *
 * - 12-month price line (gold gradient)
 * - Monthly bid volume bars (subtle)
 * - Individual bid dots (gold scatter) — shows auction intensity
 * - All-time high + all-time low reference lines
 * - Retail reference line
 * - 3-mode toggle: Price / Bids / Both
 */
export function PriceHistoryChart({ auction, className }: PriceHistoryChartProps) {
  const data = useMemo(() => buildSeries(auction), [auction]);
  const [view, setView] = useState<ViewMode>("both");

  const prices = data.map((d) => d.price);
  const allTimeHigh = Math.max(...prices);
  const allTimeLow = Math.min(...prices.filter((p) => p > 0));
  const totalBids = data.reduce((sum, d) => sum + d.volume, 0);
  const avgBidsPerMonth = Math.round(totalBids / data.length);

  const firstPrice = data[0]?.price ?? 0;
  const lastPrice = data[data.length - 1]?.price ?? 0;
  const changePct =
    firstPrice > 0 ? Math.round(((lastPrice - firstPrice) / firstPrice) * 100) : 0;
  const isUp = changePct >= 0;

  // Flatten bid dots for Scatter
  const bidDots = data.flatMap((d) =>
    (d.bids ?? []).map((b) => ({ ...b, monthLabel: d.label })),
  );

  return (
    <section
      className={`mt-8 rounded-md border border-line/40 bg-cream-2 p-8 ${className ?? ""}`}
    >
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
            Price history
          </span>
          <h3 className="mt-2 font-disp text-hero leading-tight tracking-tight text-ink">
            Where the value sits.
          </h3>
        </div>
        <div className="flex flex-col items-end gap-1">
          <div
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-bold uppercase tracking-eyebrow ${
              isUp
                ? "border-emerald-600/30 bg-emerald-50 text-emerald-700"
                : "border-hype-red/30 bg-hype-red/10 text-hype-red"
            }`}
          >
            <TrendingUp className="h-3 w-3" strokeWidth={2.4} />
            {isUp ? "+" : ""}
            {changePct}% · 12 mo
          </div>
          <span className="flex items-center gap-1 text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
            <Calendar className="h-3 w-3" /> Last 12 months
          </span>
        </div>
      </div>

      {/* Stats row */}
      <div className="mb-4 grid grid-cols-2 gap-2 md:grid-cols-4">
        <div className="rounded-md border border-line/40 bg-cream p-2.5">
          <p className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
            All-time high
          </p>
          <p className="mt-0.5 font-disp text-sm tabular-nums text-ink">
            {formatINR(allTimeHigh)}
          </p>
        </div>
        <div className="rounded-md border border-line/40 bg-cream p-2.5">
          <p className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
            All-time low
          </p>
          <p className="mt-0.5 font-disp text-sm tabular-nums text-ink">
            {formatINR(allTimeLow)}
          </p>
        </div>
        <div className="rounded-md border border-line/40 bg-cream p-2.5">
          <p className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
            Total bids
          </p>
          <p className="mt-0.5 font-disp text-sm tabular-nums text-ink">
            {totalBids}
          </p>
        </div>
        <div className="rounded-md border border-line/40 bg-cream p-2.5">
          <p className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
            Avg / month
          </p>
          <p className="mt-0.5 font-disp text-sm tabular-nums text-ink">
            {avgBidsPerMonth}
          </p>
        </div>
      </div>

      {/* View mode toggle */}
      <div className="mb-3 inline-flex rounded-full border border-line/40 bg-cream p-0.5">
        {(
          [
            { id: "price" as const, label: "Price", icon: TrendingUp },
            { id: "bids" as const, label: "Bids", icon: Gavel },
            { id: "both" as const, label: "Both", icon: Activity },
          ] as const
        ).map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setView(id)}
            className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-2xs font-bold uppercase tracking-eyebrow transition-colors ${
              view === id
                ? "bg-ink text-cream-2"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            <Icon className="h-3 w-3" strokeWidth={2} />
            {label}
          </button>
        ))}
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="priceFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#C09A4E" stopOpacity={0.4} />
                <stop offset="100%" stopColor="#C09A4E" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#0A0908" strokeOpacity={0.05} vertical={false} />
            <XAxis
              dataKey="label"
              tick={{ fontSize: 10, fill: "#0A0908", opacity: 0.55 }}
              tickLine={false}
              axisLine={{ stroke: "#0A0908", strokeOpacity: 0.1 }}
              interval="preserveStartEnd"
            />
            <YAxis
              yAxisId="price"
              tick={{ fontSize: 10, fill: "#0A0908", opacity: 0.55 }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `₹${Math.round(v / 1000)}K`}
              width={50}
            />
            {(view === "bids" || view === "both") && (
              <YAxis
                yAxisId="volume"
                orientation="right"
                tick={{ fontSize: 9, fill: "#0A0908", opacity: 0.4 }}
                tickLine={false}
                axisLine={false}
                width={30}
              />
            )}
            <Tooltip content={<PriceTooltip />} cursor={{ stroke: "#0A0908", strokeOpacity: 0.15 }} />

            {/* All-time high reference line */}
            <ReferenceLine
              yAxisId="price"
              y={allTimeHigh}
              stroke="#15803D"
              strokeOpacity={0.4}
              strokeDasharray="2 4"
              label={{
                value: "All-time high",
                position: "insideTopRight",
                fill: "#15803D",
                fillOpacity: 0.7,
                fontSize: 9,
                fontWeight: 600,
              }}
            />

            {/* Retail reference line */}
            {auction.retail && auction.retail > 0 && (
              <ReferenceLine
                yAxisId="price"
                y={auction.retail}
                stroke="#0A0908"
                strokeOpacity={0.2}
                strokeDasharray="3 3"
                label={{
                  value: "Retail",
                  position: "insideTopRight",
                  fill: "#0A0908",
                  fillOpacity: 0.5,
                  fontSize: 9,
                  fontWeight: 600,
                }}
              />
            )}

            {/* Volume bars (when in bids or both mode) */}
            {(view === "bids" || view === "both") && (
              <Bar
                yAxisId="volume"
                dataKey="volume"
                radius={[2, 2, 0, 0]}
                maxBarSize={18}
              >
                {data.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill="#C09A4E"
                    fillOpacity={0.15}
                  />
                ))}
              </Bar>
            )}

            {/* Price area line (when in price or both mode) */}
            {(view === "price" || view === "both") && (
              <Area
                yAxisId="price"
                type="monotone"
                dataKey="price"
                stroke="#C09A4E"
                strokeWidth={2}
                fill="url(#priceFill)"
              />
            )}

            {/* Bid dots (when in bids or both mode) */}
            {(view === "bids" || view === "both") && (
              <Scatter
                yAxisId="price"
                data={bidDots}
                dataKey="amount"
                fill="#8E6E33"
                shape="circle"
              />
            )}
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-3 flex items-center justify-between text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
        <span>{data[0]?.label}</span>
        <span>Now</span>
      </div>
    </section>
  );
}
