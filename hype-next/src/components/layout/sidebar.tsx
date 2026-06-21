"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ListChecks,
  PlusSquare,
  Package,
  Truck,
  Wallet,
  BarChart3,
  Settings,
  Star,
  Check,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useSession } from "@/hooks/use-session";

const SIDEBAR_LINKS = [
  { key: "overview", label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { key: "listings", label: "My Listings", href: "/dashboard/listings", icon: ListChecks },
  { key: "create", label: "Create Listing", href: "/dashboard/listings/new", icon: PlusSquare },
  { key: "orders", label: "Orders & Shipments", href: "/dashboard/orders", icon: Package },
  { key: "logistics", label: "Logistics", href: "/dashboard/logistics", icon: Truck },
  { key: "payouts", label: "Payouts & Earnings", href: "/dashboard/payouts", icon: Wallet },
  { key: "analytics", label: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
  { key: "settings", label: "Account Settings", href: "/dashboard/settings", icon: Settings },
] as const;

export function Sidebar() {
  const pathname = usePathname();
  const { user } = useSession();

  return (
    <aside className="bg-grain-dark relative flex min-h-[880px] flex-col overflow-hidden rounded-md border border-line-light/20 bg-ink-soft">
      <div className="relative z-[2] px-6 pb-2 pt-7">
        <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3 py-1.5 text-2xs font-semibold uppercase tracking-eyebrow text-gold-light">
          <Check className="h-3 w-3" strokeWidth={2.4} />
          Verified seller
        </span>
        <div className="mt-4 font-disp text-xl tracking-tight text-cream-2">
          {user?.name ?? "HYPE India Store"}
        </div>
        <div className="mt-0.5 flex items-center gap-1.5 text-sm text-cream-2/40">
          <Star className="h-3 w-3 fill-gold/70 text-gold/70" />
          <span>4.8 · 247 lots</span>
        </div>
      </div>

      <nav className="relative z-[2] flex flex-col gap-0.5 px-3 pt-5">
        {SIDEBAR_LINKS.map((link) => {
          const Icon = link.icon;
          const active = pathname === link.href || pathname.startsWith(link.href + "/");
          return (
            <Link
              key={link.key}
              href={link.href}
              className={cn(
                "flex items-center gap-3 rounded-md border border-transparent px-4 py-3 text-sm font-medium text-cream-2/55 transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-line-light/40 hover:text-cream-2 hover:translate-x-0.5",
                active &&
                  "border-line-light/15 bg-line-light/40 text-cream-2 font-semibold",
              )}
            >
              <Icon className="h-4 w-4" strokeWidth={1.6} />
              {link.label}
            </Link>
          );
        })}
      </nav>

      <div className="side-emboss" aria-hidden />
    </aside>
  );
}
