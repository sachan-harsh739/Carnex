"use client";

/*
 * DashboardView — everything on the Dealer Dashboard.
 *
 * Only one piece of state: the Today / This week / This month switch, which
 * changes the "Performance" numbers. Everything else is read from
 * app/data/dealer/dashboard.js.
 */

import Link from "next/link";
import { useState } from "react";
import {
  DASHBOARD_GREETING,
  MONTHLY_SALES,
  PERIODS,
  PERIOD_STATS,
  PIPELINE,
  RATINGS,
  REQUESTS_PER_DAY,
  RIGHT_NOW,
  SALES_DONUTS,
  TODO,
} from "@/app/data/dealer/dashboard";
import { DealerHeading, DealerMain, StatTile } from "../ui";
import { Donut, MonthlySalesChart, Pipeline, Ratings, RequestsChart } from "./charts";

/* Colours of the small note under each "Right now" number. */
const NOTE_COLOR = { brand: "text-brand-dark", muted: "text-slate-600", red: "text-red-800" };

/* Colours of each "To do" row by tone. */
const TODO_TONE = {
  urgent: { box: "bg-orange-50 border-orange-200", dot: "bg-brand", due: "text-brand-dark" },
  problem: { box: "bg-red-50 border-red-200", dot: "bg-red-700", due: "text-red-800" },
  info: { box: "bg-slate-50 border-slate-200", dot: "bg-blue-600", due: "text-slate-700" },
};

export function DashboardView() {
  const [mode, setMode] = useState("month");
  const p = PERIOD_STATS[mode];

  const perf = [
    { label: "Buyer requests", value: p.req, note: p.reqNote },
    { label: "Bookings confirmed", value: p.conf, note: "Conversion " + p.conv },
    { label: "Deliveries completed", value: p.del, note: "Handed over to buyers" },
    { label: "Bookings closed", value: p.closed, note: "Verified by CARNEX" },
    { label: "Platform fees paid", value: p.fees, note: "Incl. 18% GST" },
  ];

  return (
    <DealerMain gap={22}>
      <DealerHeading title="Dashboard" sub={DASHBOARD_GREETING}>
        <div role="tablist" aria-label="Period" className="flex max-w-full gap-1 overflow-x-auto rounded-[10px] bg-white p-1">
          {PERIODS.map((m) => {
            const on = mode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setMode(m.id)}
                className={`min-h-[38px] cursor-pointer whitespace-nowrap rounded-lg border-0 px-4 text-sm font-semibold ${on ? "bg-navy text-white" : "bg-transparent text-navy hover:bg-slate-100"}`}
              >
                {m.label}
              </button>
            );
          })}
        </div>
      </DealerHeading>

      {/* Cards that need action now — each links to the page where you act on it. */}
      <section aria-label="Right now" className="flex flex-col gap-2.5">
        <h2 className="m-0 text-[13px] font-bold tracking-[1px] text-slate-600">RIGHT NOW · NEEDS ACTION</h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-3">
          {RIGHT_NOW.map((n) => (
            <Link
              key={n.label}
              href={n.href}
              className={`flex flex-col gap-1 rounded-[14px] border-2 bg-white px-[18px] py-4 text-navy no-underline transition-shadow hover:text-navy hover:shadow-md ${
                n.highlight ? "border-brand" : "border-slate-200"
              }`}
            >
              <span className="text-[13px] font-semibold text-slate-600">{n.label}</span>
              <b className="font-display text-[28px] leading-tight">{n.value}</b>
              <span className={`text-xs font-semibold ${NOTE_COLOR[n.noteTone]}`}>{n.note}</span>
            </Link>
          ))}
        </div>
      </section>

      <section aria-label="Performance" className="flex flex-col gap-2.5">
        <h2 className="m-0 text-[13px] font-bold tracking-[1px] text-slate-600">{p.cap}</h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-3">
          <StatTile variant="navy" label="Total sales" value={p.sales} note={p.salesNote} />
          {perf.map((x) => (
            <StatTile key={x.label} label={x.label} value={x.value} note={x.note} />
          ))}
        </div>
      </section>

      <div className="flex flex-wrap items-stretch gap-4">
        <RequestsChart firstDay={REQUESTS_PER_DAY.firstDay} values={REQUESTS_PER_DAY.values} />

        <section aria-label="To do" className="flex min-w-0 flex-[2_1_300px] flex-col gap-2 self-stretch rounded-[14px] border-2 border-navy bg-white px-4 py-3.5">
          <div className="flex items-baseline justify-between gap-2.5">
            <h2 className="m-0 text-[17px] font-bold">To do today</h2>
            <span className="text-[13px] text-slate-600">{TODO.length} tasks</span>
          </div>
          {TODO.map((t) => {
            const tone = TODO_TONE[t.tone];
            return (
              <Link
                key={t.title}
                href={t.href}
                className={`flex items-center gap-3 rounded-[10px] border px-3 py-2 text-navy no-underline transition-colors hover:border-navy hover:text-navy ${tone.box}`}
              >
                <span aria-hidden="true" className={`size-2 flex-none rounded-full ${tone.dot}`} />
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <b className="text-[13px]">{t.title}</b>
                  <span className="text-xs text-slate-600">{t.note}</span>
                </span>
                <span className={`text-right text-xs font-bold ${tone.due}`}>{t.due}</span>
              </Link>
            );
          })}
        </section>
      </div>

      <div className="flex flex-wrap gap-4">
        <MonthlySalesChart months={MONTHLY_SALES} />
      </div>

      <div className="flex flex-wrap gap-4">
        {SALES_DONUTS.map((d) => (
          <Donut key={d.title} {...d} />
        ))}
      </div>

      <div className="flex flex-wrap gap-4">
        <Pipeline stages={PIPELINE} />
        <Ratings {...RATINGS} />
      </div>
    </DealerMain>
  );
}
