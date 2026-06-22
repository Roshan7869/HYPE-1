"use client";

import Link from "next/link";
import { Wallet, Plus } from "lucide-react";
import { formatINR } from "@/lib/utils";

interface WalletBalanceProps {
  balance: number;
  className?: string;
}

export function WalletBalance({ balance, className }: WalletBalanceProps) {
  return (
    <div
      className={`flex items-center justify-between rounded-md border border-line/40 bg-cream px-4 py-2.5 ${className ?? ""}`}
    >
      <span className="inline-flex items-center gap-2 text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
        <Wallet className="h-3.5 w-3.5 text-gold-dark" strokeWidth={1.8} />
        Wallet balance
      </span>
      <span className="flex items-center gap-3">
        <b className="font-disp text-sm font-bold tabular-nums text-ink">
          {formatINR(balance)}
        </b>
        <Link
          href="/account/profile"
          className="inline-flex items-center gap-1 rounded-full border border-line/60 px-2 py-0.5 text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim hover:border-ink/30 hover:text-ink transition-all"
        >
          <Plus className="h-3 w-3" /> Add funds
        </Link>
      </span>
    </div>
  );
}
