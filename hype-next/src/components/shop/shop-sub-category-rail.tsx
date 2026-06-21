"use client";

/**
 * Shop sub-category pill rail (Feedback #2).
 *
 * Quick horizontal filter row that lives between the editorial tiles and
 * the main grid. Lets the user one-click into a category, brand chip, or
 * quick condition (Verified / Live now / Under ₹25K). Driven by the same
 * `selectedCategory` / `selectedBrand` etc. state the FiltersSidebar uses —
 * clicking a pill there also clears the sidebar's selection.
 *
 * Pattern: GOAT / StockX / SSENSE all show a horizontal quick-chip row
 * above the grid AND a left sidebar. Belt + suspenders.
 */

import Link from "next/link";
import { cn } from "@/lib/utils";
import { getCategoryCounts } from "@/lib/mock-data";

const QUICK_FILTERS = [
  { id: "live-now", label: "Live now", href: "/shop?status=live" },
  { id: "under-25k", label: "Under ₹25K", href: "/shop?price=under-25k" },
  { id: "verified", label: "Verified only", href: "/shop?verified=1" },
  { id: "ending-soon", label: "Ending soon", href: "/shop?sort=ending-soon" },
] as const;

export function ShopSubCategoryRail() {
  const categories = getCategoryCounts();

  return (
    <div className="border-y border-line/40 bg-cream-2/70 backdrop-blur-sm">
      <div className="wrap flex flex-col gap-3 py-3.5 md:flex-row md:items-center md:justify-between md:gap-6">
        <div className="flex flex-1 items-center gap-1.5 overflow-x-auto scrollbar-hide">
          <Pill href="/shop" label="All" count={Object.values(categories).reduce((a, b) => a + b, 0)} active />
          {Object.entries(categories).map(([cat, count]) => (
            <Pill
              key={cat}
              href={`/shop?category=${encodeURIComponent(cat)}`}
              label={cat}
              count={count}
            />
          ))}
        </div>
        <div className="flex flex-none items-center gap-1.5 overflow-x-auto scrollbar-hide md:border-l md:border-line/40 md:pl-6">
          {QUICK_FILTERS.map((f) => (
            <Pill key={f.id} href={f.href} label={f.label} variant="quick" />
          ))}
        </div>
      </div>
    </div>
  );
}

function Pill({
  href,
  label,
  count,
  active = false,
  variant = "category",
}: {
  href: string;
  label: string;
  count?: number;
  active?: boolean;
  variant?: "category" | "quick";
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex flex-none items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] transition-all duration-200",
        active
          ? "border-ink bg-ink text-cream-2"
          : variant === "quick"
            ? "border-line/60 bg-cream-2 text-ink-muted hover:border-gold/40 hover:text-gold-dark"
            : "border-line/60 bg-cream-2 text-ink hover:border-ink/40",
      )}
    >
      {label}
      {typeof count === "number" && (
        <span
          className={cn(
            "rounded-full px-1.5 text-2xs tabular-nums",
            active ? "bg-cream-2/20 text-cream-2/85" : "bg-cream-3 text-ink-dim",
          )}
        >
          {count}
        </span>
      )}
    </Link>
  );
}
