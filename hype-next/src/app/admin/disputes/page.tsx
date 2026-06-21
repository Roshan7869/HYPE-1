"use client";

import { useState } from "react";
import {
  Search,
  Eye,
  Scale,
  AlertTriangle,
} from "lucide-react";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { SectionReveal } from "@/components/motion";
import { cn, formatINR } from "@/lib/utils";

const TABS = ["Open", "In Review", "Resolved", "Escalated"] as const;

type DisputeStatus = "open" | "in_review" | "resolved" | "escalated";
type DisputeType = "authenticity" | "not_as_described" | "shipping" | "other";

interface Dispute {
  id: string;
  type: DisputeType;
  orderId: string;
  itemName: string;
  buyer: string;
  seller: string;
  amount: number;
  status: DisputeStatus;
  openedAt: string;
}

const DISPUTES: Dispute[] = [
  { id: "dsp-001", type: "authenticity", orderId: "ORD-001", itemName: "Air Jordan 1 Retro High OG 'Mocha'", buyer: "Ankit P.", seller: "SoleHeaven India", amount: 18500, status: "open", openedAt: "Jun 19, 2026" },
  { id: "dsp-002", type: "shipping", orderId: "ORD-003", itemName: "Yeezy 350 V2 Beluga", buyer: "Sneha R.", seller: "KickStreet", amount: 25200, status: "in_review", openedAt: "Jun 17, 2026" },
  { id: "dsp-003", type: "not_as_described", orderId: "ORD-005", itemName: "Supreme Box Logo Hoodie", buyer: "Rohit D.", seller: "ResellClub India", amount: 31000, status: "resolved", openedAt: "Jun 10, 2026" },
  { id: "dsp-004", type: "other", orderId: "ORD-007", itemName: "Off-White Air Jordan 1", buyer: "Divya K.", seller: "UrbanKicks", amount: 83200, status: "escalated", openedAt: "Jun 14, 2026" },
];

const STATUS_STYLES: Record<DisputeStatus, { bg: string; text: string; dot: string; label: string }> = {
  open: { bg: "bg-warning-subtle", text: "text-warning", dot: "bg-warning", label: "Open" },
  in_review: { bg: "bg-info-subtle", text: "text-info", dot: "bg-info", label: "In Review" },
  resolved: { bg: "bg-success-subtle", text: "text-success", dot: "bg-success", label: "Resolved" },
  escalated: { bg: "bg-live/10", text: "text-live", dot: "bg-live", label: "Escalated" },
};

const TYPE_STYLES: Record<DisputeType, string> = {
  authenticity: "bg-info-subtle text-info",
  not_as_described: "bg-info-subtle text-info",
  shipping: "bg-warning-subtle text-warning",
  other: "bg-cream-3 text-ink-muted",
};

const TYPE_LABELS: Record<DisputeType, string> = {
  authenticity: "Authenticity",
  not_as_described: "Not as Described",
  shipping: "Shipping",
  other: "Other",
};

