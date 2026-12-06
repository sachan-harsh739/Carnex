"use client";

/*
 * SuperAdminShell — the frame around every Super Admin page:
 *   - navy "Super admin menu" sidebar with an orange top edge (CARNEX logo,
 *     "SUPER ADMIN · ALL CITIES", 7 links, "Switch to Admin view →"),
 *   - white top bar: page name (or the City picker) + account menu,
 *   - the page itself on the right, on a light grey background.
 *
 * Responsive:
 *   - Large screens (≥1024px): the sidebar sits on the left like the design.
 *   - Phones & tablets: the sidebar becomes a slide-in menu opened from the
 *     "☰" button in the top bar (tap a link, "×" or the backdrop to close).
 *
 * Client component: it uses state (menu open), usePathname() to highlight the
 * current link, and the shared Super Admin state (approvals count, city).
 */

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Wordmark } from "@/app/components/Logo";
import { SUPER, SUPER_HEADERS, SUPER_NAV } from "@/app/data/super-admin/routes";
import { CITY_OPTIONS, SUPER_USER } from "@/app/data/super-admin/user";
import { SuperAccountMenu } from "./SuperAccountMenu";
import { SuperAdminProvider, useSuperAdmin } from "./SuperAdminContext";

/* Is this sidebar link the current page? ("/super-admin" must match exactly.) */
function isActive(href, pathname) {
  if (href === SUPER.dashboard) return pathname === SUPER.dashboard;
  return pathname === href || pathname.startsWith(href + "/");
}

const linkBase = "flex min-h-11 items-center justify-between gap-2 rounded-[10px] px-3 text-[15px] no-underline transition-colors";

export function SuperAdminShell({ children }) {
  return (
    <SuperAdminProvider>
      <Frame>{children}</Frame>
    </SuperAdminProvider>
  );
}

function Frame({ children }) {
  const pathname = usePathname();
  const { pendingCount, city, setCity } = useSuperAdmin();
  const [drawer, setDrawer] = useState(false); // small screens: menu slid open
  const header = SUPER_HEADERS[pathname];

  return (
    <div className="flex min-h-screen w-full bg-slate-100 font-sans text-navy">
      {/* Dark backdrop behind the slide-in menu (small screens only). */}
      {drawer && <div aria-hidden="true" onClick={() => setDrawer(false)} className="fixed inset-0 z-40 bg-navy/45 lg:hidden" />}

      <nav
        aria-label="Super admin menu"
        className={`fixed inset-y-0 left-0 z-50 flex w-[248px] max-w-[85vw] flex-col gap-1 overflow-y-auto border-t-4 border-brand bg-navy px-4 py-6 text-white transition-transform duration-200 lg:static lg:z-auto lg:max-w-none lg:flex-none lg:translate-x-0 lg:overflow-visible ${
          drawer ? "translate-x-0" : "-translate-x-full max-lg:invisible"
        }`}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-col gap-1.5 px-3 pb-5">
            <Wordmark className="text-[22px] tracking-[1px]" />
            <span className="self-start rounded bg-brand px-2 py-[3px] text-[11px] font-bold tracking-[1px] text-navy">
              SUPER ADMIN · {SUPER_USER.scope}
            </span>
          </div>
          {/* Close button for the slide-in menu (hidden on large screens). */}
          <button
            type="button"
            onClick={() => setDrawer(false)}
            aria-label="Close menu"
            className="flex size-9 flex-none cursor-pointer items-center justify-center rounded-[10px] border border-navy-line bg-transparent text-xl leading-none text-white hover:bg-navy-line lg:hidden"
          >
            ×
          </button>
        </div>

        {SUPER_NAV.map((item) => {
          const active = isActive(item.href, pathname);
          const count = item.badge === "approvals" ? pendingCount : 0;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setDrawer(false)}
              aria-current={active ? "page" : undefined}
              className={`${linkBase} ${
                active ? "bg-navy-line font-semibold text-white hover:text-white" : "font-medium text-slate-300 hover:bg-navy-raised hover:text-white"
              }`}
            >
              {item.label}
              {count > 0 && <span className="rounded-full bg-brand px-2 py-0.5 text-xs font-bold text-navy">{count}</span>}
            </Link>
          );
        })}

        <div className="mx-1 my-2.5 h-px bg-navy-line" />
        <Link href={SUPER.adminView} className={`${linkBase} font-medium text-slate-300 hover:bg-navy-raised hover:text-white`}>
          Switch to Admin view →
        </Link>
      </nav>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3.5 sm:gap-4 sm:px-8">
          <div className="flex min-w-0 flex-1 items-center gap-3">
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

            {/* Left side of the top bar — differs per page (see SUPER_HEADERS). */}
            {header?.title && (
              <div className="flex min-w-0 flex-col">
                <b className="truncate text-base">{header.title}</b>
                <span className="truncate text-[13px] text-slate-600">{header.sub}</span>
              </div>
            )}
            {header?.city && (
              <label className="flex min-w-0 items-center gap-2.5 text-sm font-semibold">
                City
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="h-10 min-w-0 max-w-[60vw] cursor-pointer rounded-lg border border-slate-300 bg-white px-2.5 text-sm font-medium text-navy outline-none focus:border-navy sm:max-w-none"
                >
                  {CITY_OPTIONS.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </label>
            )}
          </div>
          <div className="flex items-center gap-3">
            <SuperAccountMenu />
          </div>
        </header>

        {children}
      </div>
    </div>
  );
}
