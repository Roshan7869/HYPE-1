"use client";

import { Search, ChevronDown, Grid3x3, List, X, Settings2 } from "lucide-react";
import { useState, useMemo } from "react";
import { ProductCardV2 } from "@/components/shared/product-card-v2";
import { SkeletonList } from "@/components/motion/skeleton-list";
import { QuickView } from "./quick-view";
import { cn } from "@/lib/utils";
import { FiltersSidebar } from "./filters-sidebar";
import { AnimatePresence, motion } from "framer-motion";
import type { Auction } from "@/types/auction";

const SORT_OPTIONS = ["Newest", "Price: Low to High", "Price: High to Low", "Ending Soon"] as const;
const PER_PAGE = 8;

export function ShopView({ auctions }: { auctions: Auction[] }) {
  const [view, setView] = useState<"grid" | "list">("grid");
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedCondition, setSelectedCondition] = useState<string | null>(null);
  const [selectedPrice, setSelectedPrice] = useState<string | null>(null);
  const [sort, setSort] = useState<(typeof SORT_OPTIONS)[number]>("Newest");
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [quickView, setQuickView] = useState<Auction | null>(null);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    let result = [...auctions];
    if (selectedBrand) result = result.filter((a) => a.brand === selectedBrand);
    if (selectedSize) result = result.filter((a) => a.size.includes(selectedSize));
    if (selectedCategory) result = result.filter((a) => a.category === selectedCategory);
    if (selectedCondition) result = result.filter((a) => a.condition === selectedCondition);
    if (selectedPrice) {
      result = result.filter((a) => {
        if (selectedPrice === "< ₹10K") return a.currentBid < 10000;
        if (selectedPrice === "₹10K - ₹25K") return a.currentBid >= 10000 && a.currentBid <= 25000;
        if (selectedPrice === "₹25K - ₹50K") return a.currentBid >= 25000 && a.currentBid <= 50000;
        if (selectedPrice === "> ₹50K") return a.currentBid > 50000;
        return true;
      });
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (a) => a.name.toLowerCase().includes(q) || a.brand.toLowerCase().includes(q),
      );
    }
    result.sort((a, b) => {
      if (sort === "Price: Low to High") return a.currentBid - b.currentBid;
      if (sort === "Price: High to Low") return b.currentBid - a.currentBid;
      if (sort === "Ending Soon") return a.endsIn - b.endsIn;
      return 0;
    });
    return result;
  }, [
    auctions,
    selectedBrand,
    selectedSize,
    selectedCategory,
    selectedCondition,
    selectedPrice,
    sort,
    searchQuery,
  ]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const activeFilters = [
    selectedBrand && { label: selectedBrand, onClear: () => setSelectedBrand(null) },
    selectedSize && { label: `Size ${selectedSize}`, onClear: () => setSelectedSize(null) },
    selectedCategory && { label: selectedCategory, onClear: () => setSelectedCategory(null) },
    selectedCondition && { label: selectedCondition, onClear: () => setSelectedCondition(null) },
    selectedPrice && { label: selectedPrice, onClear: () => setSelectedPrice(null) },
  ].filter(Boolean) as { label: string; onClear: () => void }[];

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-[240px_1fr]">
      {/* Additive: loading-state indicator for the data fetch layer */}
      <div className="lg:col-span-2 -mb-2">
        <SkeletonList count={filtered.length} delay={500} />
      </div>

      {/* Mobile filters modal */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-ink/40 lg:hidden"
            onClick={() => setMobileFiltersOpen(false)}
          />
        )}
      </AnimatePresence>

      <div className="hidden lg:block">
        <FiltersSidebar
          selectedBrand={selectedBrand}
          setSelectedBrand={setSelectedBrand}
          selectedSize={selectedSize}
          setSelectedSize={setSelectedSize}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          selectedCondition={selectedCondition}
          setSelectedCondition={setSelectedCondition}
          selectedPrice={selectedPrice}
          setSelectedPrice={setSelectedPrice}
        />
      </div>

      <AnimatePresence>
        {mobileFiltersOpen && (
          <motion.div
            initial={{ x: -300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            className="fixed inset-y-0 left-0 z-50 w-[280px] overflow-y-auto bg-cream-2 lg:hidden"
          >
            <div className="sticky top-0 flex items-center justify-between border-b border-line/60 bg-cream-2 p-4 z-50">
              <h3 className="font-disp text-lg font-bold text-ink">Filters</h3>
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-line/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-4">
              <FiltersSidebar
                selectedBrand={selectedBrand}
                setSelectedBrand={setSelectedBrand}
                selectedSize={selectedSize}
                setSelectedSize={setSelectedSize}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                selectedCondition={selectedCondition}
                setSelectedCondition={setSelectedCondition}
                selectedPrice={selectedPrice}
                setSelectedPrice={setSelectedPrice}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="min-w-0">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-dim" />
            <input
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search lots..."
              className="h-10 w-full rounded-md border border-line/70 bg-cream-2 pl-9 pr-4 text-sm text-ink outline-none transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] placeholder:text-ink-dim focus:border-gold/40 focus:ring-2 focus:ring-gold/20"
            />
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden flex h-10 items-center gap-1.5 rounded-md border border-line/70 bg-cream-2 px-3 text-xs font-semibold uppercase tracking-button text-ink transition-all duration-200 hover:border-ink/30"
            >
              <Settings2 className="h-3.5 w-3.5" />
              <span>Filters</span>
            </button>
            <div className="relative">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as (typeof SORT_OPTIONS)[number])}
                className="h-10 appearance-none rounded-md border border-line/70 bg-cream-2 px-4 pr-8 text-xs font-semibold uppercase tracking-button text-ink outline-none transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] focus:border-gold/40 focus:ring-2 focus:ring-gold/20"
              >
                {SORT_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3 w-3 -translate-y-1/2 text-ink-muted" />
            </div>
            <button
              onClick={() => setView("grid")}
              aria-label="Grid view"
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-md border transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]",
                view === "grid"
                  ? "border-ink bg-ink/[0.04] text-ink"
                  : "border-line/70 bg-cream-2 text-ink-muted hover:border-ink/30 hover:text-ink",
              )}
            >
              <Grid3x3 className="h-3.5 w-3.5" strokeWidth={1.6} />
            </button>
            <button
              onClick={() => setView("list")}
              aria-label="List view"
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-md border transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]",
                view === "list"
                  ? "border-ink bg-ink/[0.04] text-ink"
                  : "border-line/70 bg-cream-2 text-ink-muted hover:border-ink/30 hover:text-ink",
              )}
            >
              <List className="h-3.5 w-3.5" strokeWidth={1.6} />
            </button>
          </div>
        </div>

        {activeFilters.length > 0 && (
          <div className="mb-5 flex flex-wrap items-center gap-2">
            {activeFilters.map((f) => (
              <span
                key={f.label}
                className="inline-flex items-center gap-1.5 rounded-full border border-line/70 bg-cream-2 px-3 py-1.5 text-sm font-medium text-ink"
              >
                {f.label}
                <button
                  onClick={f.onClear}
                  className="text-ink-dim hover:text-ink"
                  aria-label={`Remove ${f.label} filter`}
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
            <span className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
              {filtered.length} results
            </span>
          </div>
        )}

        <div
          className={cn(
            "grid gap-3",
            view === "grid"
              ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4"
              : "grid-cols-1",
          )}
        >
          {paginated.map((a, i) => (
            <ProductCardV2
              key={a.id}
              auction={a}
              variant="shop-dark"
              mode="buy-now"
              list={view === "list"}
              index={i}
              onQuickView={setQuickView}
            />
          ))}
        </div>

        {paginated.length === 0 && (
          <div className="py-20 text-center">
            <p className="font-disp text-xl leading-tight tracking-tight text-ink">
              No products found
            </p>
            <p className="mt-2 text-base text-ink-muted">
              Try adjusting your filters or search query.
            </p>
          </div>
        )}

        {totalPages > 1 && (
          <div className="mt-10 flex items-center justify-center gap-2">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="flex h-11 w-11 items-center justify-center rounded-md border border-line/70 bg-cream-2 text-sm font-semibold uppercase tracking-button text-ink-muted transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-ink/40 hover:text-ink disabled:opacity-40"
            >
              ←
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={cn(
                  "flex h-11 min-w-[44px] items-center justify-center rounded-md border px-3 text-sm font-semibold uppercase tracking-button transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]",
                  page === p
                    ? "border-ink bg-ink text-cream-2"
                    : "border-line/70 bg-cream-2 text-ink hover:border-ink/40",
                )}
              >
                {p}
              </button>
            ))}
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="flex h-11 w-11 items-center justify-center rounded-md border border-line/70 bg-cream-2 text-sm font-semibold uppercase tracking-button text-ink-muted transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-ink/40 hover:text-ink disabled:opacity-40"
            >
              →
            </button>
          </div>
        )}
      </div>

      {/* Additive: Quick view modal (Task 2.2.3) */}
      <QuickView auction={quickView} onClose={() => setQuickView(null)} />
    </div>
  );
}

