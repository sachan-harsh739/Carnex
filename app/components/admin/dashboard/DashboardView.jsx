"use client";

/*
 * Admin Dashboard (A1).
 *
 * Sections, top to bottom:
 *   1. Heading + period tabs (Today / This week / This month) + Export report
 *   2. "Right now · needs action" cards (each links to the page that handles it)
 *   3. Performance tiles for the chosen period
 *   4. Offers chosen per day (chart)  |  Action queue
 *   5. Buyer funnel                   |  Cars delivered per month
 *   6. Two donuts (by model, by dealer)
 *   7. Dealer performance table
 *
 * Client component: the period tabs are state.
 */

import Link from "next/link";
import { useState } from "react";
import { useToast } from "@/app/components/AppProviders";
import { AdminHeading, AdminMain, Segmented, abtn } from "@/app/components/admin/ui";
import {
  ACTION_QUEUE,
  ADMIN,
  DASHBOARD_GREETING,
  DEALER_PERFORMANCE,
  DONUTS,
  FUNNEL,
  MONTHLY_DELIVERIES,
  NOW_CARDS,
  OFFERS_PER_DAY,
  PERF_TILES,
  PERIODS,
  PERIOD_STATS,
  QUEUE_TONES,
} from "@/app/data/admin";
import { BuyerFunnel, DeliveriesChart, Donut, OffersPerDayChart } from "./charts";

/* On-time pill colour: ≥93% blue, ≥85% peach, otherwise red. */
function onTimeColours(ot) {
  if (ot >= 93) return ["#DBEAFE", "#1E3A8A"];
  if (ot >= 85) return ["#FFE4D5", "#9A3412"];
  return ["#FEF2F2", "#991B1B"];
}

