/**
 * Round-2 agentation feedback — event bus syncing the persistent
 * CategoryNavBar (writer) with the homepage Hero billboard carousel (reader).
 *
 * The category nav bar continuously scrolls; the tile passing through the bar's
 * horizontal center (or hovered tile) is the "active" category. As that active
 * category rotates, the bar dispatches `hype:category-active` so the Hero can
 * swap its centre billboard to that category's best products — "continuously
 * changes as all categories are moving and get in center."
 *
 * Mirrors `cart-wishlist-events.ts`: a tiny typed window CustomEvent bus, no
 * global store. SSR-safe (no-op when `window` is undefined; dispatchEvent is
 * harmless with no listeners).
 */

export type CategoryActiveDetail = { label: string };

const CATEGORY_EVENT = "hype:category-active";

/** Bar → world: the active category label changed (centered or hovered tile). */
export function notifyCategoryActive(label: string) {
  if (typeof window === "undefined") return;
  if (!label) return;
  window.dispatchEvent(
    new CustomEvent<CategoryActiveDetail>(CATEGORY_EVENT, { detail: { label } }),
  );
}

/**
 * World → bar listener. Returns an unsubscribe function (useEffect-safe).
 * `cb` receives the active category label.
 */
export function onCategoryActive(cb: (label: string) => void): () => void {
  if (typeof window === "undefined") return () => undefined;
  const handler = (e: Event) => {
    const detail = (e as CustomEvent<CategoryActiveDetail>).detail;
    cb(detail?.label ?? "");
  };
  window.addEventListener(CATEGORY_EVENT, handler);
  return () => window.removeEventListener(CATEGORY_EVENT, handler);
}