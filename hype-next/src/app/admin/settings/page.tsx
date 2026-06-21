"use client";

import { useState } from "react";
import {
  Settings,
  Save,
  Percent,
  Clock,
  Shield,
  CheckCircle2,
} from "lucide-react";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { SectionReveal } from "@/components/motion";
import { cn } from "@/lib/utils";

interface FeeRow {
  category: string;
  commission: number;
  listing: number;
}

const INITIAL_FEES: FeeRow[] = [
  { category: "Sneakers", commission: 12, listing: 299 },
  { category: "Streetwear", commission: 10, listing: 199 },
  { category: "Accessories", commission: 15, listing: 499 },
  { category: "Collectibles", commission: 10, listing: 199 },
];

const SLA_ITEMS = [
  { label: "Authenticity Disputes", days: 2 },
  { label: "Shipping Disputes", days: 3 },
  { label: "Not as Described", days: 3 },
  { label: "Escalated Disputes", days: 5 },
];

const ADMIN_USERS = [
  { name: "Rajan M.", email: "rajan@hype.in", role: "Super Admin", color: "bg-info-subtle text-info" },
  { name: "Priya S.", email: "priya@hype.in", role: "Admin", color: "bg-info-subtle text-info" },
  { name: "Amit K.", email: "amit@hype.in", role: "Moderator", color: "bg-cream-3 text-ink-muted" },
];

export default function SettingsPage() {
  const [fees, setFees] = useState<FeeRow[]>(INITIAL_FEES);
  const [slas, setSlas] = useState(SLA_ITEMS);
  const [saved, setSaved] = useState(false);

  const updateFee = (i: number, key: keyof FeeRow, value: number) => {
    const next = [...fees];
    next[i] = { ...next[i], [key]: value };
    setFees(next);
  };

  const updateSla = (i: number, value: number) => {
    const next = [...slas];
    next[i] = { ...next[i], days: value };
    setSlas(next);
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div>
      <Breadcrumb
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Admin", href: "/admin" },
          { label: "Settings" },
        ]}
      />
      <div className="wrap pb-[90px] pt-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink">
                <Settings className="h-5 w-5 text-gold-light" strokeWidth={1.6} />
              </div>
              <h1 className="font-disp text-3xl font-extrabold leading-[1.02] tracking-tighter">
                Platform Settings
              </h1>
            </div>
            <p className="mt-2 text-md text-muted">
              Configure platform fees, dispute SLAs, and admin access.
            </p>
          </div>
          <button
            onClick={handleSave}
            className="mt-1 inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-base font-bold text-cream-2 transition-all hover:bg-black active:scale-[0.97]"
          >
            {saved ? (
              <>
                <CheckCircle2 className="h-4 w-4 text-success" /> Saved
              </>
            ) : (
              <>
                <Save className="h-4 w-4" /> Save Changes
              </>
            )}
          </button>
        </div>

        <div className="mt-8 space-y-6">
          {/* Platform Fees */}
          <SectionReveal>
            <div className="rounded-hype-lg border border-line/40 bg-white p-6 transition-shadow hover:shadow-md">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gold/20">
                  <Percent className="h-4 w-4 text-gold-dark" strokeWidth={1.6} />
                </div>
                <div>
                  <h2 className="font-disp text-lg font-extrabold">Platform Fees</h2>
                  <p className="text-sm text-muted">Commission and listing fees per category</p>
                </div>
              </div>
              <div className="mt-5 overflow-x-auto">
                <table className="w-full min-w-[500px] text-left text-base">
                  <thead>
                    <tr className="border-b border-line/40 text-xs font-bold uppercase tracking-eyebrow text-muted">
                      <th className="py-3 pl-2">Category</th>
                      <th className="py-3 text-right">Commission %</th>
                      <th className="py-3 pr-2 text-right">Listing Fee (₹)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line/40">
                    {fees.map((row, i) => (
                      <tr key={row.category} className="transition-colors hover:bg-cream-2">
                        <td className="py-3 pl-2 font-semibold text-ink">{row.category}</td>
                        <td className="py-3 text-right">
                          <input
                            type="number"
                            value={row.commission}
                            onChange={(e) => updateFee(i, "commission", Number(e.target.value))}
                            className="w-20 rounded-lg border border-line/40 bg-cream-2 px-3 py-1.5 text-right text-base font-semibold outline-none transition-colors focus:border-ink/40"
                            min={0}
                            max={100}
                          />
                        </td>
                        <td className="py-3 pr-2 text-right">
                          <input
                            type="number"
                            value={row.listing}
                            onChange={(e) => updateFee(i, "listing", Number(e.target.value))}
                            className="w-20 rounded-lg border border-line/40 bg-cream-2 px-3 py-1.5 text-right text-base font-semibold outline-none transition-colors focus:border-ink/40"
                            min={0}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </SectionReveal>

          {/* Dispute SLA */}
          <SectionReveal delay={0.05}>
            <div className="rounded-hype-lg border border-line/40 bg-white p-6 transition-shadow hover:shadow-md">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-info-subtle">
                  <Clock className="h-4 w-4 text-info" strokeWidth={1.6} />
                </div>
                <div>
                  <h2 className="font-disp text-lg font-extrabold">Dispute SLA</h2>
                  <p className="text-sm text-muted">Resolution time targets per dispute type</p>
                </div>
              </div>
              <div className="mt-5 space-y-3">
                {slas.map((sla, i) => (
                  <div
                    key={sla.label}
                    className="flex items-center justify-between rounded-xl border border-line/40 bg-cream-2 px-5 py-3"
                  >
                    <span className="text-base font-semibold text-ink">{sla.label}</span>
                    <div className="flex items-center gap-3">
                      <input
                        type="number"
                        value={sla.days}
                        onChange={(e) => updateSla(i, Number(e.target.value))}
                        className="w-16 rounded-lg border border-line/40 bg-white px-3 py-1.5 text-center text-base font-semibold outline-none transition-colors focus:border-ink/40"
                        min={1}
                      />
                      <span className="text-sm text-muted">days</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>

          {/* Admin Users */}
          <SectionReveal delay={0.1}>
            <div className="rounded-hype-lg border border-line/40 bg-white p-6 transition-shadow hover:shadow-md">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-success-subtle">
                  <Shield className="h-4 w-4 text-success" strokeWidth={1.6} />
                </div>
                <div>
                  <h2 className="font-disp text-lg font-extrabold">Admin Users</h2>
                  <p className="text-sm text-muted">People with platform admin access</p>
                </div>
              </div>
              <div className="mt-5 space-y-3">
                {ADMIN_USERS.map((u) => (
                  <div
                    key={u.email}
                    className="flex items-center justify-between rounded-xl border border-line/40 bg-cream-2 px-5 py-3"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-sm font-bold text-cream-2">
                        {u.name[0]}
                      </div>
                      <div>
                        <div className="font-semibold text-ink">{u.name}</div>
                        <div className="text-sm text-muted">{u.email}</div>
                      </div>
                    </div>
                    <span className={cn("rounded-full px-3 py-1 text-xs font-bold", u.color)}>
                      {u.role}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>
        </div>
      </div>
    </div>
  );
}
