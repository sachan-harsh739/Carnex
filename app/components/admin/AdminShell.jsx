"use client";

/*
 * AdminShell — the frame around every Admin page:
 *   - white "Admin menu" sidebar on the left (CARNEX logo, "ADMIN · NOIDA",
 *     6 links with count badges),
 *   - white top bar (global search + account menu),
 *   - the page itself on the right, on a light grey background.
 *
 * Responsive:
 *   - Large screens (≥1024px): the sidebar sits on the left like the design.
 *   - Phones & tablets: the sidebar becomes a slide-in menu opened from the
 *     "☰" button in the top bar (tap a link, "×" or the backdrop to close).
 *
 * Client component: it uses state (menu open) and usePathname() to highlight
 * the current link.
 */

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Search } from "lucide-react";
import { Wordmark } from "@/app/components/Logo";
import { ADMIN, ADMIN_NAV } from "@/app/data/admin/routes";
import { ADMIN_USER } from "@/app/data/admin/user";
import { AdminAccountMenu } from "./AdminAccountMenu";

/* Is this sidebar link the current page? ("/admin" must match exactly.) */
function isActive(item, pathname) {
  if (item.href === ADMIN.dashboard) return pathname === ADMIN.dashboard;
  return pathname === item.href || pathname.startsWith(item.href + "/") || (item.match || []).some((m) => pathname.startsWith(m));
}

export function AdminShell({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [drawer, setDrawer] = useState(false); // small screens: menu slid open
  const [query, setQuery] = useState("");

  /*
   * Global search (frontend only): sends the admin to the page that owns
   * that kind of ID. CX- → Requests, BK- → Bookings, TK- → Tickets,
   * anything else → Dealers. Later this becomes a real search API call.
   */
  function onSearch(e) {
    e.preventDefault();
    const q = query.trim().toUpperCase();
    if (!q) return;
    if (q.startsWith("CX-")) router.push(ADMIN.requests);
    else if (q.startsWith("BK-")) router.push(ADMIN.bookings);
    else if (q.startsWith("TK-") || q.startsWith("+91") || /^\d{5}/.test(q)) router.push(ADMIN.tickets);
    else router.push(ADMIN.dealers);
  }

  return (
    <div className="flex min-h-screen w-full bg-slate-100 font-sans text-navy">
      {/* Dark backdrop behind the slide-in menu (small screens only). */}
      {drawer && <div aria-hidden="true" onClick={() => setDrawer(false)} className="fixed inset-0 z-40 bg-navy/45 lg:hidden" />}

      <nav
        aria-label="Admin menu"
        className={`fixed inset-y-0 left-0 z-50 flex w-[248px] max-w-[85vw] flex-col gap-1 overflow-y-auto border-r border-slate-200 bg-white px-4 py-6 transition-transform duration-200 lg:static lg:z-auto lg:max-w-none lg:flex-none lg:translate-x-0 lg:overflow-visible ${
          drawer ? "translate-x-0" : "-translate-x-full max-lg:invisible"
        }`}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-col gap-1.5 px-3 pb-5">
            <Wordmark className="text-[22px] tracking-[1px]" firstClass="text-navy" secondClass="text-brand-dark" />
            <span className="self-start rounded bg-navy px-2 py-[3px] text-[11px] font-bold tracking-[1px] text-white">
              ADMIN · {ADMIN_USER.city}
            </span>
          </div>
          {/* Close button for the slide-in menu (hidden on large screens). */}
          <button
            type="button"
            onClick={() => setDrawer(false)}
            aria-label="Close menu"
            className="flex size-9 flex-none cursor-pointer items-center justify-center rounded-[10px] border border-slate-200 bg-white text-xl leading-none text-navy hover:bg-slate-100 lg:hidden"
          >
            ×
          </button>
        </div>

        {ADMIN_NAV.map((item) => {
          const active = isActive(item, pathname);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setDrawer(false)}
              aria-current={active ? "page" : undefined}
              className={`flex min-h-11 items-center justify-between gap-2 rounded-[10px] px-3 text-[15px] no-underline transition-colors ${
                active ? "bg-navy font-semibold text-white hover:text-white" : "font-medium text-navy hover:bg-slate-100 hover:text-navy"
              }`}
            >
              {item.label}
              {item.badge && (
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-bold text-navy ${item.badge.tone === "alert" ? "bg-brand" : "bg-slate-200"}`}
                >
                  {item.badge.text}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3.5 sm:gap-4 sm:px-8">
          <div className="flex min-w-0 flex-[1_1_320px] items-center gap-3">
            <button
              type="button"
              onClick={() => setDrawer(true)}
              aria-label="Open menu"
              className="flex size-11 flex-none cursor-pointer flex-col items-center justify-center gap-1 rounded-[10px] border border-slate-200 bg-white hover:bg-slate-100 lg:hidden"
            >
              <span className="h-0.5 w-[18px] rounded-sm bg-navy" />
              <span className="h-0.5 w-[18px] rounded-sm bg-navy" />
              <span className="h-0.5 w-[18px] rounded-sm bg-navy" />
            </button>
            <form role="search" onSubmit={onSearch} className="flex min-w-0 max-w-[480px] flex-1">
              <label className="relative flex h-11 min-w-0 flex-1 items-center gap-2.5 rounded-[10px] bg-slate-100 px-3.5">
                <Search aria-hidden="true" className="size-[18px] flex-none text-slate-600" strokeWidth={2} />
                <span className="sr-only">Search</span>
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search request, booking, dealer, phone"
                  className="min-w-0 flex-1 border-0 bg-transparent text-sm text-navy outline-offset-4"
                />
              </label>
            </form>
          </div>
          <div className="flex items-center gap-3">
            <AdminAccountMenu />
          </div>
        </header>

        {children}
      </div>
    </div>
  );
}
