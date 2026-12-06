"use client";

/*
 * Stock checks & requests (A4).
 *
 * The flow: buyer chooses an offer → dealer confirms stock in 24h → buyer
 * pays the booking amount in 48h → it becomes a booking.
 *
 * Interactions (all local state, mock data):
 *   - Pipeline steps + "Dropped off" chips filter the list (click again = all).
 *   - Search box, sort select, date select.
 *   - Each card's button: "Nudge dealer" → Dealers, "Open booking" → Bookings,
 *     "Send reminder" → shows a toast (no SMS is really sent).
 */

import Link from "next/link";
import { useMemo, useState } from "react";
import { useToast } from "@/app/components/AppProviders";
import { AdminHeading, AdminMain, SearchBox, abtn, aselect, inr } from "@/app/components/admin/ui";
import { Pagination } from "@/app/components/admin/Pagination";
import {
  DROP_CATEGORIES,
  PIPELINE_STAGES,
  REQUESTS,
  REQUESTS_TOTAL_PAGES,
  REQUEST_CATEGORIES as C,
  REQUEST_SORTS,
  REQUEST_STEP_DONE,
  REQUEST_STEP_LABELS,
} from "@/app/data/admin";

const isLive = (r) => r.cat === "open" || r.cat === "pay";

/* Sort functions for the "Sort" select. */
const SORT = {
  // Live requests first; among live ones least time left on top, the rest newest first.
  urgent: (a, b) => isLive(b) - isLive(a) || (isLive(a) ? a.hrs - b.hrs : a.age - b.age),
  newest: (a, b) => a.age - b.age,
  amount: (a, b) => b.book - a.book,
};

