"use client";

import { useState, useRef, useEffect } from "react";
import { Globe, Check } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export function LanguageSwitcher() {
  const { locale, setLocale } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Switch language"
        className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold text-cream-2/55 transition-all duration-200 hover:text-cream-2 hover:bg-line-light/30"
      >
        <Globe className="h-4 w-4" strokeWidth={1.8} />
        <span className="uppercase">{locale}</span>
      </button>
      {open && (
        <div className="absolute right-0 top-full mt-2 w-36 rounded-md border border-line-light/30 bg-ink-soft p-1.5 shadow-xl">
          {[
            { code: "en" as const, label: "English" },
            { code: "hi" as const, label: "हिंदी" },
          ].map((opt) => (
            <button
              key={opt.code}
              onClick={() => {
                setLocale(opt.code);
                setOpen(false);
              }}
              className={`flex w-full items-center justify-between rounded px-3 py-2 text-sm transition-colors ${
                locale === opt.code
                  ? "bg-line-light/30 text-cream-2"
                  : "text-cream-2/60 hover:bg-line-light/20 hover:text-cream-2"
              }`}
            >
              {opt.label}
              {locale === opt.code && <Check className="h-3.5 w-3.5 text-gold" strokeWidth={2} />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
