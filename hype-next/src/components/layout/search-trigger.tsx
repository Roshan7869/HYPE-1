"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import { Search, X, ArrowRight, Clock, TrendingUp, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { dur, ease } from "@/lib/motion";
import { useRouter } from "next/navigation";
import { AUCTIONS } from "@/lib/mock-data";
import { formatINR } from "@/lib/utils";

const RECENT_KEY = "hype:recent-searches";
const MAX_RECENT = 5;

const TRENDING = [
  "Air Jordan 1 Chicago",
  "Yeezy 350 V2",
  "Dunk Low Panda",
  "Supreme Box Logo",
  "Travis Scott",
];

export function SearchTrigger() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [recent, setRecent] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 80);
      try {
        const raw = localStorage.getItem(RECENT_KEY);
        if (raw) setRecent(JSON.parse(raw) as string[]);
      } catch {
        // localStorage unavailable
      }
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function handleClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  // Live product-match autocomplete
  const matches = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return AUCTIONS
      .filter(
        (a) =>
          a.name.toLowerCase().includes(q) ||
          a.brand.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q),
      )
      .slice(0, 5);
  }, [query]);

  function pushRecent(term: string) {
    if (typeof window === "undefined") return;
    try {
      const next = [term, ...recent.filter((r) => r !== term)].slice(0, MAX_RECENT);
      setRecent(next);
      localStorage.setItem(RECENT_KEY, JSON.stringify(next));
    } catch {
      // localStorage unavailable
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    pushRecent(q);
    router.push(`/shop?q=${encodeURIComponent(q)}`);
    setOpen(false);
    setQuery("");
  }

  function jumpToTerm(term: string) {
    pushRecent(term);
    router.push(`/shop?q=${encodeURIComponent(term)}`);
    setOpen(false);
    setQuery("");
  }

  function jumpToProduct(slug: string) {
    router.push(`/live-auctions/${slug}`);
    setOpen(false);
    setQuery("");
  }

  return (
    <div ref={containerRef} className="relative">
      <AnimatePresence mode="wait" initial={false}>
        {open ? (
          <motion.form
            key="expanded"
            initial={{ width: 40, opacity: 0.6 }}
            animate={{ width: 360, opacity: 1 }}
            exit={{ width: 40, opacity: 0 }}
            transition={{ duration: dur.base, ease: ease.out }}
            onSubmit={handleSubmit}
            className="flex h-9 items-center gap-2 rounded-full border border-line-light/30 bg-line-light/20 pl-3 pr-1 backdrop-blur-sm"
          >
            <Search className="h-3.5 w-3.5 text-cream-2/40" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search auctions, items..."
              className="flex-1 bg-transparent text-sm text-cream-2 placeholder:text-cream-2/30 outline-none"
            />
            <button
              type="submit"
              aria-label="Search"
              className="flex h-7 w-7 items-center justify-center rounded-full text-cream-2/40 transition-colors hover:bg-line-light/40 hover:text-cream-2"
            >
              <ArrowRight className="h-3 w-3" />
            </button>
            <button
              type="button"
              aria-label="Close search"
              onClick={() => setOpen(false)}
              className="mr-1 flex h-6 w-6 items-center justify-center rounded-full text-cream-2/40 transition-colors hover:bg-line-light/40 hover:text-cream-2"
            >
              <X className="h-3 w-3" />
            </button>
          </motion.form>
        ) : (
          <motion.button
            key="collapsed"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: dur.fast, ease: ease.out }}
            onClick={() => setOpen(true)}
            aria-label="Open search"
            className="group flex h-9 w-9 items-center justify-center rounded-full border border-line-light/40 bg-line-light/20 text-cream-2/65 backdrop-blur-sm transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-line-light-strong hover:bg-line-light/30 hover:text-cream-2 active:scale-[0.95]"
          >
            <Search
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:scale-110"
              strokeWidth={1.6}
            />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Autocomplete panel — rendered as sibling of the form for proper z-stacking */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: dur.fast, ease: ease.out }}
            className="absolute right-0 top-12 z-50 w-[420px] overflow-hidden rounded-2xl border border-line bg-cream-2 shadow-2xl"
          >
            {/* Product matches — only shown when user types */}
            {matches.length > 0 ? (
              <div className="border-b border-line/60 p-2">
                <p className="flex items-center gap-1.5 px-3 py-2 text-2xs font-bold uppercase tracking-eyebrow text-muted">
                  <Sparkles className="h-3 w-3 text-gold-dark" />
                  Products
                </p>
                <ul className="space-y-0.5">
                  {matches.map((m) => (
                    <li key={m.id}>
                      <button
                        type="button"
                        onClick={() => jumpToProduct(m.id)}
                        className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left transition-colors hover:bg-cream-3"
                      >
                        <div
                          className="flex h-9 w-9 flex-none items-center justify-center rounded-md bg-gradient-to-br text-base"
                          style={{
                            backgroundImage: `linear-gradient(135deg, ${m.palette?.[0] ?? "#1a1a1a"} 0%, ${m.palette?.[1] ?? "#3a3a3a"} 100%)`,
                          }}
                        >
                          {m.image}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="line-clamp-1 text-sm font-semibold text-ink">{m.name}</p>
                          <p className="text-xs text-muted">
                            {m.brand} · {m.condition}
                          </p>
                        </div>
                        <span className="font-disp text-sm font-extrabold text-ink">
                          {formatINR(m.currentBid)}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {/* Recent searches — only shown when empty query */}
            {!query.trim() && recent.length > 0 && (
              <div className="border-b border-line/60 p-2">
                <p className="flex items-center gap-1.5 px-3 py-2 text-2xs font-bold uppercase tracking-eyebrow text-muted">
                  <Clock className="h-3 w-3" />
                  Recent
                </p>
                <ul className="space-y-0.5">
                  {recent.map((r) => (
                    <li key={r}>
                      <button
                        type="button"
                        onClick={() => jumpToTerm(r)}
                        className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-ink transition-colors hover:bg-cream-3"
                      >
                        <Clock className="h-3.5 w-3.5 text-ink-dim" />
                        {r}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Trending — always shown when no query */}
            {!query.trim() && (
              <div className="p-2">
                <p className="flex items-center gap-1.5 px-3 py-2 text-2xs font-bold uppercase tracking-eyebrow text-muted">
                  <TrendingUp className="h-3 w-3 text-gold-dark" />
                  Trending on HYPE
                </p>
                <ul className="space-y-0.5">
                  {TRENDING.map((t) => (
                    <li key={t}>
                      <button
                        type="button"
                        onClick={() => jumpToTerm(t)}
                        className="flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm text-ink transition-colors hover:bg-cream-3"
                      >
                        <span className="flex items-center gap-2">
                          <TrendingUp className="h-3.5 w-3.5 text-gold-dark" />
                          {t}
                        </span>
                        <ArrowRight className="h-3 w-3 text-ink-dim" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Empty-state hint — only when query has no matches and there's a query */}
            {query.trim() && matches.length === 0 && (
              <div className="p-6 text-center text-sm text-muted">
                No products match <span className="font-bold text-ink">&ldquo;{query}&rdquo;</span>.
                <br />
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-gold-dark hover:underline"
                >
                  Search anyway <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
