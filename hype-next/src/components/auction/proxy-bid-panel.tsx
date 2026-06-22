"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Crosshair, X, Info } from "lucide-react";
import { formatINR } from "@/lib/utils";
import { reduceMotion, ease, dur } from "@/lib/motion";
import { useToast } from "@/components/motion/toast";
import type { Auction } from "@/types/auction";

interface ProxyBidPanelProps {
  auction: Auction;
  currentBid: number;
  walletBalance: number;
  onProxyPlaced?: (maxBid: number) => void;
}

interface ProxyBid {
  maxBid: number;
  active: boolean;
}

export function ProxyBidPanel({
  auction,
  currentBid,
  walletBalance,
  onProxyPlaced,
}: ProxyBidPanelProps) {
  const [open, setOpen] = useState(false);
  const [maxBid, setMaxBid] = useState(currentBid + auction.minIncrement);
  const [saving, setSaving] = useState(false);
  const [existing, setExisting] = useState<ProxyBid | null>(null);
  const toast = useToast();
  const minNext = currentBid + auction.minIncrement;

  useEffect(() => {
    let cancelled = false;
    async function fetchProxy() {
      try {
        const res = await fetch(`/api/proxy-bids?auctionId=${auction.id}`);
        if (!res.ok) return;
        const data = await res.json();
        if (!cancelled && data?.proxy) {
          setExisting({ maxBid: data.proxy.maxBid, active: data.proxy.active });
          setMaxBid(Math.max(data.proxy.maxBid, minNext));
        }
      } catch {
        // silently ignore
      }
    }
    fetchProxy();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auction.id]);

  async function saveProxy() {
    if (saving) return;
    if (maxBid < minNext) {
      toast(`Max bid must be at least ${formatINR(minNext)}.`, "error");
      return;
    }
    if (maxBid > walletBalance) {
      toast(
        `Insufficient wallet balance. Available: ${formatINR(walletBalance)}.`,
        "error",
      );
      return;
    }
    setSaving(true);
    try {
      const res = await fetch("/api/proxy-bids", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ auctionId: auction.id, maxBid }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error ?? "Failed to set proxy bid");
      }
      setExisting({ maxBid, active: true });
      toast(
        `Proxy bid set at ${formatINR(maxBid)}. We'll auto-bid for you up to this amount.`,
        "success",
      );
      onProxyPlaced?.(maxBid);
      setOpen(false);
    } catch (e) {
      toast(e instanceof Error ? e.message : "Couldn't set proxy bid.", "error");
    } finally {
      setSaving(false);
    }
  }

  async function cancelProxy() {
    try {
      await fetch(`/api/proxy-bids?auctionId=${auction.id}`, { method: "DELETE" });
      setExisting(null);
      toast("Proxy bid cancelled.", "info");
    } catch {
      toast("Couldn't cancel proxy bid.", "error");
    }
  }

  return (
    <div className="rounded-md border border-gold/30 bg-gold/5 p-4">
      {/* Header / toggle */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between text-left"
        aria-expanded={open}
      >
        <span className="inline-flex items-center gap-2 text-sm font-bold text-ink">
          <Crosshair className="h-4 w-4 text-gold-dark" strokeWidth={2} />
          Set Max Bid
          {existing?.active && (
            <span className="rounded-full bg-gold/20 px-2 py-0.5 text-2xs font-semibold uppercase tracking-eyebrow text-gold-dark">
              Active · {formatINR(existing.maxBid)}
            </span>
          )}
        </span>
        <span className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
          {open ? "Hide" : "Enable"}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={reduceMotion({ duration: dur.base, ease: ease.out })}
            style={{ overflow: "hidden" }}
            className="mt-3"
          >
            <p className="flex items-start gap-1.5 text-xs leading-relaxed text-ink-muted">
              <Info className="mt-0.5 h-3.5 w-3.5 flex-none text-gold-dark" />
              We&apos;ll automatically bid on your behalf, one increment at a time, until your max
              is reached. Other bidders won&apos;t see your max.
            </p>
            <div className="mt-3 flex items-center gap-2">
              <div className="flex flex-1 items-center rounded-md border border-line/70 bg-cream px-3 py-2.5">
                <span className="text-sm text-ink-muted">₹</span>
                <input
                  type="number"
                  value={maxBid}
                  onChange={(e) => setMaxBid(Number(e.target.value))}
                  min={minNext}
                  step={auction.minIncrement}
                  className="w-full bg-transparent px-1 text-lg font-medium tabular-nums text-ink outline-none"
                />
              </div>
              <button
                type="button"
                onClick={saveProxy}
                disabled={saving || maxBid < minNext || maxBid > walletBalance}
                className="inline-flex h-11 items-center justify-center rounded-md bg-ink px-4 text-xs font-bold uppercase tracking-button text-cream-2 transition-all duration-200 hover:shadow-gold active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? "Saving..." : existing?.active ? "Update" : "Set max"}
              </button>
            </div>
            <p className="mt-1.5 text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
              Min: {formatINR(minNext)} · Wallet: {formatINR(walletBalance)}
            </p>
            {existing?.active && (
              <button
                type="button"
                onClick={cancelProxy}
                className="mt-2 inline-flex items-center gap-1 text-2xs font-semibold uppercase tracking-eyebrow text-live hover:underline"
              >
                <X className="h-3 w-3" /> Cancel proxy bid
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
