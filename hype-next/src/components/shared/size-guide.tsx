"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Ruler, X, Info } from "lucide-react";
import { cn } from "@/lib/utils";

type Category = "Sneakers" | "Streetwear" | "Accessories";

interface SizeGuideProps {
  /** Which size table to show. Defaults to "Sneakers". */
  category?: Category;
  /** Current selected size, highlighted in the table. */
  selectedSize?: string;
  /** Trigger label (default: "Size guide"). */
  triggerLabel?: string;
}

const TABLES: Record<
  Category,
  { headers: string[]; rows: string[][]; notes: string[] }
> = {
  Sneakers: {
    headers: ["UK", "US (Men)", "US (Women)", "EU", "CM"],
    rows: [
      ["6", "7", "8.5", "40", "25"],
      ["7", "8", "9.5", "41", "26"],
      ["8", "9", "10.5", "42", "27"],
      ["9", "10", "11.5", "43", "28"],
      ["10", "11", "12.5", "44", "29"],
      ["11", "12", "13.5", "45", "30"],
      ["12", "13", "14.5", "46", "31"],
    ],
    notes: [
      "All HYPE sneaker lots are measured in-store against Brannock devices.",
      "If you're between sizes, we recommend sizing down — most lots are 1:1 retail.",
    ],
  },
  Streetwear: {
    headers: ["Size", "Chest (in)", "Length (in)", "Shoulder (in)"],
    rows: [
      ["XS", "36", "27", "17"],
      ["S", "38", "28", "18"],
      ["M", "40", "29", "19"],
      ["L", "42", "30", "20"],
      ["XL", "44", "31", "21"],
      ["XXL", "46", "32", "22"],
    ],
    notes: [
      "Measurements are taken flat, pit-to-pit for chest and collar-to-hem for length.",
      "All HYPE-graded streetwear is shrink-tested before authentication.",
    ],
  },
  Accessories: {
    headers: ["Size", "Waist (in)", "Length (in)", "Belt size"],
    rows: [
      ["S", "28–30", "40", "28–30"],
      ["M", "32–34", "42", "32–34"],
      ["L", "36–38", "44", "36–38"],
      ["XL", "40–42", "46", "40–42"],
    ],
    notes: [
      "Belts are measured in inches from the buckle to the middle hole.",
      "Crossbody / sling measurements are strap length, fully extended.",
    ],
  },
};

const CATS: Category[] = ["Sneakers", "Streetwear", "Accessories"];

/**
 * PDP size guide modal. Triggered inline next to the size selector.
 * Tabbed by category. Highlights the currently selected size.
 */
export function SizeGuide({
  category = "Sneakers",
  selectedSize,
  triggerLabel = "Size guide",
}: SizeGuideProps) {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<Category>(category);
  const table = TABLES[tab];

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-dark hover:underline"
      >
        <Ruler className="h-3.5 w-3.5" />
        {triggerLabel}
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4"
            onClick={() => setOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Size guide"
          >
            <motion.div
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 12, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-line/60 bg-cream-2 p-6 md:p-8"
            >
              {/* Header */}
              <div className="mb-5 flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-dark">Fit & sizing</p>
                  <h2 className="mt-1 font-disp text-hero font-extrabold tracking-tighter text-ink">
                    Size guide
                  </h2>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close size guide"
                  className="flex h-9 w-9 flex-none items-center justify-center rounded-full border border-line bg-white text-ink hover:bg-cream-3"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Tabs */}
              <div className="mb-5 inline-flex rounded-full border border-line bg-white p-1">
                {CATS.map((c) => (
                  <button
                    key={c}
                    onClick={() => setTab(c)}
                    className={cn(
                      "rounded-full px-4 py-1.5 text-sm font-semibold transition-colors",
                      tab === c ? "bg-ink text-white" : "text-muted hover:text-ink",
                    )}
                  >
                    {c}
                  </button>
                ))}
              </div>

              {/* Table */}
              <div className="overflow-x-auto rounded-xl border border-line bg-white">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-line bg-cream-3/50 text-xs font-bold uppercase tracking-eyebrow text-muted">
                      {table.headers.map((h) => (
                        <th key={h} className="px-4 py-3">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {table.rows.map((row, i) => {
                      const isSel = selectedSize && row[0] === selectedSize;
                      return (
                        <tr
                          key={i}
                          className={cn(
                            "border-b border-line/50 last:border-0 transition-colors",
                            isSel && "bg-gold/15",
                          )}
                        >
                          {row.map((cell, j) => (
                            <td
                              key={j}
                              className={cn(
                                "px-4 py-3",
                                j === 0 && "font-bold text-ink",
                                isSel && j === 0 && "text-gold-dark",
                              )}
                            >
                              {cell}
                              {isSel && j === 0 && (
                                <span className="ml-2 text-2xs uppercase tracking-eyebrow text-gold-dark">
                                  Yours
                                </span>
                              )}
                            </td>
                          ))}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Notes */}
              <ul className="mt-5 space-y-2">
                {table.notes.map((n, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-sm leading-relaxed text-muted"
                  >
                    <Info className="mt-0.5 h-3.5 w-3.5 flex-none text-gold-dark" />
                    {n}
                  </li>
                ))}
              </ul>

              <p className="mt-5 text-center text-xs text-ink-dim">
                Still unsure?{" "}
                <a href="/contact" className="font-semibold text-gold-dark hover:underline">
                  Ask a specialist
                </a>
                .
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
