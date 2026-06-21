"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { fadeUpSmall, stagger } from "@/lib/motion";

/**
 * BrandsRow — "Trusted by the Best" brand wordmark strip.
 * Editorial row of luxury and streetwear brand names,
 * hairline separated, uppercase tracked typography.
 * Each brand links to its dedicated brand page at /brands/[slug].
 */
const BRANDS = [
  { name: "Nike", slug: "nike" },
  { name: "Jordan", slug: "jordan" },
  { name: "Adidas", slug: "adidas" },
  { name: "New Balance", slug: "new-balance" },
  { name: "Supreme", slug: "supreme" },
  { name: "Off-White", slug: "off-white" },
  { name: "Yeezy", slug: "yeezy" },
  { name: "Rolex", slug: "rolex" },
  { name: "Patek Philippe", slug: "patek-philippe" },
  { name: "Hermès", slug: "hermes" },
];

export function BrandsRow() {
  return (
    <section className="border-y border-line/40 bg-cream-3/40 py-10 md:py-14">
      <div className="wrap">
        <div className="mb-6 flex flex-col items-center gap-3 text-center md:mb-8">
          <span className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
            Trusted by the best
          </span>
          <h2 className="font-disp text-[clamp(24px,3.5vw,36px)] font-normal leading-[0.95] tracking-tight text-ink">
            The brands collectors trust.
          </h2>
          <span className="mt-1 inline-block text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
            50+ brands · 200+ lots closing this month
          </span>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
          variants={stagger(0.03, 0.05)}
          className="grid grid-cols-2 items-center gap-x-6 gap-y-4 sm:grid-cols-3 md:grid-cols-5"
        >
          {BRANDS.map((brand) => (
            <motion.div
              key={brand.slug}
              variants={fadeUpSmall}
              className="group/brand flex items-center justify-center py-3"
            >
              <Link
                href={`/brands/${brand.slug}`}
                className="font-disp text-lg font-extrabold uppercase tracking-eyebrow text-ink/45 transition-colors duration-200 hover:text-ink md:text-xl"
              >
                {brand.name}
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
