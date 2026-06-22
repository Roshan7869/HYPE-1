"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { Clock, Gavel, X } from "lucide-react";
import { AccountShell } from "@/components/account/account-shell";
import { EmptyState, SectionReveal } from "@/components/motion";
import { SkeletonList } from "@/components/motion/skeleton-list";
import { ProductImage } from "@/components/shared/product-image";
import { fadeUp, stagger, reduceMotion } from "@/lib/motion";
import { cn, formatINR } from "@/lib/utils";

type BidState = "leading" | "outbid" | "won" | "lost";

type Bid = {
  id: string;
  name: string;
  variant: string;
  yourBid: number;
  currentBid: number;
  endsIn: number; // minutes
  state: BidState;
  thumbGradient: string;
  time: string;
};

const ACTIVE: Bid[] = [
  { id: "b1", name: "Air Jordan 1 Retro High OG 'Chicago'", variant: "UK 9 · DS/Brand New", yourBid: 24500, currentBid: 24999, endsIn: 134, state: "outbid", thumbGradient: "linear-gradient(135deg, #E5DCC9 0%, #FAF7F1 100%)", time: "2h 14m" },
  { id: "b2", name: "Yeezy 350 V2 Black", variant: "UK 8 · DS/Brand New", yourBid: 18000, currentBid: 18000, endsIn: 45, state: "leading", thumbGradient: "linear-gradient(135deg, #9A9286 0%, #0A0908 100%)", time: "45m" },
  { id: "b3", name: "Adidas Samba OG Cloud White", variant: "UK 10 · DS", yourBid: 13500, currentBid: 14200, endsIn: 320, state: "outbid", thumbGradient: "linear-gradient(135deg, #FAF7F1 0%, rgba(192,154,78,0.15) 100%)", time: "5h 20m" },
];

const WON: Bid[] = [
  { id: "w1", name: "Nike Dunk Low Panda", variant: "UK 10 · DS/Brand New", yourBid: 9999, currentBid: 9999, endsIn: 0, state: "won", thumbGradient: "linear-gradient(135deg, #FAF7F1 0%, #E5DCC9 100%)", time: "Won 2h ago" },
  { id: "w2", name: "Off-White x AJ1 Chicago", variant: "UK 9 · DS/Brand New", yourBid: 83500, currentBid: 83500, endsIn: 0, state: "won", thumbGradient: "linear-gradient(135deg, rgba(192,154,78,0.15) 0%, #FAF7F1 100%)", time: "Won yesterday" },
];

const LOST: Bid[] = [
  { id: "l1", name: "Travis Scott AJ1 Mocha", variant: "UK 10 · DS", yourBid: 78000, currentBid: 82500, endsIn: 0, state: "lost", thumbGradient: "linear-gradient(135deg, #9A9286 0%, #0A0908 100%)", time: "Lost 3d ago" },
];

const TABS = [
  { id: "active", label: "Active", n: ACTIVE.length },
  { id: "won", label: "Won", n: WON.length },
  { id: "lost", label: "Lost", n: LOST.length },
  { id: "all", label: "All", n: ACTIVE.length + WON.length + LOST.length },
] as const;

const STATE_STYLES: Record<BidState, string> = {
  leading: "bg-success-subtle text-success",
  outbid: "bg-live/10 text-live",
  won: "bg-success-subtle text-success",
  lost: "bg-cream-3 text-muted",
};

const STATE_DOT: Record<BidState, string> = {
  leading: "bg-success",
  outbid: "bg-live",
  won: "bg-success",
  lost: "bg-ink-dim",
};

const STATE_LABEL: Record<BidState, string> = {
  leading: "Leading",
  outbid: "Outbid",
  won: "Won",
  lost: "Lost",
};

