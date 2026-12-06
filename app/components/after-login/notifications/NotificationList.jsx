"use client";

/*
 * NotificationList — the Notifications page body.
 *
 * State:
 *   readIds  – notifications the user has marked as read ("Mark all as read").
 *   page / perPage – pagination. The sample data only holds the first page;
 *                    with an API, changing these would fetch that page.
 *
 * Each row is a link that opens the related page (ticket, tracking, …).
 */

import Link from "next/link";
import { useState } from "react";
import { CircleCheck, Clock, Columns2, CreditCard, MessageCircle, Truck } from "lucide-react";
import { Pagination } from "../Pagination";
import { AL } from "@/app/data/after-login/routes";
import { NOTIFICATIONS, NOTIFICATIONS_TOTAL } from "@/app/data/after-login/notifications";

/* Icon + colours for each kind of notification (matches the design tiles). */
const ICONS = {
  chat: { Icon: MessageCircle, tile: "bg-brand text-navy" },
  truck: { Icon: Truck, tile: "bg-navy text-white" },
  compare: { Icon: Columns2, tile: "bg-blue-100 text-blue-900" },
  check: { Icon: CircleCheck, tile: "bg-slate-100 text-navy" },
  card: { Icon: CreditCard, tile: "bg-slate-100 text-navy" },
  clock: { Icon: Clock, tile: "bg-slate-100 text-navy" },
};

/* Where each notification goes when clicked. */
const TARGETS = {
  ticket: AL.ticket,
  tracking: AL.tracking,
  wishlist: AL.wishlist,
  allocationLetter: AL.allocationLetter,
  booking: AL.booking,
};

export function NotificationList() {
  const [readIds, setReadIds] = useState([]);
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);

  const isUnread = (n) => n.unread && !readIds.includes(n.id);
  const groups = ["TODAY", "EARLIER"];

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h1 className="m-0 font-display text-[28px] font-bold sm:text-[34px]">Notifications</h1>
        <div className="flex gap-3.5 text-sm">
          <button
            type="button"
            onClick={() => setReadIds(NOTIFICATIONS.map((n) => n.id))}
            className="min-h-10 cursor-pointer border-0 bg-transparent text-sm font-semibold text-navy underline hover:text-brand-dark"
          >
            Mark all as read
          </button>
          <Link href={AL.account} className="flex items-center font-semibold">
            Settings
          </Link>
        </div>
      </div>

      {groups.map((group) => (
        <section key={group} aria-label={group} className="flex flex-col gap-[18px]">
          <span className="text-[13px] font-bold tracking-[1px] text-slate-600">{group}</span>
          <div className="overflow-hidden rounded-2xl bg-white">
            {NOTIFICATIONS.filter((n) => n.group === group).map((n) => {
              const { Icon, tile } = ICONS[n.icon];
              const unread = isUnread(n);
              return (
                <Link
                  key={n.id}
                  href={TARGETS[n.to]}
                  className={`flex gap-3.5 border-b border-slate-200 px-4 py-[18px] text-navy no-underline transition-colors last:border-b-0 hover:bg-slate-50 hover:text-navy sm:px-5 ${
                    unread ? "bg-cream" : ""
                  }`}
                >
                  <span aria-hidden="true" className={`flex size-10 flex-none items-center justify-center rounded-xl ${tile}`}>
                    <Icon className="size-5" strokeWidth={2.2} />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <b className="text-[15px]">{n.title}</b>
                    <span className="text-sm text-slate-600">{n.text}</span>
                  </span>
                  <span className="whitespace-nowrap text-[13px] text-slate-600">
                    {n.time}
                    {unread && <span aria-label="unread" className="ml-1.5 inline-block size-2 rounded-full bg-brand-dark" />}
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      ))}

      <Pagination
        page={page}
        perPage={perPage}
        total={NOTIFICATIONS_TOTAL}
        noun="notifications"
        onPage={setPage}
        onPerPage={(n) => {
          setPerPage(n);
          setPage(1); // go back to page 1 when the page size changes
        }}
      />
    </>
  );
}
