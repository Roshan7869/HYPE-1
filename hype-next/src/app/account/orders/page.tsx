"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { Search, Package, Truck, Check, X, RotateCw, Loader2 } from "lucide-react";
import useSWR from "swr";
import { AccountShell } from "@/components/account/account-shell";
import { EmptyState, SectionReveal } from "@/components/motion";
import { SkeletonList } from "@/components/motion/skeleton-list";
import { ProductImage } from "@/components/shared/product-image";
import { fadeUp, stagger, reduceMotion } from "@/lib/motion";
import { cn, formatINR } from "@/lib/utils";
import { AUCTIONS } from "@/lib/mock-data";

type Status = "processing" | "shipped" | "delivered" | "cancelled";

type Order = {
  id: string;
  date: string;
  items: { name: string; variant: string; qty: number; price: number; thumbGradient: string }[];
  total: number;
  status: Status;
};

const FALLBACK_ORDERS: Order[] = [
  {
    id: "ORD-10928",
    date: "9 Jun 2026",
    items: [
      { name: "Air Jordan 1 Retro High OG 'Chicago'", variant: "UK 9 · DS/Brand New", qty: 2, price: 24999, thumbGradient: "linear-gradient(135deg, #E5DCC9 0%, #FAF7F1 100%)" },
      { name: "Yeezy 350 V2 Black", variant: "UK 8 · DS/Brand New", qty: 1, price: 18499, thumbGradient: "linear-gradient(135deg, #9A9286 0%, #0A0908 100%)" },
    ],
    total: 80826,
    status: "processing",
  },
  {
    id: "ORD-10921",
    date: "5 Jun 2026",
    items: [
      { name: "Nike Dunk Low Panda", variant: "UK 10 · DS/Brand New", qty: 1, price: 9999, thumbGradient: "linear-gradient(135deg, #FAF7F1 0%, #E5DCC9 100%)" },
    ],
    total: 11799,
    status: "shipped",
  },
  {
    id: "ORD-10893",
    date: "1 Jun 2026",
    items: [
      { name: "Off-White x AJ1 Chicago", variant: "UK 9 · DS/Brand New", qty: 1, price: 83999, thumbGradient: "linear-gradient(135deg, rgba(192,154,78,0.15) 0%, #FAF7F1 100%)" },
    ],
    total: 99119,
    status: "delivered",
  },
  {
    id: "ORD-10854",
    date: "25 May 2026",
    items: [
      { name: "Adidas Samba OG Cloud White", variant: "UK 9 · DS", qty: 1, price: 12999, thumbGradient: "linear-gradient(135deg, #FAF7F1 0%, rgba(192,154,78,0.15) 100%)" },
    ],
    total: 15339,
    status: "cancelled",
  },
];

const fetcher = (url: string) => fetch(url, { cache: "no-store" }).then((r) => r.json());

