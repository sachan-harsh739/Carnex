"use client";

/*
 * FeesView — Fees & statements (D5).
 *
 * State kept here:
 *   mode   – Day / Week / Month / Year
 *   off    – how many periods back (‹ goes back, › forward up to "now")
 *   status – the Status dropdown filter
 *   page   – pagination (8 deals per page)
 *
 * The totals (fees, GST, invoiced sales) are worked out from the deals in
 * the selected period. API-ready: later the server can return the filtered
 * page and totals for the same four values.
 */

import { useState } from "react";
import { CarArt } from "@/app/components/CarArt";
import { useToast } from "@/app/components/AppProviders";
import { FEES_PER_PAGE, FEES_TODAY, FEE_BY_SEGMENT, FEE_DEALS, FEE_NOTES, FEE_PERIODS, FEE_STATUS, FEE_STATUS_OPTIONS, GST_RATE } from "@/app/data/dealer/fees";
import { DealerHeading, DealerMain, StatTile, dbtn, inr } from "../ui";
import { periodRange, shortDate } from "./period";

/* Tiny orange "person" drawn over the handover photo thumbnail (from the design). */
function PersonMark() {
  return (
    <span aria-hidden="true" className="absolute bottom-1 left-1.5 flex h-[22px] w-3.5 flex-col items-center gap-px">
      <span className="size-[9px] rounded-full bg-brand-soft" />
      <span className="h-3 w-3.5 rounded-[5px_5px_2px_2px] bg-brand-soft" />
    </span>
  );
}

