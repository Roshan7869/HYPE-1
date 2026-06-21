"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { SearchTrigger } from "@/components/layout/search-trigger";
import { AccountMenu } from "@/components/layout/account-menu";

export function NavMarketplace() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line-light/40 bg-ink/95 backdrop-blur-md">
      <div className="wrap relative flex h-[64px] items-center gap-4">
        <Link
          href="/"
          className="group flex items-center gap-2 transition-opacity duration-200 hover:opacity-80"
          aria-label="HYPE home"
        >
          <span className="font-disp text-2xl leading-none tracking-tight text-cream-2">
            HYPE
          </span>
          <span className="relative inline-flex h-4 w-4 items-center justify-center rounded-full border border-gold/40 transition-all duration-300 group-hover:border-gold/80 group-hover:rotate-45">
            <span className="h-1 w-1 rounded-full bg-gold" />
          </span>
        </Link>

        <div className="ml-auto hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.label}
                href={link.href}
                className={cn(
                  "group relative rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-eyebrow transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]",
                  active
                    ? "text-cream-2"
                    : "text-cream-2/55 hover:text-cream-2 hover:bg-line-light/30",
                )}
                aria-current={active ? "page" : undefined}
              >
                {link.label}
                <span
                  className={cn(
                    "absolute bottom-1 left-1/2 h-px -translate-x-1/2 rounded-full bg-gold transition-all duration-300 ease-out",
                    active
                      ? "w-3 opacity-100"
                      : "w-0 opacity-0 group-hover:w-2 group-hover:opacity-60",
                  )}
                />
              </Link>
            );
          })}
          <span className="mx-2 h-5 w-px bg-line-light/20" aria-hidden />
          <SearchTrigger />
          <AccountMenu />
        </div>

        <div className="ml-auto flex items-center gap-1 md:hidden">
          <SearchTrigger />
          <AccountMenu />
          <button
            aria-label="Main menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="flex h-9 w-9 items-center justify-center rounded-full transition-all duration-200 hover:bg-line-light-soft active:scale-[0.95]"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-line-light/40 md:hidden">
          <div className="wrap flex flex-col gap-1 pb-6 pt-4">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-md px-3 py-2.5 text-xs font-semibold uppercase tracking-eyebrow transition-colors duration-200",
                    active
                      ? "bg-line-light-soft text-cream-2"
                      : "text-cream-2/55 hover:bg-line-light/40 hover:text-cream-2",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
