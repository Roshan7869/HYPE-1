"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LogIn,
  UserPlus,
  User,
  LayoutDashboard,
  LogOut,
  Heart,
  Package,
  Wallet,
} from "lucide-react";
import { dur, ease } from "@/lib/motion";

interface Props {
  isAuthenticated?: boolean;
  onSignOut?: () => void;
}

export function AccountMenu({ isAuthenticated = false, onSignOut }: Props) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) setOpen(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  return (
    <div ref={menuRef} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Account menu"
        aria-expanded={open}
        className="group flex h-9 w-9 items-center justify-center rounded-full border border-line-light/40 bg-line-light/20 text-cream-2/70 transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-line-light-strong hover:bg-line-light-soft hover:text-cream-2 active:scale-[0.95]"
      >
        <User className="h-4 w-4" strokeWidth={1.6} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: dur.base, ease: ease.out }}
            role="menu"
            aria-label="Account menu"
            className="absolute right-0 top-full z-50 mt-3 w-[240px] overflow-hidden rounded-md border border-line-light/10 bg-ink-soft/95 p-1.5 text-cream-2 shadow-2xl backdrop-blur-xl"
          >
            {isAuthenticated ? (
              <>
                <MenuLink href="/account/profile" icon={User} label="My Account" />
                <MenuLink href="/dashboard" icon={LayoutDashboard} label="Dashboard" />
                <MenuLink href="/account/orders" icon={Package} label="My Orders" />
                <MenuLink href="/account/wishlist" icon={Heart} label="Wishlist" />
                <MenuLink href="/dashboard/payouts" icon={Wallet} label="Payouts" />
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    onSignOut?.();
                    setOpen(false);
                  }}
                  className="mt-1 flex w-full items-center gap-3 rounded-md border-t border-line-light/10 px-3.5 py-2.5 text-left text-sm font-medium text-cream-2/55 transition-colors duration-200 hover:bg-line-light/40 hover:text-cream-2"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Sign out
                </button>
              </>
            ) : (
              <>
                <MenuLink href="/login" icon={LogIn} label="Sign in" />
                <MenuLink href="/signup" icon={UserPlus} label="Register" />
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MenuLink({
  href,
  icon: Icon,
  label,
}: {
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
}) {
  return (
    <Link
      href={href}
      role="menuitem"
      className="flex items-center gap-3 rounded-md px-3.5 py-2.5 text-sm font-medium text-cream-2/65 transition-colors duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-line-light/40 hover:text-cream-2"
    >
      <Icon className="h-3.5 w-3.5" />
      {label}
    </Link>
  );
}
