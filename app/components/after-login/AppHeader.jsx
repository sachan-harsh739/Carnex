"use client";

/*
 * AppHeader — the navy top bar shown on every After Login page.
 *
 * Left → right: CARNEX logo, the 4 main tabs, Wishlist pill (with count),
 * notification bell, and the account menu.
 *
 * Responsive: on phones the 4 tabs move to their own row under the logo and
 * scroll sideways if they don't fit, so nothing overflows the screen.
 *
 * It is a client component because it needs:
 *   - usePathname() to know which tab to highlight,
 *   - the wishlist count from WishlistProvider.
 */

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, Heart } from "lucide-react";
import { Wordmark } from "@/app/components/Logo";
import { AL, AL_NAV } from "@/app/data/after-login/routes";
import { USER } from "@/app/data/after-login/user";
import { useWishlist } from "./WishlistProvider";
import { AccountMenu } from "./AccountMenu";

/* A tab is active when the current URL starts with one of its `match` paths. */
function isActive(pathname, match) {
  return match.some((m) => pathname === m || pathname.startsWith(m + "/"));
}

export function AppHeader() {
  const pathname = usePathname();
  const { count } = useWishlist();
  const onWishlist = pathname === AL.wishlist;

  return (
    <header className="bg-navy">
      <nav aria-label="Main" className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3.5 sm:px-8">
        {/* Logo → After Login home (Browse cars), not the public landing page. */}
        <Link href={AL.home} aria-label="CARNEX home" className="no-underline">
          <Wordmark className="text-2xl tracking-[1px]" />
        </Link>

        {/* Main tabs. `order-last w-full` puts them on a second row on small screens. */}
        <div className="order-last -mx-4 flex w-[calc(100%+2rem)] gap-6 overflow-x-auto px-4 [scrollbar-width:none] sm:-mx-8 sm:w-[calc(100%+4rem)] sm:px-8 lg:order-none lg:mx-0 lg:w-auto lg:flex-1 lg:overflow-visible lg:px-0">
          {AL_NAV.map((tab) => {
            const active = isActive(pathname, tab.match);
            return (
              <Link
                key={tab.href}
                href={tab.href}
                aria-current={active ? "page" : undefined}
                className={`whitespace-nowrap border-b-2 py-1.5 text-[15px] no-underline transition-colors ${
                  active ? "border-brand font-semibold text-white hover:text-white" : "border-transparent font-medium text-slate-300 hover:text-white"
                }`}
              >
                {tab.label}
              </Link>
            );
          })}
        </div>

        {/* Right-side icons. `ml-auto` pushes them right when the tabs wrap below. */}
        <div className="ml-auto flex items-center gap-2 sm:gap-3 lg:ml-0">
          <Link
            href={AL.wishlist}
            aria-label={`Wishlist, ${count} saved cars`}
            aria-current={onWishlist ? "page" : undefined}
            className={`flex min-h-10 items-center gap-2 rounded-full border px-3 text-sm font-semibold no-underline transition-colors sm:px-3.5 ${
              onWishlist ? "border-brand bg-brand text-navy hover:text-navy" : "border-slate-700 text-white hover:border-slate-500 hover:text-white"
            }`}
          >
            <Heart className="size-[18px]" strokeWidth={2.2} aria-hidden="true" />
            <span className="hidden sm:inline">Wishlist</span>
            <span className={`rounded-full px-[7px] py-px text-xs font-bold ${onWishlist ? "bg-navy text-white" : "bg-brand text-navy"}`}>{count}</span>
          </Link>

          <Link
            href={AL.notifications}
            aria-label={`Notifications, ${USER.unreadNotifications} unread`}
            aria-current={pathname === AL.notifications ? "page" : undefined}
            className="relative flex size-10 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10 hover:text-white"
          >
            <Bell className="size-[22px]" strokeWidth={2} aria-hidden="true" />
            <span className="absolute right-1.5 top-1.5 size-[9px] rounded-full bg-brand" />
          </Link>

          <AccountMenu />
        </div>
      </nav>
    </header>
  );
}
