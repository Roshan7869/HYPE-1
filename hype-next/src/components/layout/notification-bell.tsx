"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bell, CheckCheck, ChevronRight } from "lucide-react";
import { useNotifications } from "@/hooks/use-notifications";
import { cn } from "@/lib/utils";

export function NotificationBell() {
  const { notifications, unreadCount, markRead, markAllRead, refresh } = useNotifications();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  useEffect(() => {
    if (!open) return;
    const interval = setInterval(refresh, 15000);
    return () => clearInterval(interval);
  }, [open, refresh]);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={`Notifications${unreadCount > 0 ? ` (${unreadCount} unread)` : ""}`}
        className="group relative flex h-9 w-9 items-center justify-center rounded-full text-cream-2/70 transition-all duration-200 hover:bg-line-light/30 hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/40"
      >
        <Bell className="h-4 w-4" strokeWidth={1.75} />
        {unreadCount > 0 && (
          <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-live px-1 text-2xs font-bold leading-none text-white">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-full z-50 mt-3 w-[340px] overflow-hidden rounded-md border border-line-light/10 bg-ink-soft/95 shadow-2xl backdrop-blur-xl"
          >
            <div className="flex items-center justify-between border-b border-line-light/10 px-4 py-3">
              <span className="text-sm font-bold uppercase tracking-eyebrow text-cream-2">
                Notifications
              </span>
              {unreadCount > 0 && (
                <button
                  onClick={markAllRead}
                  className="flex items-center gap-1 text-2xs font-semibold uppercase tracking-eyebrow text-gold hover:text-gold-light"
                >
                  <CheckCheck className="h-3 w-3" strokeWidth={2} />
                  Mark all read
                </button>
              )}
            </div>

            <div className="max-h-[320px] overflow-y-auto">
              {notifications.length === 0 ? (
                <div className="px-4 py-8 text-center text-sm text-cream-2/40">
                  No notifications yet
                </div>
              ) : (
                notifications.slice(0, 20).map((n) => (
                  <button
                    key={n.id}
                    onClick={() => markRead(n.id)}
                    className={cn(
                      "flex w-full items-start gap-3 px-4 py-3 text-left text-sm transition-colors hover:bg-line-light/20",
                      !n.read && "bg-gold/5",
                    )}
                  >
                    <span
                      className={cn(
                        "mt-1.5 h-2 w-2 flex-none rounded-full",
                        n.read ? "bg-cream-2/20" : "bg-gold",
                      )}
                    />
                    <div className="flex-1 min-w-0">
                      <p className={cn("leading-relaxed", n.read ? "text-cream-2/55" : "text-cream-2")}>
                        {n.message}
                      </p>
                      <span className="mt-0.5 block text-2xs text-cream-2/30">
                        {new Date(n.createdAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>
                  </button>
                ))
              )}
            </div>

            <Link
              href="/dashboard/logistics"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between border-t border-line-light/10 px-4 py-2.5 text-xs font-semibold uppercase tracking-eyebrow text-cream-2/55 transition-colors hover:text-cream-2"
            >
              View all
              <ChevronRight className="h-3 w-3" strokeWidth={2} />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
