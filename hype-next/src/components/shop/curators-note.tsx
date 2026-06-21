"use client";

import { motion } from "framer-motion";
import { fadeUpSmall } from "@/lib/motion";

/**
 * Curator's note — an editorial preface on the shop landing.
 *
 * Luxury marketplaces (SSENSE, Farfetch) use a short serif/italic moment
 * to signal curation before the grid. Ours stays additive: a single
 * full-width band with a human voice and a small signature line.
 */
export function CuratorsNote() {
  return (
    <section className="border-y border-line/40 bg-cream-2 py-10 md:py-12">
      <div className="wrap">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          variants={fadeUpSmall}
        >
          <span className="inline-flex items-center gap-2 text-2xs font-semibold uppercase tracking-eyebrow text-gold-dark">
            <span className="h-px w-6 bg-gold" />
            Curator&apos;s note
          </span>
          <blockquote className="mt-4 max-w-[44ch] font-serif text-[clamp(28px,4vw,48px)] italic leading-[1.05] tracking-tight text-ink text-balance">
            Everything here passed through a human hand.
          </blockquote>
          <p className="mt-4 max-w-prose text-base leading-relaxed text-ink-muted">
            No algorithms. No dropshippers. Just specialists who know what a
            deadstock Jordan 1 should feel like — and why it matters.
          </p>
          <p className="mt-6 text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
            — The HYPE floor team
          </p>
        </motion.div>
      </div>
    </section>
  );
}
