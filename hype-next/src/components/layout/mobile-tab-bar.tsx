"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Search, Gavel, Heart, User, LayoutDashboard } from "lucide-react";
import { cn } from "@/lib/utils";
import { useSession } from "@/hooks/use-session";

interface Tab {
  label: string;
  href: string;
  Icon: typeof Home;
}

const BUYER_TABS: Tab[] = [
  { label: "Home", href: "/", Icon: Home },
  { label: "Shop", href: "/shop", Icon: Search },
  { label: "Bid", href: "/live-auctions", Icon: Gavel },
  { label: "Saved", href: "/account/wishlist", Icon: Heart },
  { label: "You", href: "/account/profile", Icon: User },
];

const SELLER_TABS: Tab[] = [
  { label: "Home", href: "/", Icon: Home },
  { label: "Shop", href: "/shop", Icon: Search },
  { label: "Bid", href: "/live-auctions", Icon: Gavel },
  { label: "Dashboard", href: "/dashboard", Icon: LayoutDashboard },
  { label: "You", href: "/dashboard/settings", Icon: User },
];

export function MobileTabBar() {
  const pathname = usePathname() || "/";
  const { user, isAuthenticated } = useSession();

  const isSeller = user?.isSeller ?? false;
  const tabs = isAuthenticated && isSeller ? SELLER_TABS : BUYER_TABS;

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line/60 bg-cream-2/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
    >
      <ul className="flex h-16 items-stretch justify-around">
        {tabs.map(({ label, href, Icon }) => {
          const active =
            href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <li key={href} className="flex flex-1">
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                aria-label={label}
                className={cn(
                  "flex flex-1 flex-col items-center justify-center gap-0.5 transition-colors",
                  active
                    ? "text-ink"
                    : "text-ink-dim hover:text-ink-muted",
                )}
              >
                <span
                  className={cn(
                    "flex h-7 w-12 items-center justify-center rounded-full transition-colors",
                    active && "bg-ink/[0.06]",
                  )}
                >
                  <Icon
                    className="h-4 w-4"
                    strokeWidth={active ? 2.2 : 1.6}
                  />
                </span>
                <span
                  className={cn(
                    "text-2xs font-bold uppercase tracking-eyebrow",
                    active ? "text-ink" : "text-ink-dim",
                  )}
                >
                  {label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
