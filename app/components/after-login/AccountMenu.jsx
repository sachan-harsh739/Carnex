"use client";

/*
 * AccountMenu — the round orange "R" button in the header and its dropdown
 * (My account, My bookings, … Log out).
 *
 * It uses a native <details> element (like the design), so it opens and
 * closes with a click or the keyboard without extra code. We only add two
 * small comforts: close it when the page changes, and when you click outside.
 */

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { AL, AL_ACCOUNT_MENU } from "@/app/data/after-login/routes";
import { USER } from "@/app/data/after-login/user";

const itemClass =
  "flex min-h-10 items-center rounded-lg px-3 text-sm text-navy no-underline transition-colors hover:bg-slate-100 hover:text-navy";

export function AccountMenu() {
  const pathname = usePathname();
  const ref = useRef(null); // points at the <details> element
  const close = () => {
    if (ref.current) ref.current.open = false;
  };

  // Close the menu after navigating to another page.
  useEffect(() => {
    if (ref.current) ref.current.open = false;
  }, [pathname]);

  // Close the menu when the user clicks anywhere outside it.
  useEffect(() => {
    function onClick(e) {
      if (ref.current?.open && !ref.current.contains(e.target)) ref.current.open = false;
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <details ref={ref} className="group relative">
      <summary
        aria-label={`Account menu: ${USER.firstName}`}
        className="flex cursor-pointer list-none items-center gap-1.5 rounded-full p-0.5 [&::-webkit-details-marker]:hidden"
      >
        <span aria-hidden="true" className="flex size-10 items-center justify-center rounded-full bg-brand text-[15px] font-bold text-navy">
          {USER.initial}
        </span>
        <span aria-hidden="true" className="text-[11px] text-slate-300 transition-transform group-open:rotate-180">
          ▾
        </span>
      </summary>

      <div
        role="menu"
        className="absolute right-0 top-[calc(100%+10px)] z-50 flex w-[250px] flex-col gap-0.5 rounded-xl border border-slate-200 bg-white p-2 text-navy shadow-[0_12px_32px_rgba(11,25,44,0.22)]"
      >
        <div className="mb-1 flex flex-col gap-0.5 border-b border-slate-200 px-3 pb-3 pt-2.5">
          <b className="text-[15px]">{USER.shortName}</b>
          <span className="text-xs text-slate-600">
            {USER.maskedPhone} · {USER.city}
          </span>
        </div>
        {AL_ACCOUNT_MENU.map((item) => {
          const current = pathname === item.href; // bold the page we're on
          return (
            <Link
              key={item.href + item.label}
              role="menuitem"
              href={item.href}
              aria-current={current ? "page" : undefined}
              onClick={close} // close right away when an item is picked
              className={`${itemClass} ${current ? "bg-slate-100 font-bold" : "font-medium"}`}
            >
              {item.label}
            </Link>
          );
        })}
        <div className="my-1 h-px bg-slate-200" />
        {/* Log out: no real session to end yet — it simply returns to the public login page. */}
        <Link role="menuitem" href={AL.logout} onClick={close} className={`${itemClass} font-semibold !text-red-700`}>
          Log out
        </Link>
      </div>
    </details>
  );
}
