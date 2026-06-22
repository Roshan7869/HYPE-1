"use client";

import { motion } from "framer-motion";
import { AlertCircle, Gavel, ShieldCheck, Truck, RotateCcw } from "lucide-react";
import { Modal } from "@/components/motion/modal";
import { formatINR } from "@/lib/utils";
import { reduceMotion, ease, dur } from "@/lib/motion";
import type { Auction } from "@/types/auction";

interface ConfirmBidModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  auction: Auction;
  bidAmount: number;
  walletBalance: number;
  confirming?: boolean;
}

export function ConfirmBidModal({
  open,
  onClose,
  onConfirm,
  auction,
  bidAmount,
  walletBalance,
  confirming,
}: ConfirmBidModalProps) {
  const insufficient = bidAmount > walletBalance;

  return (
    <Modal open={open} onClose={onClose} ariaLabel="Confirm your bid" className="max-w-md">
      <div className="flex items-center gap-3 border-b border-line/40 pb-4">
        <div className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-gold/15">
          <Gavel className="h-5 w-5 text-gold-dark" strokeWidth={1.8} />
        </div>
        <div>
          <h2 className="font-disp text-lg font-bold tracking-tight text-ink">Confirm your bid</h2>
          <p className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
            Review before you commit
          </p>
        </div>
      </div>

      {/* Lot thumbnail + name */}
      <div className="mt-4 flex items-center gap-3 rounded-md border border-line/40 bg-cream-2 p-3">
        <div
          className="h-14 w-14 flex-none rounded-md bg-cover bg-center"
          style={{
            backgroundImage: `url(${auction.imageUrl})`,
            backgroundSize: "cover",
          }}
        />
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-ink">{auction.name}</p>
          <p className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
            Lot {auction.lotNumber} · {auction.brand}
          </p>
        </div>
      </div>

      {/* Bid amount + commitment copy */}
      <div className="mt-4 space-y-3">
        <div className="flex items-center justify-between rounded-md bg-ink px-4 py-3">
          <span className="text-2xs font-semibold uppercase tracking-eyebrow text-cream-2/70">
            Your bid
          </span>
          <motion.b
            key={bidAmount}
            initial={{ scale: 0.96 }}
            animate={{ scale: 1 }}
            transition={reduceMotion({ duration: dur.fast, ease: ease.out })}
            className="font-disp text-2xl font-extrabold tracking-tight text-cream-2 tabular-nums"
          >
            {formatINR(bidAmount)}
          </motion.b>
        </div>

        {insufficient ? (
          <div className="flex items-start gap-2 rounded-md border border-live/30 bg-live/5 p-3 text-sm text-live">
            <AlertCircle className="mt-0.5 h-4 w-4 flex-none" strokeWidth={2} />
            <div>
              <p className="font-semibold">Insufficient wallet balance</p>
              <p className="mt-0.5 text-ink-muted">
                Available: {formatINR(walletBalance)}. Add funds to place this bid.
              </p>
            </div>
          </div>
        ) : (
          <p className="text-sm leading-relaxed text-ink-muted">
            By confirming, you commit to pay{" "}
            <b className="text-ink">{formatINR(bidAmount)}</b> if you win this auction. Bids are
            binding and cannot be retracted.
          </p>
        )}

        {/* Trust signals */}
        <div className="grid grid-cols-3 gap-2 border-t border-line/40 pt-3">
          <div className="flex flex-col items-center gap-1 text-center">
            <ShieldCheck className="h-4 w-4 text-gold-dark" strokeWidth={1.8} />
            <span className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
              HYPE Verified
            </span>
          </div>
          <div className="flex flex-col items-center gap-1 text-center">
            <Truck className="h-4 w-4 text-gold-dark" strokeWidth={1.8} />
            <span className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
              Free · Insured
            </span>
          </div>
          <div className="flex flex-col items-center gap-1 text-center">
            <RotateCcw className="h-4 w-4 text-gold-dark" strokeWidth={1.8} />
            <span className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
              7-day returns
            </span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-5 flex gap-2.5">
        <button
          type="button"
          onClick={onClose}
          className="inline-flex h-12 flex-1 items-center justify-center rounded-full border-2 border-ink/15 px-5 text-sm font-bold uppercase tracking-button text-ink transition-all duration-200 hover:bg-ink/5 active:scale-[0.97]"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={onConfirm}
          disabled={insufficient || confirming}
          className="group/btn inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-ink px-5 text-sm font-bold uppercase tracking-button text-cream-2 shadow-md transition-all duration-200 hover:shadow-gold hover:-translate-y-px active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
        >
          <Gavel className="h-3.5 w-3.5" strokeWidth={2} />
          {confirming ? "Placing bid..." : "Confirm bid"}
        </button>
      </div>
    </Modal>
  );
}
