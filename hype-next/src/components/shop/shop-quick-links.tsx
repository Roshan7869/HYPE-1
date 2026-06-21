"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Gavel,
  Clock,
  Award,
  Upload,
  Info,
  Mail,
  ArrowUpRight,
} from "lucide-react";
import { SHOP_QUICK_LINKS } from "@/lib/constants";
import { stagger, fadeUpSmall } from "@/lib/motion";

const ICONS: Record<string, React.ElementType> = {
  "/live-auctions": Gavel,
  "/live-auctions?status=upcoming": Clock,
  "/live-auctions?status=sold": Award,
  "/sell-with-us": Upload,
  "/about": Info,
  "/contact": Mail,
};

export function ShopQuickLinks() {
  return (
    <section className="border-y border-line/40 bg-cream py-12">
      <div className="wrap">
        <div className="mb-6 flex items-baseline justify-between">
          <span className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
            Browse the floor
          </span>
          <span className="font-disp text-sm italic text-ink-muted">
            Where to next?
          </span>
        </div>
        <motion.div
          className="grid grid-cols-2 gap-px overflow-hidden rounded-md border border-line/40 bg-line/40 sm:grid-cols-3 lg:grid-cols-6"
          variants={stagger(0.05, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
        >
          {SHOP_QUICK_LINKS.map((link) => {
            const Icon = ICONS[link.href] ?? Gavel;
            return (
              <motion.div key={link.href} variants={fadeUpSmall}>
                <Link
                  href={link.href}
                  className="group relative flex h-full flex-col gap-3 bg-cream-2 p-5 transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-cream hover:-translate-y-[1px]"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-ink/10 transition-all duration-200 group-hover:border-gold group-hover:bg-cream-2">
                      <Icon
                        className="h-4 w-4 text-ink-muted transition-colors group-hover:text-gold-dark"
                        strokeWidth={1.5}
                      />
                    </span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-ink-dim transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                      strokeWidth={1.8}
                    />
                  </div>
                  <div>
                    <div className="font-disp text-base leading-tight tracking-tight text-ink">
                      {link.label}
                    </div>
                    <div className="mt-1 text-xs text-ink-muted">
                      {link.description}
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
