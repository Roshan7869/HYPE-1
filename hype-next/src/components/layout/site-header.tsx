"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Heart, ShoppingBag, Menu, X, Search, LayoutDashboard } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { SearchTrigger } from "@/components/layout/search-trigger";
import { AccountMenu } from "@/components/layout/account-menu";
import { NotificationBell } from "@/components/layout/notification-bell";
import { CategoryNavBar } from "@/components/layout/category-nav-bar";
import { useCartWishlistCounts } from "@/hooks/use-cart-wishlist-counts";
import { useSession } from "@/hooks/use-session";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const counts = useCartWishlistCounts();
  const { user, isAuthenticated } = useSession();

  const isSeller = user?.isSeller ?? false;

  return (
    <header className="sticky top-0 z-50 border-b border-line-light/40 bg-ink/95 backdrop-blur-md">
      <div className="wrap relative flex h-16 items-center gap-4 md:h-[88px]">
        <Link
          href="/"
          className="group flex items-center gap-2 transition-opacity duration-200 hover:opacity-80"
          aria-label="HYPE home"
        >
          <span className="font-disp text-2xl font-extrabold leading-none tracking-tight text-cream-2 md:text-hero-md">
            HYPE
          </span>
          <SealMark />
        </Link>

        <nav className="ml-auto hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            if (link.label === "Sell" && isAuthenticated && isSeller) return null;
            const active = pathname === link.href;
            return (
              <Link
                key={link.label}
                href={link.href}
                className={cn(
                  "group relative rounded-full px-4 py-2 text-sm font-semibold tracking-[0.1em] transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]",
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
          {isAuthenticated && isSeller && (
            <Link
              href="/dashboard"
              className={cn(
                "group relative rounded-full px-4 py-2 text-sm font-semibold tracking-[0.1em] transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]",
                pathname.startsWith("/dashboard")
                  ? "text-cream-2"
                  : "text-cream-2/55 hover:text-cream-2 hover:bg-line-light/30",
              )}
            >
              Dashboard
              <span
                className={cn(
                  "absolute bottom-1 left-1/2 h-px -translate-x-1/2 rounded-full bg-gold transition-all duration-300 ease-out",
                  pathname.startsWith("/dashboard")
                    ? "w-3 opacity-100"
                    : "w-0 opacity-0 group-hover:w-2 group-hover:opacity-60",
                )}
              />
            </Link>
          )}
        </nav>

        <div className="ml-auto hidden items-center gap-2 md:flex">
          {/* Desktop search shortcut. Click routes to /shop where the page-
              level search bar takes over. Visual parity with the mobile
              `SearchTrigger` collapsed button. */}
          <Link
            href="/shop"
            aria-label="Open search"
            className="group flex h-9 w-9 items-center justify-center rounded-full border border-line-light/40 bg-line-light/20 text-cream-2/65 backdrop-blur-sm transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-line-light-strong hover:bg-line-light/30 hover:text-cream-2 active:scale-[0.95] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-line-light-strong/40"
          >
            <Search
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:scale-110"
              strokeWidth={1.6}
              aria-hidden
            />
          </Link>
          <HeaderIconButton
            href="/cart"
            label="Cart"
            count={counts.cart}
          >
            <ShoppingBag className="h-4 w-4" strokeWidth={1.75} aria-hidden />
          </HeaderIconButton>
          <HeaderIconButton
            href="/wishlist"
            label="Wishlist"
            count={counts.wishlist}
          >
            <Heart className="h-4 w-4" strokeWidth={1.75} aria-hidden />
          </HeaderIconButton>
          {isAuthenticated ? (
            <>
              <NotificationBell />
              <AccountMenu isAuthenticated={true} />
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-full px-4 py-2 text-sm font-semibold uppercase tracking-[0.1em] text-cream-2/70 transition-all duration-200 hover:text-cream-2"
              >
                Login
              </Link>
              <Link
                href="/signup"
                className="rounded-full bg-cream-2 px-5 py-2 text-sm font-semibold uppercase tracking-[0.1em] text-ink transition-all duration-200 hover:bg-cream-2/90 active:scale-[0.97]"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>

        <div className="ml-auto flex items-center gap-2 md:hidden">
          <SearchTrigger />
          <AccountMenu isAuthenticated={isAuthenticated} />
          <button
            aria-label="Main menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((o) => !o)}
            className="flex h-9 w-9 items-center justify-center rounded-full transition-all duration-200 hover:bg-line-light-soft active:scale-[0.95]"
          >
            {mobileOpen ? <X className="h-4 w-4 text-cream-2" /> : <Menu className="h-4 w-4 text-cream-2" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-line-light/40 md:hidden">
          <div className="wrap flex flex-col gap-1 pb-6 pt-4">
            {NAV_LINKS.map((link) => {
              if (link.label === "Sell" && isAuthenticated && isSeller) return null;
              const active = pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-md px-3 py-2.5 text-sm font-semibold uppercase tracking-[0.1em] transition-colors duration-200",
                    active
                      ? "bg-line-light-soft text-cream-2"
                      : "text-cream-2/55 hover:bg-line-light/40 hover:text-cream-2",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
            {isAuthenticated && isSeller && (
              <Link
                href="/dashboard"
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex items-center gap-2 rounded-md px-3 py-2.5 text-sm font-semibold uppercase tracking-[0.1em] transition-colors duration-200",
                  pathname.startsWith("/dashboard")
                    ? "bg-line-light-soft text-cream-2"
                    : "text-cream-2/55 hover:bg-line-light/40 hover:text-cream-2",
                )}
              >
                <LayoutDashboard className="h-4 w-4" />
                Dashboard
              </Link>
            )}
            <div className="my-2 h-px bg-line-light/20" />
            {isAuthenticated ? (
              <Link
                href="/account/profile"
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm font-semibold uppercase tracking-[0.1em] text-cream-2/55 transition-colors duration-200 hover:bg-line-light/40 hover:text-cream-2"
              >
                My Account
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-md px-3 py-2.5 text-sm font-semibold uppercase tracking-[0.1em] text-cream-2/55 transition-colors duration-200 hover:bg-line-light/40 hover:text-cream-2"
                >
                  Login
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-md px-3 py-2.5 text-sm font-semibold uppercase tracking-[0.1em] text-cream-2/55 transition-colors duration-200 hover:bg-line-light/40 hover:text-cream-2"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      )}

      <CategoryNavBar />
    </header>
  );
}

function HeaderIconButton({
  href,
  label,
  count,
  children,
}: {
  href: string;
  label: string;
  count: number;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-label={`${label}${count > 0 ? ` (${count} items)` : ""}`}
      className="group relative flex h-9 w-9 items-center justify-center rounded-full text-cream-2/70 transition-all duration-200 hover:bg-line-light/30 hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/40"
    >
      <span className="transition-colors duration-200 group-hover:text-gold">
        {children}
      </span>
      {count > 0 && (
        <span
          className="absolute -right-0.5 -top-0.5 inline-flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-gold px-1 text-2xs font-bold leading-none text-ink"
          aria-hidden
        >
          {count > 99 ? "99+" : count}
        </span>
      )}
    </Link>
  );
}

function SealMark() {
  return (
    <span className="relative inline-flex h-4 w-4 items-center justify-center rounded-full border border-gold/40 transition-all duration-300 group-hover:border-gold/80 group-hover:rotate-45">
      <span className="h-1 w-1 rounded-full bg-gold" />
    </span>
  );
}
