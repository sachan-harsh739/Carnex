"use client";

/*
 * DealerShell — the frame around every signed-in dealer page:
 *   - navy sidebar on the left (logo, "DEALER DASHBOARD", 6 links),
 *   - white top bar (dealership name, verification status, account menu),
 *   - the page itself on the right.
 *
 * Hiding the menu (like the design's "×" / "☰" buttons):
 *   - Large screens (≥1024px): the sidebar is shown; "×" hides it and the
 *     "☰" button appears in the top bar to bring it back.
 *   - Phones & tablets: the sidebar slides in over the page from "☰",
 *     with a dark backdrop. Tapping a link, "×" or the backdrop closes it.
 *
 * It is a client component because it uses state (menu open/closed) and
 * usePathname() to highlight the current link.
 */

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Wordmark } from "@/app/components/Logo";
import { DEALER_NAV } from "@/app/data/dealer/routes";
import { DEALER_USER } from "@/app/data/dealer/user";
import { DealerAccountMenu } from "./DealerAccountMenu";

export function DealerShell({ children }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false); // large screens: sidebar hidden with "×"
  const [drawer, setDrawer] = useState(false); // small screens: sidebar slid open

  // "×" closes the drawer on small screens and hides the sidebar on large ones.
  const hideMenu = () => {
    setDrawer(false);
    setCollapsed(true);
  };
  // "☰" opens the drawer on small screens and shows the sidebar again on large ones.
  const showMenu = () => {
    setDrawer(true);
    setCollapsed(false);
  };

  return (
    <div className="flex min-h-screen w-full bg-slate-100 text-navy">
      {/* Dark backdrop behind the slide-in menu (small screens only). */}
      {drawer && <div aria-hidden="true" onClick={() => setDrawer(false)} className="fixed inset-0 z-40 bg-navy/45 lg:hidden" />}

      <nav
        aria-label="Dealer menu"
        className={`fixed inset-y-0 left-0 z-50 flex w-[248px] max-w-[85vw] flex-col gap-1 overflow-y-auto bg-navy px-4 py-6 text-white transition-transform duration-200 lg:sticky lg:top-0 lg:bottom-auto lg:z-auto lg:h-screen lg:flex-none lg:self-start lg:translate-x-0 ${
          drawer ? "translate-x-0" : "-translate-x-full max-lg:invisible"
        } ${collapsed ? "lg:hidden" : ""}`}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-col gap-1.5 pb-5 pl-3">
            <Wordmark className="text-[22px] tracking-[1px]" />
            <span className="text-xs font-semibold tracking-[1px] text-slate-400">DEALER DASHBOARD</span>
          </div>
          <button
            type="button"
            onClick={hideMenu}
            title="Hide menu"
            aria-label="Hide menu"
            className="flex size-9 flex-none cursor-pointer items-center justify-center rounded-[10px] border border-slate-700 bg-transparent text-xl leading-none text-white transition-colors hover:bg-navy-line"
          >
            ×
          </button>
        </div>

        {DEALER_NAV.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setDrawer(false)}
              aria-current={active ? "page" : undefined}
              className={`flex min-h-11 items-center justify-between rounded-[10px] px-3 text-[15px] no-underline transition-colors ${
                active ? "bg-navy-line font-semibold text-white hover:text-white" : "font-medium text-slate-300 hover:bg-navy-raised hover:text-white"
              }`}
            >
              {item.label}
              {item.badge && (
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-bold ${item.badge.tone === "live" ? "bg-brand text-navy" : "bg-slate-700 text-white"}`}
                >
                  {item.badge.text}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 py-3.5 sm:px-8">
          <div className="flex min-w-0 items-center gap-3.5">
            <button
              type="button"
              onClick={showMenu}
              title="Show menu"
              aria-label="Show menu"
              className={`flex size-10 flex-none cursor-pointer flex-col items-center justify-center gap-1 rounded-[10px] border border-slate-200 bg-white transition-colors hover:bg-slate-100 ${
                collapsed ? "" : "lg:hidden"
              }`}
            >
              <span className="h-0.5 w-[18px] rounded-sm bg-navy" />
              <span className="h-0.5 w-[18px] rounded-sm bg-navy" />
              <span className="h-0.5 w-[18px] rounded-sm bg-navy" />
            </button>
            <div className="flex min-w-0 flex-col">
              <b className="text-base">
                {DEALER_USER.dealership} · {DEALER_USER.brand}
              </b>
              <span className="text-[13px] text-slate-600">{DEALER_USER.status}</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <DealerAccountMenu />
          </div>
        </header>

        {children}
      </div>
    </div>
  );
}