export function FeesView() {
  const toast = useToast();
  const [mode, setMode] = useState("month");
  const [off, setOff] = useState(0);
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);

  const { from, to, label } = periodRange(mode, off, FEES_TODAY);
  const inPeriod = FEE_DEALS.filter((d) => d.paid >= from && d.paid < to).sort((x, y) => y.paid - x.paid);
  const list = inPeriod.filter((d) => status === "all" || d.s === status);

  const pages = Math.max(1, Math.ceil(list.length / FEES_PER_PAGE));
  const cur = Math.min(page, pages);
  const rows = list.slice((cur - 1) * FEES_PER_PAGE, cur * FEES_PER_PAGE);

  const base = list.reduce((t, d) => t + FEE_BY_SEGMENT[d.seg], 0);
  const atEnd = off >= 0; // can't go into the future

  // Links in the table open documents that don't exist yet — say so with a toast.
  const demoDoc = (what) => (e) => {
    e.preventDefault();
    toast(`${what} opens here once documents are connected (demo).`);
  };

  return (
    <DealerMain gap={20}>
      <DealerHeading title="Fees & statements" sub="Every deal you closed through CARNEX: customer invoice, handover photo and the platform fee you paid.">
        <div className="flex flex-wrap items-center gap-3.5">
          <a href="#" onClick={demoDoc("Your signed fee schedule")} className="text-sm font-semibold text-navy hover:text-brand-dark">
            Fee schedule (signed agreement)
          </a>
          <button type="button" onClick={() => toast(`Statement for ${label} prepared (demo — no file is created).`)} className={`${dbtn.outline} min-h-[42px] px-4`}>
            Download statement
          </button>
        </div>
      </DealerHeading>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[14px] bg-white px-4 py-3.5">
        <div role="tablist" aria-label="Period" className="flex gap-1 rounded-[10px] bg-slate-100 p-1">
          {FEE_PERIODS.map((m) => (
            <button
              key={m.id}
              type="button"
              role="tab"
              aria-selected={mode === m.id}
              onClick={() => {
                setMode(m.id);
                setOff(0);
                setPage(1);
              }}
              className={`min-h-[38px] cursor-pointer rounded-lg border-0 px-3 text-sm font-semibold sm:px-4 ${mode === m.id ? "bg-navy text-white" : "bg-transparent text-navy hover:bg-white"}`}
            >
              {m.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setOff(off - 1);
              setPage(1);
            }}
            aria-label="Previous period"
            className="size-10 cursor-pointer rounded-[10px] border border-slate-300 bg-white text-lg text-navy hover:border-navy"
          >
            ‹
          </button>
          <b className="min-w-0 text-center text-[15px] sm:min-w-[220px]" aria-live="polite">
            {label}
          </b>
          <button
            type="button"
            onClick={() => {
              if (!atEnd) {
                setOff(off + 1);
                setPage(1);
              }
            }}
            aria-label="Next period"
            aria-disabled={atEnd}
            className={`size-10 rounded-[10px] border border-slate-300 bg-white text-lg ${atEnd ? "cursor-not-allowed text-slate-300" : "cursor-pointer text-navy hover:border-navy"}`}
          >
            ›
          </button>
        </div>
        <label className="flex items-center gap-2 text-[13px] font-semibold text-slate-600">
          Status
          <select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setPage(1);
            }}
            className="h-10 rounded-lg border border-slate-300 bg-white px-2.5 text-sm font-semibold text-navy"
          >
            {FEE_STATUS_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-3.5">
        <StatTile variant="navy" label="Total platform fees paid" value={inr(base * (1 + GST_RATE))} note={`${label} · incl. GST`} size={30} className="!px-5 !py-[18px]" />
        <StatTile
          label="Deals closed"
          value={list.length}
          note={`${list.filter((d) => d.s === "ok").length} verified · ${list.filter((d) => d.s !== "ok").length} in review`}
          size={30}
          className="!px-5 !py-[18px]"
        />
        <StatTile label="Fee before GST" value={inr(base)} note={`GST 18% · ${inr(base * GST_RATE)}`} size={30} className="!px-5 !py-[18px]" />
        <StatTile label="Car sales invoiced" value={inr(list.reduce((t, d) => t + d.sale, 0))} note="Sum of customer invoices" size={30} className="!px-5 !py-[18px]" />
      </div>

      <section className="relative overflow-x-auto rounded-[14px] bg-white">
        <h2 className="m-0 px-4 pb-3 pt-5 text-lg font-bold sm:px-6">Deals, invoices &amp; fees · {label}</h2>
        {list.length === 0 && <div className="mx-4 mb-6 rounded-[10px] bg-slate-50 p-7 text-center text-slate-600 sm:mx-6">No deals closed in this period.</div>}
        <table className="w-full min-w-[980px] border-collapse text-sm">
          <thead>
            <tr className="bg-slate-100 text-left">
              <th scope="col" className="px-6 py-3">
                Booking
              </th>
              <th scope="col" className="p-3">
                Car · buyer
              </th>
              <th scope="col" className="p-3">
                Handover photo
              </th>
              <th scope="col" className="p-3">
                Customer invoice
              </th>
              <th scope="col" className="p-3 text-right">
                Platform fee
              </th>
              <th scope="col" className="p-3">
                Fee paid
              </th>
              <th scope="col" className="py-3 pl-3 pr-6">
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((d) => {
              const fee = FEE_BY_SEGMENT[d.seg];
              const st = FEE_STATUS[d.s];
              const num = d.bk.slice(3);
              return (
                <tr key={d.bk} className="border-t border-slate-200">
                  <td className="px-6 py-3 font-bold">
                    {d.bk}
                    <br />
                    <span className="text-xs font-medium text-slate-600">Delivered {shortDate(d.del)}</span>
                  </td>
                  <td className="p-3">
                    {d.car}
                    <br />
                    <span className="text-xs text-slate-600">{d.buyer}</span>
                  </td>
                  <td className="p-3">
                    <a
                      href="#"
                      onClick={demoDoc(`Handover photo for ${d.bk}`)}
                      aria-label={`Open handover photo for ${d.bk}`}
                      className="relative block w-24 overflow-hidden rounded-lg bg-slate-200 pt-0.5 no-underline"
                    >
                      <CarArt shape={d.seg} view="front34" color={d.color} bg="#E2E8F0" decorative />
                      <PersonMark />
                    </a>
                  </td>
                  <td className="p-3">
                    <a href="#" onClick={demoDoc(`Invoice INV-${num}`)} className="font-semibold text-navy hover:text-brand-dark">
                      INV-{num}.pdf
                    </a>
                    <br />
                    <span className="text-xs text-slate-600">Invoice {inr(d.sale)}</span>
                  </td>
                  <td className="p-3 text-right font-bold">
                    {inr(fee * (1 + GST_RATE))}
                    <br />
                    <span className="text-xs font-medium text-slate-600">{inr(fee)} + GST</span>
                  </td>
                  <td className="p-3">
                    {shortDate(d.paid)} {d.paid.getFullYear()}
                    <br />
                    <span className="text-xs text-slate-600">Razorpay pay_{num}QX</span>
                  </td>
                  <td className="py-3 pl-3 pr-6">
                    <span className="whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-bold" style={{ background: st.bg, color: st.fg }}>
                      {st.label}
                    </span>
                    <br />
                    <a href="#" onClick={demoDoc(`Fee receipt for ${d.bk}`)} className="text-xs font-semibold text-navy hover:text-brand-dark">
                      Fee receipt
                    </a>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <nav aria-label="Pagination" className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 px-4 pb-[18px] pt-3.5 sm:px-6">
          <span className="text-[13px] text-slate-600">
            Showing{" "}
            <b className="text-navy">
              {list.length ? (cur - 1) * FEES_PER_PAGE + 1 : 0}–{Math.min(cur * FEES_PER_PAGE, list.length)}
            </b>{" "}
            of {list.length} deals
          </span>
          <div className="flex items-center gap-1.5">
            <button type="button" onClick={() => setPage(Math.max(1, cur - 1))} disabled={cur === 1} className={`${dbtn.ghost} min-h-9 !rounded-lg px-3 text-[13px] disabled:opacity-50`}>
              ‹ Prev
            </button>
            <b className="px-2 text-[13px]">
              Page {cur} of {pages}
            </b>
            <button type="button" onClick={() => setPage(Math.min(pages, cur + 1))} disabled={cur === pages} className={`${dbtn.ghost} min-h-9 !rounded-lg px-3 text-[13px] disabled:opacity-50`}>
              Next ›
            </button>
          </div>
        </nav>
      </section>

      <section className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-[18px] rounded-[14px] bg-white px-4 py-5 text-sm leading-normal sm:px-6">
        {FEE_NOTES.map((n) => (
          <div key={n.title} className="flex flex-col gap-1">
            <b>{n.title}</b>
            <span className="text-slate-600">{n.text}</span>
          </div>
        ))}
      </section>
    </DealerMain>
  );
}
