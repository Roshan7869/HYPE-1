"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatINR } from "@/lib/utils";

const CHART = [
  { day: "Mon", v: 12000 },
  { day: "Tue", v: 18500 },
  { day: "Wed", v: 15200 },
  { day: "Thu", v: 22000 },
  { day: "Fri", v: 19500 },
  { day: "Sat", v: 26500 },
  { day: "Sun", v: 24800 },
];

export function PayoutsChart() {
  return (
    <div className="h-[260px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={CHART} margin={{ top: 10, right: 10, bottom: 0, left: -20 }}>
          <defs>
            <linearGradient id="lineStroke" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#0c0b0a" />
              <stop offset="1" stopColor="#c9a25e" />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="#eee" vertical={false} />
          <XAxis
            dataKey="day"
            tickLine={false}
            axisLine={false}
            tick={{ fill: "#7e776b", fontSize: 12 }}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            tick={{ fill: "#7e776b", fontSize: 12 }}
          />
          <Tooltip
            contentStyle={{
              background: "#0c0b0a",
              border: "none",
              borderRadius: 8,
              color: "white",
              fontSize: 12,
            }}
            formatter={(value) => formatINR(value as number)}
          />
          <Line
            type="monotone"
            dataKey="v"
            stroke="url(#lineStroke)"
            strokeWidth={2.5}
            dot={{ r: 4, fill: "#0c0b0a" }}
            activeDot={{ r: 5, fill: "#c9a25e" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
