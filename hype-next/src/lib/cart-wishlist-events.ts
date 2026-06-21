/**
 * Task 1.2.1 — Tiny typed event bus for cart/wishlist count changes.
 *
 * The floating widget (`FloatingCartWishlist`) lives at the root of the layout
 * and listens for these events. Any page that mutates cart or wishlist state
 * (e.g. `cart/page.tsx`, `wishlist/page.tsx`, `auction-detail.tsx`) dispatches
 * one of these events after a successful mutation so the badges stay in sync
 * without a global store or context provider.
 *
 * Falls back gracefully: if `window` is undefined (SSR), the dispatch is a
 * no-op. If no listener is registered yet, dispatchEvent is still safe —
 * nothing crashes.
 */

export type CartWishlistDetail = { count: number };

const CART_EVENT = "hype:cart-changed";
const WISHLIST_EVENT = "hype:wishlist-changed";

function dispatch(name: string, detail: CartWishlistDetail) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<CartWishlistDetail>(name, { detail }));
}

export function notifyCartChanged(count: number) {
  dispatch(CART_EVENT, { count });
}

export function notifyWishlistChanged(count: number) {
  dispatch(WISHLIST_EVENT, { count });
}

/**
 * Subscribe to cart/wishlist change events.
 * Returns an unsubscribe function. Safe to call from useEffect.
 */
export function onCartWishlistChange(
  cb: (next: { cart: number; wishlist: number }) => void,
  initial: { cart: number; wishlist: number },
): () => void {
  if (typeof window === "undefined") return () => undefined;

  let state = { ...initial };

  const handleCart = (e: Event) => {
    const detail = (e as CustomEvent<CartWishlistDetail>).detail;
    state = { ...state, cart: detail?.count ?? state.cart };
    cb(state);
  };
  const handleWishlist = (e: Event) => {
    const detail = (e as CustomEvent<CartWishlistDetail>).detail;
    state = { ...state, wishlist: detail?.count ?? state.wishlist };
    cb(state);
  };

  window.addEventListener(CART_EVENT, handleCart);
  window.addEventListener(WISHLIST_EVENT, handleWishlist);

  return () => {
    window.removeEventListener(CART_EVENT, handleCart);
    window.removeEventListener(WISHLIST_EVENT, handleWishlist);
  };
}
