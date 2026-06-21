"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  UserCheck,
  BookOpen,
  Scale,
  BarChart3,
  Settings,
  Shield,
  ChevronRight,
} from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { Footer } from "@/components/layout/footer";
import { cn } from "@/lib/utils";

const ADMIN_LINKS = [
  { key: "overview", label: "Dashboard Overview", href: "/admin", icon: LayoutDashboard },
  { key: "onboarding", label: "Seller Onboarding", href: "/admin/onboarding", icon: UserCheck },
  { key: "catalog", label: "Catalog Management", href: "/admin/catalog", icon: BookOpen },
  { key: "disputes", label: "Escrow & Disputes", href: "/admin/disputes", icon: Scale },
  { key: "analytics", label: "Analytics & Reports", href: "/admin/analytics", icon: BarChart3 },
  { key: "settings", label: "Settings", href: "/admin/settings", icon: Settings },
] as const;

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="page">
      <SiteHeader />
      <main className="flex-1 bg-sand">
        <div className="grid grid-cols-1 items-start lg:grid-cols-[280px_1fr]">
          <aside className="sticky top-0 hidden min-h-screen flex-col overflow-y-auto border-r border-line/40 bg-ink-soft lg:flex">
            <div className="px-6 pb-2 pt-8">
              <Link href="/admin" className="inline-flex items-center gap-2.5 transition-all active:scale-[0.97]">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gold/20">
                  <Shield className="h-4 w-4 text-gold-light" strokeWidth={2} />
                </div>
                <span className="font-disp text-lg font-extrabold tracking-tight text-cream-2">
                  ADMIN
                </span>
              </Link>
              <p className="mt-1 text-xs font-semibold uppercase tracking-eyebrow text-cream-2/40">
                Platform Control
              </p>
            </div>

            <nav className="flex flex-col gap-0.5 px-3 pt-4">
              {ADMIN_LINKS.map((link) => {
                const Icon = link.icon;
                const active = pathname === link.href || (link.href !== "/admin" && pathname.startsWith(link.href));
                return (
                  <Link
                    key={link.key}
                    href={link.href}
                    className={cn(
                      "flex items-center gap-3 rounded-md border border-transparent px-4 py-3 text-sm font-medium text-cream-2/55 transition-all duration-200 hover:border-line-light/15 hover:bg-line-light/40 hover:text-cream-2 active:scale-[0.97]",
                      active && "border-line-light/15 bg-line-light/40 font-semibold text-cream-2",
                    )}
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.6} />
                    {link.label}
                    {active && (
                      <ChevronRight className="ml-auto h-3 w-3 text-gold" strokeWidth={2} />
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-auto border-t border-line-light/10 px-6 py-5">
              <div className="rounded-lg border border-gold/20 bg-gold/[0.06] px-4 py-3">
                <div className="text-xs font-semibold uppercase tracking-eyebrow text-gold-light">
                  Platform v1.0
                </div>
                <div className="mt-0.5 text-xs text-cream-2/40">
                  HYPE Admin Console
                </div>
              </div>
            </div>
          </aside>

          <div className="min-w-0 bg-cream-2">{children}</div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