export default function DisputesPage() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Open");
  const [search, setSearch] = useState("");

  const filtered = DISPUTES.filter((d) => {
    if (tab === "Open") return d.status === "open";
    if (tab === "In Review") return d.status === "in_review";
    if (tab === "Resolved") return d.status === "resolved";
    if (tab === "Escalated") return d.status === "escalated";
    return true;
  }).filter((d) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return d.itemName.toLowerCase().includes(q) || d.orderId.toLowerCase().includes(q) || d.buyer.toLowerCase().includes(q) || d.seller.toLowerCase().includes(q);
  });

  const counts = {
    Open: DISPUTES.filter((d) => d.status === "open").length,
    "In Review": DISPUTES.filter((d) => d.status === "in_review").length,
    Resolved: DISPUTES.filter((d) => d.status === "resolved").length,
    Escalated: DISPUTES.filter((d) => d.status === "escalated").length,
  };

  return (
    <div>
      <Breadcrumb
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Admin", href: "/admin" },
          { label: "Escrow & Disputes" },
        ]}
      />
      <div className="wrap pb-[90px] pt-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink">
                <Scale className="h-5 w-5 text-gold-light" strokeWidth={1.6} />
              </div>
              <h1 className="font-disp text-3xl font-extrabold leading-[1.02] tracking-tighter">
                Escrow &amp; Disputes
              </h1>
            </div>
            <p className="mt-2 text-md text-muted">
              Manage escrow releases, resolve disputes, and oversee the resolution process.
            </p>
          </div>
        </div>

        <div className="mt-6 mb-6 flex flex-wrap items-center gap-3">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn(
                "rounded-full px-[22px] py-2.5 text-base font-semibold transition-all active:scale-[0.97]",
                tab === t ? "bg-ink text-cream-2" : "bg-transparent text-ink-muted hover:text-ink",
              )}
            >
              {t}
              <span
                className={cn(
                  "ml-2 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-xs font-bold",
                  tab === t ? "bg-cream-2/15 text-cream-2" : "bg-cream-2 text-ink-muted",
                )}
              >
                {counts[t]}
              </span>
            </button>
          ))}
          <div className="ml-auto flex items-center gap-2 rounded-xl border border-line/40 bg-white px-3.5 py-2.5 text-base">
            <Search className="h-4 w-4 text-muted" />
            <input
              placeholder="Search disputes…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-44 bg-transparent text-base outline-none placeholder:text-muted"
            />
          </div>
        </div>

        <SectionReveal>
          <div className="overflow-x-auto rounded-hype-lg border border-line/40 bg-white">
            <table className="w-full min-w-[1000px] text-left text-base">
              <thead>
                <tr className="border-b border-line/40 text-xs font-bold uppercase tracking-eyebrow text-muted">
                  <th className="px-5 py-4">Dispute ID</th>
                  <th className="px-5 py-4">Type</th>
                  <th className="px-5 py-4">Order / Item</th>
                  <th className="px-5 py-4">Parties</th>
                  <th className="px-5 py-4 text-right">Amount</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Opened</th>
                  <th className="px-5 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line/40">
                {filtered.map((d) => {
                  const s = STATUS_STYLES[d.status];
                  return (
                    <tr key={d.id} className="transition-colors hover:bg-cream-2">
                      <td className="px-5 py-4">
                        <span className="font-semibold text-ink">{d.id}</span>
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={cn(
                            "inline-flex rounded-full px-3 py-1 text-xs font-bold",
                            TYPE_STYLES[d.type],
                          )}
                        >
                          {TYPE_LABELS[d.type]}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="font-semibold text-ink">{d.orderId}</div>
                        <div className="text-sm text-muted">{d.itemName}</div>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm text-ink">{d.buyer}</span>
                          <span className="text-xs text-muted">vs</span>
                          <span className="text-sm text-ink">{d.seller}</span>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-right font-disp font-extrabold text-ink">
                        {formatINR(d.amount)}
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={cn(
                            "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold",
                            s.bg,
                            s.text,
                          )}
                        >
                          <span className={cn("h-1.5 w-1.5 rounded-full", s.dot)} />
                          {s.label}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-sm text-muted">{d.openedAt}</td>
                      <td className="px-5 py-4 text-right">
                        <button className="flex h-8 w-8 items-center justify-center rounded-full border border-line/40 text-muted transition-all hover:border-ink/30 hover:text-ink active:scale-[0.97]">
                          <Eye className="h-3.5 w-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div className="flex flex-col items-center py-14 text-center">
                <AlertTriangle className="mb-3 h-6 w-6 text-muted" strokeWidth={1.4} />
                <p className="text-base font-semibold text-muted">No disputes found</p>
              </div>
            )}
          </div>
        </SectionReveal>
      </div>
    </div>
  );
}
