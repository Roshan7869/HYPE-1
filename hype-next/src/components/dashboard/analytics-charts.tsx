"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatINR } from "@/lib/utils";

const SALES_DATA = [
  { d: "Mon", sales: 12000, views: 320 },
  { d: "Tue", sales: 18500, views: 410 },
  { d: "Wed", sales: 9500, views: 290 },
  { d: "Thu", sales: 22000, views: 520 },
  { d: "Fri", sales: 31500, views: 680 },
  { d: "Sat", sales: 27200, views: 590 },
  { d: "Sun", sales: 24000, views: 510 },
];

const CATEGORY_DATA = [
  { name: "Sneakers", value: 58, color: "#0c0b0a" },
  { name: "Streetwear", value: 24, color: "#c9a25e" },
  { name: "Accessories", value: 11, color: "#c9ac78" },
  { name: "Collectibles", value: 7, color: "#7e776b" },
];

export function SalesViewsChart() {
  return (
    <div className="h-[280px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={SALES_DATA} margin={{ top: 16, right: 16, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="fillSales" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0c0b0a" stopOpacity={0.25} />
              <stop offset="100%" stopColor="#0c0b0a" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="fillViews" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#c9a25e" stopOpacity={0.25} />
              <stop offset="100%" stopColor="#c9a25e" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#ece6da" vertical={false} />
          <XAxis
            dataKey="d"
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 12, fill: "#7a7468" }}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 12, fill: "#7a7468" }}
            tickFormatter={(value) => (Number(value) >= 1000 ? `₹${(Number(value) / 1000).toFixed(0)}k` : `${value}`)}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#fff",
              border: "1px solid #ece6da",
              borderRadius: 10,
              fontSize: 12,
            }}
            formatter={(value: number, name: string) =>
              name === "sales" ? [formatINR(value), "Sales"] : [value, "Views"]
            }
          />
          <Area
            type="monotone"
            dataKey="sales"
            stroke="#0c0b0a"
            strokeWidth={2.5}
            fill="url(#fillSales)"
          />
          <Area
            type="monotone"
            dataKey="views"
            stroke="#c9a25e"
            strokeWidth={2.5}
            fill="url(#fillViews)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function CategorySalesChart() {
  return (
    <>
      <div className="mt-3 h-[230px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={CATEGORY_DATA}
              innerRadius={55}
              outerRadius={85}
              dataKey="value"
              paddingAngle={2}
            >
              {CATEGORY_DATA.map((category) => (
                <Cell key={category.name} fill={category.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "#fff",
                border: "1px solid #ece6da",
                borderRadius: 10,
                fontSize: 12,
              }}
              formatter={(value: number) => `${value}%`}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <ul className="space-y-2 text-sm">
        {CATEGORY_DATA.map((category) => (
          <li key={category.name} className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: category.color }}
              />
              {category.name}
            </span>
            <b className="text-ink">{category.value}%</b>
          </li>
        ))}
      </ul>
    </>
  );
}
