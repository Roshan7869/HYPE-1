"use client";

import { motion } from "framer-motion";
import { reduceMotion, ease, dur } from "@/lib/motion";

export function BrandManifesto() {
  return (
    <section className="border-y border-line/40 bg-cream-2 py-16">
      <div className="mx-auto max-w-[var(--maxw)] px-12">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={reduceMotion({ duration: dur.slow, ease: ease.out })}
          className="mx-auto max-w-[640px] text-center font-disp text-2xl font-normal leading-[1.35] tracking-tight text-ink md:text-hero-sm"
        >
          Every sneaker has a story.
          <br />
          Every bid opens a door.
          <br />
          <span className="text-gold-dark">Every win is yours.</span>
        </motion.p>
      </div>
    </section>
  );
}
