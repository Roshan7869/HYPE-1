"use client";

import { useState } from "react";
import {
  Search,
  Eye,
  Check,
  X,
  AlertTriangle,
  UserCheck,
  Phone,
  Mail,
  FileText,
} from "lucide-react";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { SectionReveal } from "@/components/motion";
import { cn } from "@/lib/utils";

type SellerStatus = "pending" | "approved" | "rejected" | "flagged";

const TABS = ["Pending", "Approved", "Rejected", "Flagged"] as const;

interface Seller {
  id: string;
  storeName: string;
  sellerName: string;
  email: string;
  phone: string;
  status: SellerStatus;
  documents: string;
  submittedAt: string;
}

const SELLERS: Seller[] = [
  { id: "sel-001", storeName: "SoleHeaven India", sellerName: "Rahul K.", email: "rahul@soleheaven.in", phone: "+91 98765 43210", status: "pending", documents: "3 docs", submittedAt: "Jun 18, 2026" },
  { id: "sel-002", storeName: "KickStreet", sellerName: "Priya S.", email: "priya@kickstreet.in", phone: "+91 87654 32109", status: "approved", documents: "3 docs", submittedAt: "Jun 15, 2026" },
  { id: "sel-003", storeName: "ResellClub India", sellerName: "Arun M.", email: "arun@resellclub.in", phone: "+91 76543 21098", status: "flagged", documents: "3 docs", submittedAt: "Jun 10, 2026" },
  { id: "sel-004", storeName: "DropZone Sneakers", sellerName: "Neha G.", email: "neha@dropzone.in", phone: "+91 65432 10987", status: "rejected", documents: "2 docs", submittedAt: "Jun 05, 2026" },
  { id: "sel-005", storeName: "UrbanKicks", sellerName: "Vikram J.", email: "vikram@urbankicks.in", phone: "+91 54321 09876", status: "pending", documents: "3 docs", submittedAt: "Jun 19, 2026" },
];

const STATUS_STYLES: Record<SellerStatus, { bg: string; text: string; dot: string; label: string }> = {
  pending: { bg: "bg-warning-subtle", text: "text-warning", dot: "bg-warning", label: "Pending" },
  approved: { bg: "bg-success-subtle", text: "text-success", dot: "bg-success", label: "Approved" },
  rejected: { bg: "bg-live/10", text: "text-live", dot: "bg-live", label: "Rejected" },
  flagged: { bg: "bg-warning-subtle", text: "text-warning", dot: "bg-warning", label: "Flagged" },
};

export default function OnboardingPage() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Pending");
  const [search, setSearch] = useState("");

  const filtered = SELLERS.filter((s) => {
    if (tab === "Pending") return s.status === "pending";
    if (tab === "Approved") return s.status === "approved";
    if (tab === "Rejected") return s.status === "rejected";
    if (tab === "Flagged") return s.status === "flagged";
    return true;
  }).filter((s) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      s.storeName.toLowerCase().includes(q) ||
      s.sellerName.toLowerCase().includes(q) ||
      s.email.toLowerCase().includes(q)
    );
  });

  const counts = {
    Pending: SELLERS.filter((s) => s.status === "pending").length,
    Approved: SELLERS.filter((s) => s.status === "approved").length,
    Rejected: SELLERS.filter((s) => s.status === "rejected").length,
    Flagged: SELLERS.filter((s) => s.status === "flagged").length,
  };

  return (
    <div>
      <Breadcrumb
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Admin", href: "/admin" },
          { label: "Seller Onboarding" },
        ]}
      />
      <div className="wrap pb-[90px] pt-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink">
                <UserCheck className="h-5 w-5 text-gold-light" strokeWidth={1.6} />
              </div>
              <h1 className="font-disp text-3xl font-extrabold leading-[1.02] tracking-tighter">
                Seller Onboarding
              </h1>
            </div>
            <p className="mt-2 text-md text-muted">
              Review and manage seller applications and KYC submissions.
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
              placeholder="Search sellers…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-44 bg-transparent text-base outline-none placeholder:text-muted"
            />
          </div>
        </div>

        <SectionReveal>
          <div className="overflow-x-auto rounded-hype-lg border border-line/40 bg-white">
            <table className="w-full min-w-[900px] text-left text-base">
              <thead>
                <tr className="border-b border-line/40 text-xs font-bold uppercase tracking-eyebrow text-muted">
                  <th className="px-5 py-4">Seller Name &amp; Store</th>
                  <th className="px-5 py-4">Contact</th>
                  <th className="px-5 py-4">Documents</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Submitted</th>
                  <th className="px-5 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line/40">
                {filtered.map((seller) => {
                  const s = STATUS_STYLES[seller.status];
                  return (
                    <tr key={seller.id} className="transition-colors hover:bg-cream-2">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-ink text-sm font-bold text-cream-2">
                            {seller.storeName[0]}
                          </div>
                          <div>
                            <div className="font-semibold text-ink">{seller.storeName}</div>
                            <div className="text-sm text-muted">{seller.sellerName}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex flex-col gap-1">
                          <span className="flex items-center gap-1.5 text-sm text-ink">
                            <Mail className="h-3 w-3 text-muted" /> {seller.email}
                          </span>
                          <span className="flex items-center gap-1.5 text-sm text-muted">
                            <Phone className="h-3 w-3" /> {seller.phone}
                          </span>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-cream-2 px-3 py-1 text-sm font-medium text-ink">
                          <FileText className="h-3 w-3 text-muted" />
                          {seller.documents}
                        </span>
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
                      <td className="px-5 py-4 text-sm text-muted">{seller.submittedAt}</td>
                      <td className="px-5 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button className="flex h-8 w-8 items-center justify-center rounded-full border border-line/40 text-muted transition-all hover:border-ink/30 hover:text-ink active:scale-[0.97]">
                            <Eye className="h-3.5 w-3.5" />
                          </button>
                          <button className="flex h-8 w-8 items-center justify-center rounded-full border border-line/40 text-ink-muted transition-all hover:border-success/30 hover:text-success active:scale-[0.97]">
                            <Check className="h-3.5 w-3.5" />
                          </button>
                          <button className="flex h-8 w-8 items-center justify-center rounded-full border border-line/40 text-ink-muted transition-all hover:border-live/30 hover:text-live active:scale-[0.97]">
                            <X className="h-3.5 w-3.5" />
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
                <p className="text-base font-semibold text-muted">No sellers found</p>
              </div>
            )}
          </div>
        </SectionReveal>
      </div>
    </div>
  );
}
