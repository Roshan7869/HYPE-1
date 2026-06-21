"use client";

import { Search, ChevronDown, X, Check } from "lucide-react";
import { cn } from "@/lib/utils";

const CATEGORIES = ["Sneakers", "Streetwear", "Accessories", "Collectibles"] as const;
const BRANDS = ["Nike", "adidas", "Jordan", "Supreme", "Cactus Jack", "Bape", "New Balance"];
const CONDITIONS = ["DS", "VNDS", "Used"] as const;
const PRICES = ["Any", "< ₹10K", "₹10K - ₹25K", "₹25K - ₹50K", "> ₹50K"] as const;
const SIZES = ["6", "7", "8", "9", "10", "11", "12"];

interface FiltersSidebarProps {
  selectedBrand: string | null;
  setSelectedBrand: (b: string | null) => void;
  selectedSize: string | null;
  setSelectedSize: (s: string | null) => void;
  selectedCategory: string | null;
  setSelectedCategory: (c: string | null) => void;
  selectedCondition: string | null;
  setSelectedCondition: (c: string | null) => void;
  selectedPrice: string | null;
  setSelectedPrice: (p: string | null) => void;
}

export function FiltersSidebar({
  selectedBrand,
  setSelectedBrand,
  selectedSize,
  setSelectedSize,
  selectedCategory,
  setSelectedCategory,
  selectedCondition,
  setSelectedCondition,
  selectedPrice,
  setSelectedPrice,
}: FiltersSidebarProps) {
  const hasFilters =
    selectedBrand || selectedSize || selectedCategory || selectedCondition || selectedPrice;

  return (
    <aside className="rounded-md border border-line/60 bg-cream-2 px-6 py-2">
      {hasFilters && (
        <button
          onClick={() => {
            setSelectedBrand(null);
            setSelectedSize(null);
            setSelectedCategory(null);
            setSelectedCondition(null);
            setSelectedPrice(null);
          }}
          className="my-4 flex w-full items-center justify-center gap-2 rounded-md border border-line/70 py-2 text-2xs font-semibold uppercase tracking-eyebrow text-ink-muted transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-ink/30 hover:text-ink"
        >
          <X className="h-3 w-3" />
          Clear all
        </button>
      )}

      <FilterSection title="Category">
        {CATEGORIES.map((c, i) => (
          <FilterRow
            key={c}
            label={c}
            count={[214, 158, 92, 41][i]}
            checked={selectedCategory === c}
            onClick={() => setSelectedCategory(selectedCategory === c ? null : c)}
          />
        ))}
      </FilterSection>

      <FilterSection title="Brand">
        <div className="mb-3 flex items-center gap-2 rounded-md border border-line/70 bg-cream-3 px-3 py-2 text-sm text-ink-muted">
          <Search className="h-3.5 w-3.5" />
          Search brands
        </div>
        {BRANDS.map((b, i) => (
          <FilterRow
            key={b}
            label={b}
            count={[45, 38, 27, 22, 18, 14, 9][i]}
            checked={selectedBrand === b}
            onClick={() => setSelectedBrand(selectedBrand === b ? null : b)}
          />
        ))}
      </FilterSection>

      <FilterSection title="Size">
        <div className="grid grid-cols-4 gap-1.5">
          {SIZES.map((s) => (
            <button
              key={s}
              onClick={() => setSelectedSize(selectedSize === s ? null : s)}
              className={cn(
                "rounded-md border py-2.5 text-sm font-semibold uppercase tracking-button transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]",
                selectedSize === s
                  ? "border-ink bg-ink text-cream-2"
                  : "border-line/70 bg-cream-2 text-ink hover:border-ink/40",
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Condition">
        {CONDITIONS.map((c) => (
          <FilterRow
            key={c}
            label={c}
            count={c === "DS" ? 312 : c === "VNDS" ? 86 : 24}
            checked={selectedCondition === c}
            onClick={() => setSelectedCondition(selectedCondition === c ? null : c)}
          />
        ))}
      </FilterSection>

      <FilterSection title="Price">
        {PRICES.map((p) => (
          <FilterRow
            key={p}
            label={p}
            checked={selectedPrice === p}
            onClick={() => setSelectedPrice(selectedPrice === p ? null : p)}
          />
        ))}
        <div className="mt-3 flex gap-2">
          <input
            placeholder="Min"
            className="w-1/2 rounded-md border border-line/70 bg-cream-2 px-3 py-2.5 text-sm text-ink outline-none placeholder:text-ink-dim focus:border-gold/40"
          />
          <input
            placeholder="Max"
            className="w-1/2 rounded-md border border-line/70 bg-cream-2 px-3 py-2.5 text-sm text-ink outline-none placeholder:text-ink-dim focus:border-gold/40"
          />
        </div>
      </FilterSection>
    </aside>
  );
}

function FilterSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-b border-line/40 py-5 last:border-b-0">
      <div className="mb-4 flex items-center justify-between">
        <h4 className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-muted">
          {title}
        </h4>
        <ChevronDown className="h-3 w-3 text-ink-dim" />
      </div>
      <div className="space-y-0.5">{children}</div>
    </div>
  );
}

function FilterRow({
  label,
  count,
  checked,
  onClick,
}: {
  label: string;
  count?: number;
  checked?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="group flex w-full items-center justify-between rounded-md py-1.5 text-left text-sm transition-colors duration-200 hover:bg-cream-3/50"
    >
      <span className="flex items-center gap-2.5">
        <span
          className={cn(
            "flex h-4 w-4 flex-none items-center justify-center rounded border transition-colors duration-200",
            checked
              ? "border-ink bg-ink text-cream-2"
              : "border-line/70 group-hover:border-ink/40",
          )}
        >
          {checked && <Check className="h-3 w-3" strokeWidth={2.4} />}
        </span>
        <span className="text-ink">{label}</span>
      </span>
      {count !== undefined && (
        <span className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
          {count}
        </span>
      )}
    </button>
  );
}