export function RequestsView() {
  const toast = useToast();
  const [cat, setCat] = useState("all");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("urgent");
  const [range, setRange] = useState("30");

  // Requests that match the search (counts in the pipeline use this list).
  const match = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return REQUESTS;
    return REQUESTS.filter((r) =>
      [r.id, r.buyer.name, r.buyer.phone, r.buyer.area, r.car, r.dealer].join(" ").toLowerCase().includes(s)
    );
  }, [q]);
  const count = (k) => match.filter((r) => r.cat === k).length;
  const rows = match.filter((r) => cat === "all" || r.cat === cat).sort(SORT[sort]);

  // Clicking the selected stage again goes back to "All requests".
  const pick = (id) => setCat((c) => (c === id ? "all" : id));

  return (
    <AdminMain gap={18}>
      <AdminHeading title="Stock checks & requests" sub="Buyer chooses an offer → dealer confirms stock in 24h → buyer pays booking amount in 48h.">
        <button
          type="button"
          onClick={() => toast(`Exporting ${rows.length} requests as CSV…`)}
          className={`${abtn.ghost} min-h-10 rounded-lg px-3.5 !text-[13px]`}
        >
          Export CSV
        </button>
      </AdminHeading>

      {/* Pipeline */}
      <section aria-label="Request pipeline" className="flex flex-col gap-3 rounded-2xl bg-white p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <b className="text-[15px]">Pipeline · click a stage to filter</b>
          <button
            type="button"
            onClick={() => setCat("all")}
            aria-pressed={cat === "all"}
            className={`min-h-[34px] cursor-pointer rounded-lg border border-slate-300 px-3 text-[13px] font-semibold ${
              cat === "all" ? "bg-navy text-white" : "bg-white text-navy hover:border-navy"
            }`}
          >
            All requests ({match.length})
          </button>
        </div>

        {/* 3 steps with arrows between (stacked with ↓ on phones). */}
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_24px_1fr_24px_1fr] sm:gap-0">
          {PIPELINE_STAGES.map((s, i) => {
            const on = cat === s.id;
            const paid = s.id === "paid";
            return (
              <div key={s.id} className="contents">
                {i > 0 && (
                  <span aria-hidden="true" className="self-center text-center text-xl text-slate-400">
                    <span className="sm:hidden">↓</span>
                    <span className="hidden sm:inline">→</span>
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => pick(s.id)}
                  aria-pressed={on}
                  className="flex cursor-pointer flex-col gap-1 rounded-xl border-2 px-3.5 py-3 text-left text-navy transition-colors hover:border-slate-400"
                  style={{ borderColor: on ? "#0B192C" : "#E2E8F0", background: on ? "#F8FAFC" : "#FFFFFF" }}
                >
                  <span className="flex items-center justify-between">
                    <span className="text-xs font-bold" style={{ color: paid ? "#1E3A8A" : "#C24100" }}>
                      STEP {s.step}
                    </span>
                    <span aria-hidden="true" className="size-2.5 rounded-full" style={{ background: paid ? "#2563EB" : "#FF5500" }} />
                  </span>
                  <b className="font-display text-[28px] leading-tight">{count(s.id)}</b>
                  <span className="text-sm font-semibold">{C[s.id][0]}</span>
                  <span className="text-xs text-slate-600">{s.note}</span>
                </button>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-slate-600">DROPPED OFF</span>
          {DROP_CATEGORIES.map((id) => {
            const on = cat === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => pick(id)}
                aria-pressed={on}
                className="min-h-9 cursor-pointer rounded-full border px-3 text-[13px] font-semibold"
                style={{ background: on ? "#0B192C" : C[id][2], color: on ? "#FFFFFF" : C[id][3], borderColor: on ? "#0B192C" : "transparent" }}
              >
                {C[id][0]} · {count(id)}
              </button>
            );
          })}
        </div>
      </section>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2.5">
        <SearchBox label="Search" placeholder="Request ID, buyer, phone, model, dealer" value={q} onChange={setQ} className="flex-[1_1_280px]" />
        <label className="flex items-center gap-2 text-[13px] font-semibold text-slate-600">
          Sort
          <select value={sort} onChange={(e) => setSort(e.target.value)} className={aselect}>
            {REQUEST_SORTS.map((o) => (
              <option key={o.v} value={o.v}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
        <select aria-label="Date" value={range} onChange={(e) => setRange(e.target.value)} className={aselect}>
          <option value="30">Last 30 days</option>
          <option value="7">Last 7 days</option>
        </select>
      </div>

      <div className="flex flex-wrap items-baseline justify-between gap-2 px-1">
        <b className="text-base">
          {cat === "all" ? "All requests" : C[cat][0]} · {rows.length}
        </b>
        <span className="text-[13px] text-slate-600">{cat === "all" ? "Live requests first, least time left on top" : C[cat][1]}</span>
      </div>

      {/* Request cards */}
      <section aria-label="Requests" className="flex flex-col gap-2.5">
        {rows.length === 0 && <div className="rounded-[14px] bg-white p-7 text-center text-slate-600">No requests here.</div>}
        {rows.map((r) => (
          <RequestCard key={r.id} r={r} onRemind={() => toast(`Reminder sent to ${r.buyer.name} to pay ${inr(r.book)} for ${r.id}.`)} />
        ))}
      </section>

      <Pagination total={match.length} noun="requests" shownOverride={rows.length} pageCount={REQUESTS_TOTAL_PAGES} maxButtons={2} />

      <p className="m-0 text-[13px] text-slate-600">
        Admins see full buyer and dealer names, phone numbers and addresses; every view is written to the audit log. Average dealer reply this week: 2h 10m.
      </p>
    </AdminMain>
  );
}

/* One request card: ID + status, buyer / car & offer / booking amount, progress + timer + action. */
function RequestCard({ r, onRemind }) {
  const live = isLive(r);
  const failed = r.cat === "na" || r.cat === "missed" || r.cat === "exp";
  const done = REQUEST_STEP_DONE[r.cat];
  const win = r.cat === "open" ? 24 : 48; // hours the current step allows
  const urgent = live && r.hrs <= 10;
  const edge = urgent ? "#B91C1C" : live ? "#FF5500" : r.cat === "paid" ? "#2563EB" : "#CBD5E1";
  const isAction = r.href.startsWith("#"); // "Send reminder" — a button, not a link
  const btnStyle = { background: urgent ? "#FF5500" : "#0B192C", color: urgent ? "#0B192C" : "#FFFFFF" };
  const btnClass = "inline-flex min-h-[38px] cursor-pointer items-center rounded-[10px] border-0 px-3.5 text-[13px] font-bold no-underline hover:opacity-90";

  return (
    <article className="flex flex-col gap-3 rounded-[14px] border border-l-[5px] border-slate-200 bg-white px-4 py-3.5 sm:px-[18px]" style={{ borderLeftColor: edge }}>
      <div className="flex flex-wrap items-center gap-2.5">
        <b className="font-display text-base">{r.id}</b>
        <span className="text-xs text-slate-500">{r.date}</span>
        <span className="rounded-md px-2 py-[3px] text-xs font-bold" style={{ background: C[r.cat][2], color: C[r.cat][3] }}>
          {C[r.cat][0]}
        </span>
        <span className="flex-1" />
        <span className="text-[13px] font-bold" style={{ color: urgent ? "#B91C1C" : "#475569" }}>
          {r.extra}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1.2fr_1.4fr_0.6fr] sm:gap-4">
        <div className="flex min-w-0 flex-col gap-0.5">
          <span className="text-[11px] font-bold tracking-[0.5px] text-slate-500">BUYER</span>
          <b className="text-[15px]">{r.buyer.name}</b>
          <span className="text-xs text-slate-600">
            {r.buyer.phone} · {r.buyer.area}
          </span>
        </div>
        <div className="flex min-w-0 flex-col gap-0.5">
          <span className="text-[11px] font-bold tracking-[0.5px] text-slate-500">CAR &amp; CHOSEN OFFER</span>
          <b className="text-[15px]">{r.car}</b>
          <span className="text-xs text-slate-600">
            {r.dealer} · <b className="text-navy">{inr(r.price)}</b>
          </span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="text-[11px] font-bold tracking-[0.5px] text-slate-500">BOOKING AMT</span>
          <b className="text-[15px]">{inr(r.book)}</b>
          <span className="text-xs text-slate-600">set by dealer</span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3.5 border-t border-slate-200 pt-2.5">
        <ol aria-label="Progress" className="m-0 flex min-w-0 flex-[1_1_380px] list-none flex-wrap items-center gap-1.5 p-0">
          {REQUEST_STEP_LABELS.map((label, i) => {
            const isDone = i < done;
            const isFail = failed && i === done;
            return (
              <li
                key={label}
                className="flex items-center gap-1.5 text-xs font-semibold"
                style={{ color: isDone ? "#0B192C" : isFail ? "#991B1B" : "#64748B" }}
              >
                <span
                  aria-hidden="true"
                  className="inline-flex size-[18px] items-center justify-center rounded-full text-[11px] text-white"
                  style={{ background: isDone ? "#2563EB" : isFail ? "#B91C1C" : "#CBD5E1" }}
                >
                  {isDone ? "✓" : isFail ? "✕" : i + 1}
                </span>
                {label}
                {i < 3 && <span aria-hidden="true" className="inline-block h-0.5 w-[22px] bg-slate-200" />}
              </li>
            );
          })}
        </ol>

        {live && (
          <span className="flex items-center gap-2 text-xs text-slate-600">
            <span aria-hidden="true" className="flex h-1.5 w-[120px] rounded-md bg-slate-200">
              <span className="rounded-md" style={{ width: Math.round((r.hrs / win) * 100) + "%", background: urgent ? "#B91C1C" : "#FF5500" }} />
            </span>
            {r.hrs}h of {win}h left
          </span>
        )}

        {r.next && r.href && !isAction && (
          <Link href={r.href} className={btnClass} style={btnStyle}>
            {r.next}
          </Link>
        )}
        {r.next && isAction && (
          <button type="button" onClick={onRemind} className={btnClass} style={btnStyle}>
            {r.next}
          </button>
        )}
        {r.next && !r.href && <span className="text-xs text-slate-600">{r.next}</span>}
      </div>
    </article>
  );
}
