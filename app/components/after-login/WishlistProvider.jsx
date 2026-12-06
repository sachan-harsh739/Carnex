"use client";

/*
 * WishlistProvider — keeps the list of saved cars in one shared place.
 *
 * Why it exists: three different parts of the After Login UI need the same
 * wishlist at the same time:
 *   1. the "Wishlist (3)" pill in the header (shows the count),
 *   2. the heart buttons on the Browse cars page (add / remove),
 *   3. the Wishlist page itself (lists and removes cars).
 * React context lets all of them read and change one list, so they stay in sync.
 *
 * Note: the list only lives in memory (it resets on a full page reload).
 * API-ready: later, load the starting list from GET /api/wishlist and call
 * POST / DELETE /api/wishlist inside `toggle` — the components won't change.
 */

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { INITIAL_WISHLIST } from "@/app/data/after-login/cars";

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  // `slugs` = the short ids of the saved cars, e.g. ["xuv700", "seltos"].
  const [slugs, setSlugs] = useState(INITIAL_WISHLIST);

  // Add the car if it isn't saved yet, otherwise remove it.
  const toggle = useCallback((slug) => {
    setSlugs((cur) => (cur.includes(slug) ? cur.filter((s) => s !== slug) : [...cur, slug]));
  }, []);

  const remove = useCallback((slug) => setSlugs((cur) => cur.filter((s) => s !== slug)), []);

  // useMemo keeps the same object between renders unless the list changes,
  // so components using the context don't re-render for no reason.
  const value = useMemo(
    () => ({ slugs, count: slugs.length, has: (slug) => slugs.includes(slug), toggle, remove }),
    [slugs, toggle, remove]
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

/* Small helper hook: `const { count, toggle } = useWishlist();` */
export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used inside <WishlistProvider>");
  return ctx;
}
