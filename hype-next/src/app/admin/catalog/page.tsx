"use client";

import { useState } from "react";
import {
  Search,
  Trash2,
  Flag,
  AlertTriangle,
  BookOpen,
  Eye,
} from "lucide-react";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { SectionReveal } from "@/components/motion";
import { cn, formatINR } from "@/lib/utils";
import { AUCTIONS } from "@/lib/mock-data";

const TABS = ["All Products", "Flagged", "Pending Review"] as const;

export default function CatalogPage() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("All Products");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const filtered = AUCTIONS.filter((a) => {
    if (tab === "Flagged") return false;
    if (tab === "Pending Review") return !a.verified;
    return true;
  }).filter((a) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      a.name.toLowerCase().includes(q) ||
      a.brand.toLowerCase().includes(q) ||
      a.seller.toLowerCase().includes(q)
    );
  });

  const toggleSelect = (id: string) => {
    const next = new Set(selected);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSelected(next);
  };

  const toggleAll = () => {
    if (selected.size === filtered.length) {
      setSelected(new Set());
    } else {
      setSelected(new Set(filtered.map((a) => a.id)));
    }
  };

  return (
    <div>
      <Breadcrumb
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Admin", href: "/admin" },
          { label: "Catalog Management" },
        ]}
      />
      <div className="wrap pb-[90px] pt-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink">
                <BookOpen className="h-5 w-5 text-gold-light" strokeWidth={1.6} />
              </div>
              <h1 className="font-disp text-3xl font-extrabold leading-[1.02] tracking-tighter">
                Catalog Management
              </h1>
            </div>
            <p className="mt-2 text-md text-muted">
              Browse and moderate all products listed on the platform.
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
            </button>
          ))}
          <div className="ml-auto flex items-center gap-2 rounded-xl border border-line/40 bg-white px-3.5 py-2.5 text-base">
            <Search className="h-4 w-4 text-muted" />
            <input
              placeholder="Search products…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-44 bg-transparent text-base outline-none placeholder:text-muted"
            />
          </div>
        </div>

        <SectionReveal>
          <div className="overflow-x-auto rounded-hype-lg border border-line/40 bg-white">
            <table className="w-full min-w-[800px] text-left text-base">
              <thead>
                <tr className="border-b border-line/40 text-xs font-bold uppercase tracking-eyebrow text-muted">
                  <th className="w-10 px-4 py-4">
                    <input
                      type="checkbox"
                      checked={selected.size === filtered.length && filtered.length > 0}
                      onChange={toggleAll}
                      className="h-4 w-4 accent-ink"
                    />
                  </th>
                  <th className="px-4 py-4">Product</th>
                  <th className="px-4 py-4">Brand</th>
                  <th className="px-4 py-4">Status</th>
                  <th className="px-4 py-4 text-right">Price</th>
                  <th className="px-4 py-4 text-right">Watchers</th>
                  <th className="px-4 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line/40">
                {filtered.map((product) => {
                  const isSelected = selected.has(product.id);
                  return (
                    <tr
                      key={product.id}
                      className={cn(
                        "transition-colors hover:bg-cream-2",
                        isSelected && "bg-warning-subtle/40",
                      )}
                    >
                      <td className="px-4 py-4">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleSelect(product.id)}
                          className="h-4 w-4 accent-ink"
                        />
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-ink text-base font-bold text-cream-2">
                            {product.name[0]}
                          </div>
                          <div className="min-w-0">
                            <div className="truncate font-semibold text-ink">
                              {product.name}
                            </div>
                            <div className="text-sm text-muted">{product.id}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-sm text-ink">{product.brand}</td>
                      <td className="px-4 py-4">
                        <span
                          className={cn(
                            "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold",
                            product.status === "live"
                              ? "bg-success-subtle text-success"
                              : product.status === "upcoming"
                                ? "bg-info-subtle text-info"
                                : "bg-cream-3 text-ink-muted",
                          )}
                        >
                          <span
                            className={cn(
                              "h-1.5 w-1.5 rounded-full",
                              product.status === "live"
                                ? "bg-success"
                                : product.status === "upcoming"
                                  ? "bg-info"
                                  : "bg-ink-muted",
                            )}
                          />
                          {product.status === "live"
                            ? "Live"
                            : product.status === "upcoming"
                              ? "Upcoming"
                              : "Sold"}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-right font-disp font-extrabold text-ink">
                        {formatINR(product.currentBid || product.lowestAsk || 0)}
                      </td>
                      <td className="px-4 py-4 text-right text-sm text-muted">
                        {product.watchers || 0}
                      </td>
                      <td className="px-4 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button className="flex h-8 w-8 items-center justify-center rounded-full border border-line/40 text-muted transition-all hover:border-ink/30 hover:text-ink active:scale-[0.97]">
                            <Eye className="h-3.5 w-3.5" />
                          </button>
                          <button className="flex h-8 w-8 items-center justify-center rounded-full border border-line/40 text-ink-muted transition-all hover:border-live/30 hover:text-live active:scale-[0.97]">
                            <Flag className="h-3.5 w-3.5" />
                          </button>
                          <button className="flex h-8 w-8 items-center justify-center rounded-full border border-line/40 text-ink-muted transition-all hover:border-live/30 hover:text-live active:scale-[0.97]">
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div className="flex flex-col items-center py-14 text-center">
                <AlertTriangle className="mb-3 h-6 w-6 text-muted" strokeWidth={1.4} />
                <p className="text-base font-semibold text-muted">No products found</p>
              </div>
            )}
          </div>
        </SectionReveal>
      </div>
    </div>
  );
}
