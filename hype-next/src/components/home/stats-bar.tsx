"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Activity, Users, Coins, ArrowRight } from "lucide-react";
import { fadeUpSmall, stagger } from "@/lib/motion";

/**
 * StatsBar — dark band with 4 live market signals + Market Pulse CTA.
 * Per the reference design: ink bg, white text, 4 stats in a row,
 * "Market Pulse" link aligned right with arrow.
 */
export function StatsBar() {
  return (
    <section className="bg-ink text-cream-2">
      <div className="wrap py-6 md:py-7">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          variants={stagger(0.06, 0.08)}
          className="flex flex-col items-stretch gap-4 md:flex-row md:items-center md:gap-0"
        >
          <Stat
            icon={Activity}
            value="12"
            label="Live drops"
            delay={0}
          />
          <Sep />
          <Stat
            icon={Users}
            value="1.2K"
            label="Eyes on the floor"
            delay={0.05}
          />
          <Sep />
          <Stat
            icon={Coins}
            value="₹2.4 CR+"
            label="Hammer volume"
            delay={0.1}
          />
          <Sep />
          <Link
            href="/live-auctions"
            className="group/mp flex flex-1 items-center justify-center gap-3 py-2 font-disp text-lg font-extrabold uppercase tracking-eyebrow text-cream-2 transition-colors duration-200 hover:text-gold-light md:justify-end"
          >
            <span>Market Pulse</span>
            <ArrowRight
              className="h-5 w-5 transition-transform duration-200 group-hover/mp:translate-x-1"
              strokeWidth={1.8}
            />
          </Link>
        </motion.div>
        <p className="mt-3 text-right text-2xs italic text-cream-2/35">
          Updated in real-time
        </p>
      </div>
      <div className="wrap pb-3">
        <p className="text-center font-disp text-base italic leading-snug text-cream-2/55 md:text-left">
          247 lots on the floor · 12 live now · 18% over retail · Mumbai · Tokyo · The market decides.
        </p>
      </div>
    </section>
  );
}

function Stat({
  icon: Icon,
  value,
  label,
  delay,
}: {
  icon: React.ComponentType<{ className?: string; strokeWidth?: string | number }>;
  value: string;
  label: string;
  delay: number;
}) {
  return (
    <motion.div
      variants={fadeUpSmall}
      transition={{ delay }}
      className="flex flex-1 items-center justify-center gap-4 md:justify-start"
    >
      <Icon
        className="h-8 w-8 text-cream-2/70"
        strokeWidth={1.6}
      />
      <div className="flex flex-col">
        <span className="font-disp text-hero font-extrabold leading-none tracking-tight text-cream-2 md:text-3xl">
          {value}
        </span>
        <span className="mt-1 text-2xs font-semibold uppercase tracking-eyebrow text-cream-2/60">
          {label}
        </span>
      </div>
    </motion.div>
  );
}

function Sep() {
  return (
    <span
      className="mx-2 hidden h-10 w-px flex-none self-center bg-cream-2/15 md:block"
      aria-hidden
    />
  );
}