export default function BidsPage() {
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("active");
  const all = [...ACTIVE, ...WON, ...LOST];
  const visible =
    tab === "all"
      ? all
      : tab === "active"
        ? all.filter((b) => b.state === "leading" || b.state === "outbid")
        : all.filter((b) => b.state === tab);

  return (
    <AccountShell
      title="My Bids"
      breadcrumb={[
        { label: "Home", href: "/" },
        { label: "Account", href: "/account/profile" },
        { label: "My Bids" },
      ]}
    >
      <LayoutGroup id="bids-tabs">
        <div className="relative mb-6 flex flex-wrap items-center gap-1 border-b border-line">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={cn(
                "relative flex items-center gap-2 px-5 py-3 text-base font-semibold transition-colors",
                tab === t.id
                  ? "text-ink"
                  : "text-muted hover:text-ink",
              )}
            >
              {tab === t.id && (
                <motion.span
                  layoutId="bids-tab-underline"
                  className="absolute inset-x-0 bottom-[-1px] h-[2px] bg-ink"
                  transition={reduceMotion({ duration: 0.3, ease: [0.16, 1, 0.3, 1] })}
                />
              )}
              {t.label}
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-sm font-bold",
                  tab === t.id ? "bg-ink text-white" : "bg-cream-3 text-muted",
                )}
              >
                {t.n}
              </span>
            </button>
          ))}
        </div>
      </LayoutGroup>

      <SectionReveal delay={0.05}>
        <div className="mb-4">
          <SkeletonList count={visible.length} delay={500} />
        </div>

        <motion.div
          key={tab}
          className="space-y-4"
          variants={stagger(0.06, 0.05)}
          initial="hidden"
          animate="show"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((b) => (
              <motion.div
                key={b.id}
                variants={fadeUp}
                exit={{ opacity: 0, y: -8 }}
                layout
                transition={reduceMotion({ duration: 0.3, ease: [0.16, 1, 0.3, 1] })}
              >
                <BidCard bid={b} />
              </motion.div>
            ))}
          </AnimatePresence>
          {visible.length === 0 && (
            <EmptyState
              icon={<Gavel className="h-6 w-6" strokeWidth={1.4} />}
              title="No bids in this tab yet"
              description="When you bid on a lot, it shows up here so you can track its progress in real time."
            />
          )}
        </motion.div>
      </SectionReveal>
    </AccountShell>
  );
}

function BidCard({ bid }: { bid: Bid }) {
  return (
    <div className="rounded-hype-lg border border-line bg-white p-5 shadow-sm transition-shadow duration-300 hover:shadow-lg">
      <div className="flex items-start gap-4">
        <ProductImage
          gradient={bid.thumbGradient}
          aspect="1/1"
          rounded={false}
          className="h-20 w-20 flex-none rounded-xl"
        />
        <div className="flex-1">
          <h3 className="font-disp text-md font-extrabold">{bid.name}</h3>
          <p className="mt-0.5 text-sm text-muted">{bid.variant}</p>
          <div className="mt-3 flex flex-wrap items-center gap-6 text-base">
            <div>
              <p className="text-muted">Your bid</p>
              <p className="font-bold">{formatINR(bid.yourBid)}</p>
            </div>
            <div>
              <p className="text-muted">Current</p>
              <p className="font-bold">{formatINR(bid.currentBid)}</p>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-sm font-bold",
                STATE_STYLES[bid.state],
              )}
            >
              {bid.state === "lost" ? <X className="h-3 w-3" /> : <span className={cn("h-1.5 w-1.5 rounded-full", STATE_DOT[bid.state])} />}
              {STATE_LABEL[bid.state]} · {bid.time}
            </span>
            {(bid.state === "leading" || bid.state === "outbid") && (
              <span className="flex items-center gap-1 text-sm font-semibold text-live">
                <Clock className="h-3.5 w-3.5" /> {bid.time} remaining
              </span>
            )}
            {bid.state === "won" && (
              <span className="flex items-center gap-1 text-sm font-semibold text-live">
                <Clock className="h-3.5 w-3.5" /> Payment due in 22:00:00
              </span>
            )}
          </div>
        </div>
        <div className="flex flex-col gap-2">
          {bid.state === "leading" && (
            <Link
              href="/live-auctions"
              className="rounded-lg border-2 border-ink px-5 py-2.5 text-sm font-bold text-ink transition-colors hover:bg-ink hover:text-white"
            >
              View Auction
            </Link>
          )}
          {bid.state === "outbid" && (
            <button className="rounded-lg bg-ink px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-ink/90">
              Increase Bid
            </button>
          )}
          {bid.state === "won" && (
            <button className="rounded-lg bg-ink px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-ink/90">
              Complete Payment
            </button>
          )}
          {bid.state === "lost" && (
            <button className="rounded-lg border-2 border-ink px-5 py-2.5 text-sm font-bold text-ink transition-colors hover:bg-ink hover:text-white">
              Find Similar
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
