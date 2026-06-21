/**
 * Recently-viewed items persistence — server-safe.
 *
 * `pushRecent` is intentionally split out of the React component file so it
 * can be imported from Server Components (PDP pages) without crossing the
 * `"use client"` boundary. The function guards against non-browser envs and
 * fails silently if localStorage is unavailable (private mode, SSR, etc.).
 *
 * The React component (`RecentlyViewed`) lives in
 * `@/components/shared/recently-viewed` and imports these same types.
 */

export const RECENTLY_VIEWED_STORAGE_KEY = "hype:recently-viewed";
export const RECENTLY_VIEWED_MAX_STORED = 12;

export interface RecentItem {
  slug: string;
  name: string;
  brand: string;
  price: number;
  hue: string;
  emoji: string;
  viewedAt: number;
}

/**
 * Record a view in localStorage. Call from PDP on mount with the lot summary.
 * Idempotent — re-viewing the same lot just bumps it to the top.
 *
 * Safe to call from Server Components: the `typeof window` guard makes this
 * a no-op during SSR / build.
 */
export function pushRecent(item: Omit<RecentItem, "viewedAt">): void {
  if (typeof window === "undefined") return;
  try {
    const raw = window.localStorage.getItem(RECENTLY_VIEWED_STORAGE_KEY);
    const existing: RecentItem[] = raw ? (JSON.parse(raw) as RecentItem[]) : [];
    const next: RecentItem[] = [
      { ...item, viewedAt: Date.now() },
      ...existing.filter((i) => i.slug !== item.slug),
    ].slice(0, RECENTLY_VIEWED_MAX_STORED);
    window.localStorage.setItem(RECENTLY_VIEWED_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // localStorage may be unavailable (private mode) — fail silently
  }
}

/**
 * Read the recently-viewed list. Returns [] on the server or if storage is
 * empty / corrupt. Used by the `RecentlyViewed` React component.
 */
export function readRecent(): RecentItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(RECENTLY_VIEWED_STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as RecentItem[];
  } catch {
    return [];
  }
}