export function DashboardView() {
  const toast = useToast();
  const [period, setPeriod] = useState("month");
  const P = PERIOD_STATS[period];

  return (
    <AdminMain gap={22}>
      <AdminHeading title="Dashboard" sub={DASHBOARD_GREETING}>
        <div className="flex flex-wrap items-center gap-2.5">
          <Segmented label="Period" options={PERIODS} value={period} onChange={setPeriod} />
          <button
            type="button"
            onClick={() => toast(`Report for “${PERIODS.find((p) => p.id === period).label}” is being prepared. It will download when ready.`)}
            className={`${abtn.ghost} min-h-[46px] px-3.5 !text-[13px]`}
          >
            Export report
          </button>
        </div>
      </AdminHeading>

      {/* 2 · Right now */}
      <section aria-label="Right now" className="flex flex-col gap-2.5">
        <h2 className="m-0 text-[13px] font-bold tracking-[1px] text-slate-600">RIGHT NOW · NEEDS ACTION</h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(145px,1fr))] gap-3">
          {NOW_CARDS.map((n) => (
            <Link
              key={n.label}
              href={n.href}
              className="flex flex-col gap-1 rounded-[14px] border-2 bg-white px-4 py-3.5 text-navy no-underline transition-shadow hover:text-navy hover:shadow-md"
              style={{ borderColor: n.border }}
            >
              <span className="text-xs font-semibold text-slate-600">{n.label}</span>
              <b className="font-display text-[26px] leading-tight">{n.value}</b>
              <span className="text-xs font-semibold" style={{ color: n.noteFg }}>
                {n.note}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 3 · Performance */}
      <section aria-label="Performance" className="flex flex-col gap-2.5">
        <h2 className="m-0 text-[13px] font-bold tracking-[1px] text-slate-600">{P.cap}</h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-3">
          <div className="flex flex-col gap-1 rounded-[14px] bg-navy px-4 py-3.5 text-white">
            <span className="text-xs font-semibold text-slate-300">Car sales through CARNEX</span>
            <b className="font-display text-[26px] leading-tight text-brand-soft">{P.gmv}</b>
            <span className="text-xs text-slate-300">{P.gmvNote}</span>
          </div>
          {PERF_TILES.map((t) => (
            <div key={t.key} className="flex flex-col gap-1 rounded-[14px] bg-white px-4 py-3.5">
              <span className="text-xs font-semibold text-slate-600">{t.label}</span>
              <b className="font-display text-[26px] leading-tight">{P[t.key]}</b>
              <span className="text-xs text-slate-600">{t.note}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 4 · Chart + action queue */}
      <div className="flex flex-wrap items-stretch gap-4">
        <OffersPerDayChart data={OFFERS_PER_DAY} />

        <section
          aria-label="Action queue"
          className="flex min-w-0 flex-[2_1_320px] flex-col gap-2 rounded-[14px] border-t-4 border-brand bg-white px-4 py-3.5"
        >
          <div className="flex items-baseline justify-between">
            <h2 className="m-0 text-[17px] font-bold">Action queue</h2>
            <span className="text-xs font-bold text-brand-dark">{ACTION_QUEUE.length} open</span>
          </div>
          {ACTION_QUEUE.map((q) => {
            const [bg, bd, dot, dueFg] = QUEUE_TONES[q.tone];
            return (
              <Link
                key={q.title}
                href={q.href}
                className="flex items-center gap-2.5 rounded-[10px] border px-2.5 py-2 text-navy no-underline transition-shadow hover:text-navy hover:shadow-sm"
                style={{ background: bg, borderColor: bd }}
              >
                <span aria-hidden="true" className="size-2 flex-none rounded-full" style={{ background: dot }} />
                <span className="flex min-w-0 flex-1 flex-col gap-px">
                  <b className="text-[13px]">{q.title}</b>
                  <span className="text-xs text-slate-600">{q.note}</span>
                </span>
                <span className="whitespace-nowrap text-xs font-bold" style={{ color: dueFg }}>
                  {q.due}
                </span>
              </Link>
            );
          })}
          <span className="text-[11px] text-slate-500">Every override is audit-logged. Overrides need a Super Admin’s approval.</span>
        </section>
      </div>

      {/* 5 · Funnel + monthly deliveries */}
      <div className="flex flex-wrap gap-4">
        <BuyerFunnel steps={FUNNEL} />
        <DeliveriesChart data={MONTHLY_DELIVERIES} />
      </div>

      {/* 6 · Donuts */}
      <div className="flex flex-wrap gap-4">
        {DONUTS.map((d) => (
          <Donut key={d.title} {...d} />
        ))}
      </div>

      {/* 7 · Dealer performance */}
      <section aria-label="Dealer performance" className="relative overflow-x-auto rounded-[14px] bg-white">
        <div className="flex items-baseline justify-between gap-3 px-4 pb-2.5 pt-[18px] sm:px-[22px]">
          <h2 className="m-0 text-[17px] font-bold">Dealer performance · this month</h2>
          <Link href={ADMIN.dealers} className="whitespace-nowrap text-[13px] font-semibold text-navy hover:text-brand-dark">
            All dealers →
          </Link>
        </div>
        <table className="w-full min-w-[860px] border-collapse text-sm">
          <thead>
            <tr className="bg-slate-100 text-left">
              <th scope="col" className="px-[22px] py-2.5">
                Dealer
              </th>
              <th scope="col" className="px-3 py-2.5 text-right">
                Offers chosen
              </th>
              <th scope="col" className="px-3 py-2.5 text-right">
                Bookings
              </th>
              <th scope="col" className="px-3 py-2.5 text-right">
                Delivered
              </th>
              <th scope="col" className="px-3 py-2.5">
                Stock reply
              </th>
              <th scope="col" className="px-3 py-2.5">
                On-time
              </th>
              <th scope="col" className="py-2.5 pl-3 pr-[22px]">
                Rating
              </th>
            </tr>
          </thead>
          <tbody>
            {DEALER_PERFORMANCE.map((r) => {
              const [otBg, otFg] = onTimeColours(r.ot);
              return (
                <tr key={r.name} className="border-t border-slate-200">
                  <td className="px-[22px] py-3">
                    <b>{r.name}</b>
                    <br />
                    <span className="text-xs text-slate-600">{r.addr}</span>
                  </td>
                  <td className="p-3 text-right">{r.chosen}</td>
                  <td className="p-3 text-right">{r.booked}</td>
                  <td className="p-3 text-right">{r.del}</td>
                  <td className="p-3">{r.reply}</td>
                  <td className="p-3">
                    <span className="rounded-md px-2 py-[3px] text-xs font-bold" style={{ background: otBg, color: otFg }}>
                      {r.ot}%
                    </span>
                  </td>
                  <td className="py-3 pl-3 pr-[22px] font-bold text-star-edge">
                    ★ <span className="text-navy">{r.rating}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>
    </AdminMain>
  );
}
