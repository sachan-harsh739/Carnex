/*
 * Layout for the whole After Login section (everything a signed-in buyer sees).
 *
 * The folder name "(after-login)" is a Next.js *route group*: the brackets
 * mean it does NOT appear in the URL. It only groups these pages together so
 * they can share this layout, separate from the Before Login pages.
 *
 * WishlistProvider wraps every page so the wishlist count in the header and
 * the hearts on car cards always agree.
 *
 * Note: there is no real login yet (frontend only). Later, this is the place
 * to check the session and redirect logged-out visitors to /login.
 */

import { WishlistProvider } from "@/app/components/after-login/WishlistProvider";

export const metadata = {
  title: { template: "%s · CARNEX", default: "CARNEX – Dekho Sab, Chuno Best" },
};

export default function AfterLoginLayout({ children }) {
  return <WishlistProvider>{children}</WishlistProvider>;
}