function mapApiOrders(apiOrders: { id: string; items: { auctionId: string; qty: number; auction?: { name: string; brand: string } }[]; total: number; status: string; createdAt: string }[]): Order[] {
  return apiOrders.map((o) => {
    const date = new Date(o.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
    return {
      id: o.id,
      date,
      total: o.total,
      status: (o.status === "paid" ? "processing" : o.status) as Status,
      items: o.items.map((item) => {
        const auction = AUCTIONS.find((a) => a.id === item.auctionId);
        return {
          name: item.auction?.name ?? auction?.name ?? "Unknown item",
          variant: auction ? `${auction.size} · ${auction.condition}` : "—",
          qty: item.qty,
          price: auction?.currentBid ?? 0,
          thumbGradient: auction?.palette
            ? `linear-gradient(135deg, ${auction.palette[0]} 0%, ${auction.palette[1]} 50%, ${auction.palette[2]} 100%)`
            : "linear-gradient(135deg, #E5DCC9 0%, #FAF7F1 100%)",
        };
      }),
    };
  });
}

const STATUS_STYLES: Record<Status, string> = {
  processing: "bg-warning-subtle text-warning",
  shipped: "bg-info-subtle text-info",
  delivered: "bg-success-subtle text-success",
  cancelled: "bg-error/10 text-error",
};

const STATUS_DOT: Record<Status, string> = {
  processing: "bg-warning",
  shipped: "bg-info",
  delivered: "bg-success",
  cancelled: "bg-error",
};

export default function OrdersListPage() {
  const [tab, setTab] = useState<string>("all");
  const [q, setQ] = useState("");

  const { data } = useSWR<{ orders: { id: string; items: { auctionId: string; qty: number; auction?: { name: string; brand: string } }[]; total: number; status: string; createdAt: string }[] }>(
    "/api/orders",
    fetcher,
  );

  const orders = useMemo(() => {
    const apiOrders = data?.orders;
    if (apiOrders && apiOrders.length > 0) {
      const mapped = mapApiOrders(apiOrders);
      const fallbackIds = FALLBACK_ORDERS.map((o) => o.id);
      const newOrders = mapped.filter((o) => !fallbackIds.includes(o.id));
      return [...newOrders, ...FALLBACK_ORDERS];
    }
    return FALLBACK_ORDERS;
  }, [data]);

  const filters = useMemo(() => [
    { id: "all", label: "All", icon: Package, n: orders.length },
    { id: "processing", label: "Processing", icon: Loader2, n: orders.filter((o) => o.status === "processing").length },
    { id: "shipped", label: "Shipped", icon: Truck, n: orders.filter((o) => o.status === "shipped").length },
    { id: "delivered", label: "Delivered", icon: Check, n: orders.filter((o) => o.status === "delivered").length },
    { id: "cancelled", label: "Cancelled", icon: X, n: orders.filter((o) => o.status === "cancelled").length },
    { id: "returns", label: "Returns", icon: RotateCw, n: 0 },
  ], [orders]);

  const visible = orders.filter((o) => {
    if (tab === "all") return true;
    if (tab === "returns") return false;
    return o.status === tab;
  }).filter((o) =>
    q
      ? o.id.toLowerCase().includes(q.toLowerCase()) ||
        o.items[0]?.name.toLowerCase().includes(q.toLowerCase())
      : true,
  );

  return (
    <AccountShell
      title="My Orders"
      breadcrumb={[
        { label: "Home", href: "/" },
        { label: "Account", href: "/account/profile" },
        { label: "My Orders" },
      ]}
    >
      <SectionReveal delay={0.05}>
        <div className="mb-4">
          <SkeletonList count={visible.length} delay={500} />
        </div>
        <div className="mb-6 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:w-[320px]">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by order number or product"
              className="h-11 w-full rounded-xl border border-line bg-white pl-10 pr-4 text-base outline-none focus:border-ink focus:ring-2 focus:ring-ink/10"
            />
          </div>
        </div>

        <LayoutGroup id="orders-filters">
          <div className="mb-6 flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setTab(f.id)}
                className={cn(
                  "relative rounded-full px-4 py-2 text-base font-semibold transition-colors",
                  tab === f.id
                    ? "text-white"
                    : "border border-line bg-white text-muted hover:text-ink",
                )}
              >
                {tab === f.id && (
                  <motion.span
                    layoutId="orders-filter-bg"
                    className="absolute inset-0 rounded-full bg-ink"
                    transition={reduceMotion({ duration: 0.3, ease: [0.16, 1, 0.3, 1] })}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  <f.icon className="h-3.5 w-3.5" strokeWidth={1.8} />
                  {f.label} <span className="ml-1 opacity-70">{f.n}</span>
                </span>
              </button>
            ))}
          </div>
        </LayoutGroup>

        <motion.div
          key={tab + q}
          className="space-y-4"
          variants={stagger(0.05, 0.05)}
          initial="hidden"
          animate="show"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((o) => (
              <motion.div
                key={o.id}
                variants={fadeUp}
                exit={{ opacity: 0, y: -8 }}
                layout
                transition={reduceMotion({ duration: 0.3, ease: [0.16, 1, 0.3, 1] })}
                className="rounded-hype-lg border border-line bg-white p-5 shadow-sm transition-shadow duration-300 hover:shadow-lg"
              >
                <div className="mb-4 flex items-center justify-between text-base">
                  <div>
                    <span className="font-bold text-ink">Order #{o.id}</span>
                    <span className="ml-2 text-muted">· {o.date}</span>
                  </div>
                  <span
                    className={cn(
                      "rounded-full px-3 py-1 text-sm font-bold uppercase tracking-wide",
                      STATUS_STYLES[o.status],
                    )}
                  >
                    <span className={cn("mr-1.5 inline-block h-1.5 w-1.5 rounded-full align-middle", STATUS_DOT[o.status])} />
                    {o.status}
                  </span>
                </div>
                <div className="space-y-3">
                  {o.items.slice(0, 2).map((it, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <ProductImage
                        gradient={it.thumbGradient}
                        aspect="1/1"
                        rounded={false}
                        className="h-14 w-14 flex-none rounded-xl"
                      />
                      <div className="flex-1">
                        <h4 className="text-base font-semibold">{it.name}</h4>
                        <p className="text-sm text-muted">{it.variant} · Qty: {it.qty}</p>
                      </div>
                      <span className="text-base font-bold">{formatINR(it.price * it.qty)}</span>
                    </div>
                  ))}
                  {o.items.length > 2 && (
                    <p className="text-sm text-muted">+ {o.items.length - 2} more item(s)</p>
                  )}
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                  <p className="text-base">
                    <span className="text-muted">Total: </span>
                    <span className="font-bold text-ink">{formatINR(o.total)}</span>
                  </p>
                  <div className="flex gap-2">
                    {(o.status === "processing" || o.status === "shipped") && (
                      <button className="rounded-lg border border-ink px-4 py-2 text-sm font-bold text-ink hover:bg-ink hover:text-white">
                        Track
                      </button>
                    )}
                    {o.status === "delivered" && (
                      <button className="rounded-lg border border-ink px-4 py-2 text-sm font-bold text-ink hover:bg-ink hover:text-white">
                        Reorder
                      </button>
                    )}
                    <Link
                      href={`/account/orders/${o.id}`}
                      className="rounded-lg bg-ink px-4 py-2 text-sm font-bold text-white hover:bg-black"
                    >
                      Details
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {visible.length === 0 && (
            <EmptyState
              icon={<Package className="h-6 w-6" strokeWidth={1.4} />}
              title="No orders match this filter"
              description="Try clearing the search or switching tabs — your full order history is just a tap away."
            />
          )}
        </motion.div>
      </SectionReveal>
    </AccountShell>
  );
}
