"use client";

/*
 * Bookings, payments & refunds (A5).
 *
 *   1. Seven pipeline tiles (counts per stage).
 *   2. Close-out verification — check fee + invoice + handover photo, then
 *      "Approve & close booking" or "Ask dealer to re-upload" (with a reason).
 *   3. Refund tracker table.
 *   4. All bookings table with a state filter.
 *
 * Everything is local state over mock data; buttons that would call the
 * payments API (Track refund, Escalate, Offset vs fees) show a toast.
 */

import { useState } from "react";
import { useToast } from "@/app/components/AppProviders";
import { AdminMain, abtn, inr } from "@/app/components/admin/ui";
import { Pagination } from "@/app/components/admin/Pagination";
import {
  BOOKINGS,
  BOOKINGS_TOTAL,
  BOOKING_FILTERS,
  BOOKING_PIPELINE,
  BOOKING_STATE_TONES,
  CLOSED_THIS_MONTH,
  CLOSE_OUTS,
  REFUNDS,
  REFUNDS_TOTAL,
  REUPLOAD_REASONS,
} from "@/app/data/admin";

export function BookingsView() {
  const toast = useToast();
  const [done, setDone] = useState({}); // { "BK-10307": "ok" | "redo" }
  const [reason, setReason] = useState({}); // re-upload reason per booking
  const [filter, setFilter] = useState(BOOKING_FILTERS[0]);

  const waiting = CLOSE_OUTS.filter((q) => !done[q.id]).length;
  const closed = CLOSED_THIS_MONTH + CLOSE_OUTS.filter((q) => done[q.id] === "ok").length;
  const counts = { closeOut: waiting, closed };
  const bookings = filter === BOOKING_FILTERS[0] ? BOOKINGS : BOOKINGS.filter((b) => b.filter === filter);

  return (
    <AdminMain gap={20}>
      <h1 className="m-0 font-display text-[26px] font-bold leading-tight sm:text-[30px]">Bookings, payments &amp; refunds</h1>

      {/* 1 · Pipeline */}
      <section aria-label="Booking pipeline" className="grid grid-cols-[repeat(auto-fit,minmax(130px,1fr))] gap-2.5">
        {BOOKING_PIPELINE.map((t) => (
          <div key={t.label} className="flex flex-col gap-1 rounded-[14px] border-t-4 bg-white px-4 py-3.5" style={{ borderTopColor: t.edge }}>
            <span className="text-xs font-bold text-slate-600">{t.label}</span>
            <b className="font-display text-[26px] leading-tight">{typeof t.count === "string" ? counts[t.count] : t.count}</b>
            <span className="text-xs font-semibold" style={{ color: t.noteFg || "#475569" }}>
              {t.note}
            </span>
          </div>
        ))}
      </section>

      {/* 2 · Close-out verification */}
      <section aria-label="Close-out verification" className="flex flex-col gap-3.5 rounded-[14px] border-2 border-navy bg-white px-4 py-5 sm:px-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2.5">
          <h2 className="m-0 text-lg font-bold">Close-out verification ({waiting})</h2>
          <span className="text-[13px] text-slate-600">Delivered bookings: check platform fee, customer invoice and handover photo, then close the booking.</span>
        </div>
        {CLOSE_OUTS.length === 0 && <div className="rounded-[10px] bg-slate-50 p-5 text-center text-slate-600">No close-outs waiting.</div>}
        {CLOSE_OUTS.map((q) => (
          <CloseOutCard
            key={q.id}
            q={q}
            state={done[q.id]}
            reason={reason[q.id] || REUPLOAD_REASONS[0]}
            onReason={(r) => setReason((s) => ({ ...s, [q.id]: r }))}
            onApprove={() => {
              setDone((s) => ({ ...s, [q.id]: "ok" }));
              toast(`${q.id} closed. Platform fee ${q.fee} recorded.`);
            }}
            onReject={() => {
              setDone((s) => ({ ...s, [q.id]: "redo" }));
              toast(`Re-upload asked from the dealer for ${q.id}.`);
            }}
            onFile={(name) => toast(`Opening ${name} (preview available once files come from the server).`)}
          />
        ))}
      </section>

      {/* 3 · Refund tracker */}
      <section className="relative overflow-x-auto rounded-[14px] bg-white">
        <h2 className="m-0 px-4 pb-3 pt-5 text-lg font-bold sm:px-6">Refund tracker</h2>
        <table className="w-full min-w-[820px] border-collapse text-sm">
          <thead>
            <tr className="bg-slate-100 text-left">
              <th scope="col" className="px-6 py-3">
                Booking
              </th>
              <th scope="col" className="p-3">
                Reason
              </th>
              <th scope="col" className="p-3 text-right">
                Amount
              </th>
              <th scope="col" className="p-3">
                Dealer
              </th>
              <th scope="col" className="p-3">
                Due by
              </th>
              <th scope="col" className="p-3">
                Razorpay refund
              </th>
              <th scope="col" className="px-6 py-3">
                <span className="sr-only">Action</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {REFUNDS.map((r) => (
              <tr key={r.id} className={r.late ? "border-t border-red-200 bg-red-50" : "border-t border-slate-200"}>
                <td className="px-6 py-3.5 font-semibold">{r.id}</td>
                <td className="px-3 py-3.5">{r.reason}</td>
                <td className="px-3 py-3.5 text-right font-semibold">{inr(r.amount)}</td>
                <td className="px-3 py-3.5">{r.dealer}</td>
                <td className="px-3 py-3.5">{r.late ? <span className="font-bold text-red-700">{r.due}</span> : r.due}</td>
                <td className="px-3 py-3.5">{r.razorpayBold ? <span className="font-semibold">{r.razorpay}</span> : r.razorpay}</td>
                <td className="px-6 py-3.5">
                  <div className="flex gap-1.5">
                    {r.actions.map((a) => (
                      <button
                        key={a.label}
                        type="button"
                        onClick={() => toast(`${a.label} · ${r.id}: request recorded in the audit log.`)}
                        className={`min-h-9 cursor-pointer whitespace-nowrap rounded-lg px-3 text-[13px] font-semibold ${
                          a.style === "navy" ? "border-0 bg-navy text-white hover:bg-navy-raised" : "border border-slate-300 bg-white text-navy hover:border-navy"
                        }`}
                      >
                        {a.label}
                      </button>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <Pagination total={REFUNDS_TOTAL} noun="refund cases" perPage={5} perPageOptions={[5, 10, 25, 50]} maxButtons={4} className="mt-1 px-4 pb-4 sm:px-6" />
      </section>

      {/* 4 · All bookings */}
      <section className="relative overflow-x-auto rounded-[14px] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-2.5 px-4 pb-3 pt-5 sm:px-6">
          <h2 className="m-0 text-lg font-bold">All bookings</h2>
          <select
            aria-label="Filter bookings"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="h-10 cursor-pointer rounded-lg border border-slate-300 bg-white px-2.5 text-[13px] font-medium text-navy"
          >
            {BOOKING_FILTERS.map((f) => (
              <option key={f}>{f}</option>
            ))}
          </select>
        </div>
        <table className="w-full min-w-[940px] border-collapse text-sm">
          <thead>
            <tr className="bg-navy text-left text-white">
              <th scope="col" className="px-6 py-3 font-semibold">
                Booking
              </th>
              <th scope="col" className="p-3 font-semibold">
                Buyer → Dealer
              </th>
              <th scope="col" className="p-3 font-semibold">
                Car
              </th>
              <th scope="col" className="p-3 text-right font-semibold">
                Booking amt (set by dealer)
              </th>
              <th scope="col" className="p-3 font-semibold">
                Payment
              </th>
              <th scope="col" className="p-3 font-semibold">
                State
              </th>
              <th scope="col" className="px-6 py-3 font-semibold">
                Delivery
              </th>
            </tr>
          </thead>
          <tbody>
            {bookings.length === 0 && (
              <tr className="border-t border-slate-200">
                <td colSpan={7} className="px-6 py-6 text-center text-slate-600">
                  No bookings in this state on this page.
                </td>
              </tr>
            )}
            {bookings.map((b, i) => {
              const [bg, fg] = BOOKING_STATE_TONES[b.stateTone];
              // The design shades rows 2 and 5 (index 1 and 4).
              const shaded = i % 3 === 1;
              return (
                <tr key={b.id} className={`border-t border-slate-200 ${shaded ? "bg-slate-50" : ""}`}>
                  <td className="px-6 py-3.5 font-semibold">
                    {b.id}
                    {b.idNote && (
                      <>
                        <br />
                        <span className="text-xs font-medium text-slate-600">{b.idNote}</span>
                      </>
                    )}
                  </td>
                  <td className="px-3 py-3.5">
                    {b.buyer} → {b.dealer}
                  </td>
                  <td className="px-3 py-3.5">{b.car}</td>
                  <td className="px-3 py-3.5 text-right">{inr(b.book)}</td>
                  <td className="px-3 py-3.5">{b.payment}</td>
                  <td className="px-3 py-3.5">
                    <span className="rounded-md px-2 py-1 text-xs font-bold" style={{ background: bg, color: fg }}>
                      {b.state}
                    </span>
                  </td>
                  <td className="px-6 py-3.5">{b.delivery}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <Pagination total={BOOKINGS_TOTAL} noun="bookings" perPage={10} perPageOptions={[10, 25, 50]} maxButtons={3} className="mt-1 px-4 pb-4 sm:px-6" />
      </section>

      <p className="m-0 text-[13px] text-slate-600">
        CARNEX collects booking money via Razorpay and holds it for 24 hours. If the buyer cancels in that window it’s refunded in full; otherwise it’s released to the dealer and becomes non-refundable.
      </p>
    </AdminMain>
  );
}

/* Small handover-photo thumbnail (person + car), from the design. */
function HandoverThumb() {
  return (
    <svg width="72" height="54" viewBox="0 0 72 54" role="img" aria-label="Handover photo thumbnail" className="flex-none">
      <rect width="72" height="54" rx="6" fill="#CBD5E1" />
      <rect x="22" y="26" width="44" height="16" rx="5" fill="#0B192C" />
      <rect x="28" y="20" width="28" height="10" rx="4" fill="#0B192C" />
      <circle cx="30" cy="43" r="4" fill="#475569" />
      <circle cx="58" cy="43" r="4" fill="#475569" />
      <circle cx="13" cy="20" r="5" fill="#FF8A4C" />
      <rect x="8" y="26" width="10" height="18" rx="4" fill="#FF8A4C" />
    </svg>
  );
}

/* One delivered booking waiting for close-out. */
function CloseOutCard({ q, state, reason, onReason, onApprove, onReject, onFile }) {
  const chip =
    state === "ok"
      ? ["✓ Closed", "#DBEAFE", "#1E3A8A"]
      : state === "redo"
        ? [`Re-upload asked · ${reason}`, "#FEF2F2", "#991B1B"]
        : ["Waiting for check", "#FFF7ED", "#9A3412"];
  const fileLink = "cursor-pointer border-0 bg-transparent p-0 text-left font-bold text-navy underline hover:text-brand-dark";

  return (
    <article className="flex flex-col gap-3 rounded-xl border border-slate-200 p-4">
      <div className="flex flex-wrap justify-between gap-2">
        <div className="flex min-w-0 flex-col gap-0.5">
          <b className="text-base">
            {q.id} · {q.car}
          </b>
          <span className="text-[13px] text-slate-600">
            {q.buyer} → {q.dealer} · delivered {q.del} · submitted {q.sub}
          </span>
        </div>
        <span className="self-start rounded-full px-2.5 py-[5px] text-xs font-bold" style={{ background: chip[1], color: chip[2] }}>
          {chip[0]}
        </span>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-2.5">
        <div className="flex flex-col gap-1 rounded-[10px] bg-slate-50 p-3">
          <span className="text-[11px] font-bold tracking-[1px] text-slate-600">PLATFORM FEE</span>
          <b>{q.fee} · paid</b>
          <span className="text-xs text-slate-600">{q.feeRef} · matched in Razorpay</span>
        </div>
        <div className="flex flex-col gap-1 rounded-[10px] bg-slate-50 p-3">
          <span className="text-[11px] font-bold tracking-[1px] text-slate-600">CUSTOMER INVOICE</span>
          <button type="button" onClick={() => onFile(q.inv)} className={fileLink}>
            {q.inv}
          </button>
          <span className="text-xs text-slate-600">
            Invoice {q.invAmt} · offer {q.quote}
          </span>
        </div>
        <div className="flex items-center gap-2.5 rounded-[10px] bg-slate-50 p-3">
          <HandoverThumb />
          <div className="flex min-w-0 flex-col gap-1">
            <span className="text-[11px] font-bold tracking-[1px] text-slate-600">HANDOVER PHOTO</span>
            <button type="button" onClick={() => onFile(q.photo)} className={`${fileLink} text-[13px]`}>
              {q.photo}
            </button>
          </div>
        </div>
      </div>

      <ul aria-label="Checks" className="m-0 flex list-none flex-wrap gap-2 p-0">
        {q.checks.map((c) => (
          <li key={c.t} className="rounded-lg px-2.5 py-1.5 text-xs font-semibold" style={{ background: c.ok ? "#DBEAFE" : "#FEF2F2", color: c.ok ? "#1E3A8A" : "#991B1B" }}>
            {c.t}
          </li>
        ))}
      </ul>

      {!state && (
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={onApprove} className={`${abtn.navy} min-h-[42px] px-4`}>
            Approve &amp; close booking
          </button>
          <select
            aria-label="Re-upload reason"
            value={reason}
            onChange={(e) => onReason(e.target.value)}
            className="h-[42px] max-w-full cursor-pointer rounded-[10px] border border-slate-300 bg-white px-2.5 text-sm font-medium text-navy"
          >
            {REUPLOAD_REASONS.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
          <button type="button" onClick={onReject} className={`${abtn.danger} min-h-[42px] px-4 !font-bold`}>
            Ask dealer to re-upload
          </button>
        </div>
      )}
    </article>
  );
}
