"use client";

/*
 * SuperAccountMenu — "Anitesh · Super admin (A) ▾" in the top bar and its
 * dropdown (My profile, Audit log, Change password, Two-step verification,
 * Log out).
 *
 * Built on a native <details> element like the design, so it opens and closes
 * with a click or the keyboard. We add: close after picking an item, close
 * when the page changes, and close when clicking outside.
 */

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { SUPER, SUPER_ACCOUNT_MENU } from "@/app/data/super-admin/routes";
import { SUPER_USER } from "@/app/data/super-admin/user";

const itemClass =
  "flex min-h-10 items-center justify-between gap-2.5 rounded-lg px-3 text-sm font-medium text-navy no-underline transition-colors hover:bg-slate-100 hover:text-navy";

export function SuperAccountMenu() {
  const pathname = usePathname();
  const ref = useRef(null); // the <details> element
  const close = () => {
    if (ref.current) ref.current.open = false;
  };

  // Close after navigating to another page.
  useEffect(() => {
    if (ref.current) ref.current.open = false;
  }, [pathname]);

  // Close when the user clicks anywhere outside the menu.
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
        aria-label="Account menu"
        className="flex cursor-pointer list-none items-center gap-2.5 rounded-full border border-slate-200 py-1 pl-3 pr-1.5 group-open:bg-slate-100 [&::-webkit-details-marker]:hidden"
      >
        <span className="text-sm text-slate-600">
          {SUPER_USER.firstName} <span className="max-sm:hidden">· {SUPER_USER.role}</span>
        </span>
        <span aria-hidden="true" className="flex size-9 items-center justify-center rounded-full bg-navy font-bold text-white">
          {SUPER_USER.initial}
        </span>
        <span aria-hidden="true" className="pr-1.5 text-[11px] text-slate-600">
          ▾
        </span>
      </summary>

      <div
        role="menu"
        className="absolute right-0 top-[calc(100%+8px)] z-30 flex w-[260px] max-w-[calc(100vw-2rem)] flex-col gap-0.5 rounded-xl border border-slate-200 bg-white p-2 shadow-[0_12px_32px_rgba(11,25,44,0.18)]"
      >
        <div className="mb-1 flex flex-col gap-0.5 border-b border-slate-200 px-3 pb-3 pt-2.5">
          <b className="text-[15px]">{SUPER_USER.firstName}</b>
          <span className="text-xs text-slate-600">{SUPER_USER.role} · CARNEX</span>
        </div>
        {SUPER_ACCOUNT_MENU.map((item) => (
          <Link key={item.label} role="menuitem" href={item.href} onClick={close} className={itemClass}>
            {item.label}
            {item.extra && <span className="text-xs font-bold text-blue-900">{item.extra}</span>}
          </Link>
        ))}
        <div className="my-1 h-px bg-slate-200" />
        {/* Log out: no real session yet — it simply goes to the staff log in page. */}
        <Link role="menuitem" href={SUPER.login} onClick={close} className={`${itemClass} !font-semibold !text-red-700`}>
          Log out
        </Link>
      </div>
    </details>
  );
}
