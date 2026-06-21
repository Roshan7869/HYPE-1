"use client";

import {
  Users,
  FileCheck,
  AlertTriangle,
  IndianRupee,
  ArrowUpRight,
  ArrowDownRight,
  Shield,
  UserCheck,
  Scale,
  Settings,
} from "lucide-react";
import { SectionReveal } from "@/components/motion";
import { cn, formatINR } from "@/lib/utils";

const AUDIT_LOG = [
  { action: "KYC Approved", admin: "Admin", target: "KickStreet (Priya S.)", timestamp: "Jun 15, 08:30" },
  { action: "Dispute Resolved", admin: "Admin", target: "ORD-005 (Supreme Box Logo)", timestamp: "Jun 14, 11:00" },
  { action: "Catalog Item Removed", admin: "Admin", target: "Nike Dunk Low (ax-004)", timestamp: "Jun 13, 15:00" },
  { action: "KYC Rejected", admin: "Admin", target: "DropZone Sneakers (Neha G.)", timestamp: "Jun 12, 10:00" },
  { action: "New Seller Registered", admin: "System", target: "UrbanKicks (Vikram J.)", timestamp: "Jun 11, 09:15" },
  { action: "Dispute Escalated", admin: "Admin", target: "ORD-007 (Off-White AJ1)", timestamp: "Jun 10, 16:00" },
  { action: "Commission Updated", admin: "Admin", target: "Sneakers category — 12%", timestamp: "Jun 09, 14:30" },
];

const STATS = [
  { label: "Total Sellers", value: "247", icon: Users, delta: "+12 this month", up: true },
  { label: "Pending KYC", value: "8", icon: FileCheck, delta: "+3 this week", up: false },
  { label: "Active Disputes", value: "4", icon: AlertTriangle, delta: "-2 from last week", up: true },
  { label: "GMV (30d)", value: formatINR(2845000), icon: IndianRupee, delta: "+18.4%", up: true },
];

export default function AdminDashboardPage() {
  return (
    <div>
      <div className="wrap pb-[90px] pt-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink">
                <Shield className="h-5 w-5 text-gold-light" strokeWidth={1.6} />
              </div>
              <h1 className="font-disp text-3xl font-extrabold leading-[1.02] tracking-tighter">
                Admin Dashboard
              </h1>
            </div>
            <p className="mt-2 text-md text-ink-muted">
              Monitor platform health, sellers, disputes, and revenue.
            </p>
          </div>
          <div className="mt-1 flex items-center gap-2">
            <span className="rounded-full bg-success-subtle px-3 py-1.5 text-xs font-bold text-success">
              ● Live
            </span>
          </div>
        </div>

        <SectionReveal>
          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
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
                <div className="mt-3 text-sm font-semibold uppercase tracking-eyebrow text-ink-muted">
                  {s.label}
                </div>
                <div className="mt-1 font-disp text-hero font-extrabold leading-none tracking-tighter">
                  {s.value}
                </div>
              </div>
            ))}
          </div>
        </SectionReveal>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_340px]">
          <SectionReveal>
            <div className="rounded-hype-lg border border-line/40 bg-white p-6 transition-shadow hover:shadow-md">
              <h2 className="font-disp text-lg font-extrabold">Recent Activity</h2>
              <p className="mt-1 text-sm text-ink-muted">Latest admin actions across the platform</p>
              <div className="mt-4 space-y-0">
                {AUDIT_LOG.map((entry, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 border-b border-line-soft py-3 last:border-b-0"
                  >
                    <div
                      className={cn(
                        "flex h-8 w-8 flex-none items-center justify-center rounded-full text-2xs font-bold uppercase tracking-eyebrow",
                        entry.action.startsWith("KYC") && entry.action.includes("Approved")
                          ? "bg-success-subtle text-success"
                          : entry.action.startsWith("KYC")
                            ? "bg-live/10 text-live"
                            : entry.action.includes("Resolved") || entry.action.includes("Updated")
                              ? "bg-info-subtle text-info"
                              : "bg-warning-subtle text-warning",
                      )}
                    >
                      {entry.action.split(" ")[0][0]}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-semibold text-ink">{entry.action}</div>
                      <div className="text-sm text-ink-muted">{entry.target}</div>
                    </div>
                    <div className="text-right text-xs text-ink-muted">{entry.timestamp}</div>
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.05}>
            <div className="rounded-hype-lg border border-line/40 bg-white p-6 transition-shadow hover:shadow-md">
              <h2 className="font-disp text-lg font-extrabold">Quick Actions</h2>
              <p className="mt-1 text-sm text-ink-muted">Common admin tasks</p>
              <div className="mt-4 space-y-3">
                <button className="flex w-full items-center gap-3 rounded-xl border border-line/40 bg-cream-2 px-4 py-3 text-left text-sm font-semibold text-ink transition-all hover:border-ink/20 hover:bg-cream active:scale-[0.97]">
                  <UserCheck className="h-4 w-4 text-gold" strokeWidth={1.6} />
                  Approve Pending Sellers
                  <span className="ml-auto rounded-full bg-warning-subtle px-2 py-0.5 text-2xs font-bold text-warning">
                    5
                  </span>
                </button>
                <button className="flex w-full items-center gap-3 rounded-xl border border-line/40 bg-cream-2 px-4 py-3 text-left text-sm font-semibold text-ink transition-all hover:border-ink/20 hover:bg-cream active:scale-[0.97]">
                  <Scale className="h-4 w-4 text-gold" strokeWidth={1.6} />
                  Resolve Open Disputes
                  <span className="ml-auto rounded-full bg-live/10 px-2 py-0.5 text-2xs font-bold text-live">
                    3
                  </span>
                </button>
                <button className="flex w-full items-center gap-3 rounded-xl border border-line/40 bg-cream-2 px-4 py-3 text-left text-sm font-semibold text-ink transition-all hover:border-ink/20 hover:bg-cream active:scale-[0.97]">
                  <Settings className="h-4 w-4 text-gold" strokeWidth={1.6} />
                  Update Platform Settings
                </button>
              </div>
            </div>
          </SectionReveal>
        </div>
      </div>
    </div>
  );
}
