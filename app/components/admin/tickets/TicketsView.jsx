"use client";

/*
 * Support tickets (A3) — grouped by customer, most urgent customer first.
 *
 * Ranking: Urgent → High → Medium → Low; then overdue first, then nearest
 * SLA. Customers with no active tickets go to the end.
 *
 * Click a customer to open their tickets in a drawer (Active / Waiting on
 * dealer / Closed / All). Expand a ticket to read the thread and reply,
 * resolve, raise priority, escalate, or open the linked booking.
 */

import Link from "next/link";
import { useMemo, useState } from "react";
import { useToast } from "@/app/components/AppProviders";
import { AdminMain, SearchBox, Segmented, abtn } from "@/app/components/admin/ui";
import { AdminDrawer, DrawerHeader } from "@/app/components/admin/Drawer";
import {
  ADMIN,
  CLOSED_EARLIER_THIS_MONTH,
  MESSAGE_LOOK,
  PRIORITY,
  PRIORITY_UP,
  TICKETS,
  TICKET_CUSTOMERS,
  TICKET_FILTERS,
} from "@/app/data/admin";

/* Sort tickets: active first; active by priority then SLA; closed newest first. */
function cmpT(a, b) {
  if (a.active !== b.active) return a.active ? -1 : 1;
  if (!a.active) return b.id.localeCompare(a.id);
  const p = PRIORITY[b.pr][0] - PRIORITY[a.pr][0];
  if (p) return p;
  return a.sla - b.sla;
}

const slaTxt = (h) => (h === null ? "Closed" : h < 0 ? `Overdue ${-h}h` : h < 48 ? `SLA ${h}h` : `SLA ${Math.round(h / 24)}d`);
const slaFg = (h) => (h === null ? "#64748B" : h < 0 ? "#B91C1C" : h < 24 ? "#C24100" : "#0B192C");

export function TicketsView() {
  const toast = useToast();
  const [filter, setFilter] = useState("all");
  const [q, setQ] = useState("");
  const [cur, setCur] = useState(null); // customer id open in the drawer
  const [tab, setTab] = useState("active");
  const [openT, setOpenT] = useState(null); // expanded ticket
  const [draft, setDraft] = useState("");
  // Admin actions (mock — later each one is an API call)
  const [extra, setExtra] = useState({}); // new messages per ticket
  const [done, setDone] = useState({});
  const [raised, setRaised] = useState({});
  const [esc, setEsc] = useState({});

  // Tickets with the admin's actions applied.
  const tix = useMemo(
    () =>
      TICKETS.map((t) => {
        const x = { ...t };
        if (raised[t.id]) x.pr = raised[t.id];
        if (done[t.id]) {
          x.status = "Resolved";
          x.sla = null;
          x.meta = "Closed just now · " + t.meta;
        }
        if (esc[t.id] && !done[t.id]) x.status = "Escalated";
        x.msgs = t.msgs.concat(extra[t.id] || []);
        x.active = x.status !== "Resolved";
        return x;
      }),
    [extra, done, raised, esc]
  );

  // Customers, each with their tickets, ranked by importance.
  const ranked = useMemo(() => {
    const rows = TICKET_CUSTOMERS.map((c) => {
      const mine = tix.filter((t) => t.cust === c.id).sort(cmpT);
      const act = mine.filter((t) => t.active);
      return { c, mine, act, top: act[0] || mine[0], closed: mine.length - act.length };
    });
    rows.sort((a, b) => {
      if (!!a.act.length !== !!b.act.length) return a.act.length ? -1 : 1;
      if (!a.act.length) return a.c.name.localeCompare(b.c.name);
      return cmpT(a.top, b.top) || b.act.length - a.act.length;
    });
    return rows.map((x, i) => ({ ...x, rank: i + 1 }));
  }, [tix]);

  const hasUrgent = (x) => x.act.some((t) => t.pr === "urgent");
  const counts = {
    all: ranked.length,
    urgent: ranked.filter(hasUrgent).length,
    open: ranked.filter((x) => x.act.length).length,
    closed: ranked.filter((x) => !x.act.length).length,
  };

  let shown = ranked;
  if (filter === "urgent") shown = shown.filter(hasUrgent);
  if (filter === "open") shown = shown.filter((x) => x.act.length);
  if (filter === "closed") shown = shown.filter((x) => !x.act.length);
  const s = q.trim().toLowerCase();
  if (s) shown = shown.filter((x) => `${x.c.name} ${x.c.phone} ${x.mine.map((t) => t.id).join(" ")}`.toLowerCase().includes(s));

  const allAct = tix.filter((t) => t.active);
  const tiles = [
    { l: "Customers with open tickets", v: counts.open, bd: "#E2E8F0" },
    { l: "Urgent tickets", v: allAct.filter((t) => t.pr === "urgent").length, bd: "#FCA5A5" },
    { l: "Overdue SLA", v: allAct.filter((t) => t.sla < 0).length, bd: "#FDBA74" },
    { l: "Closed this month", v: tix.length - allAct.length + CLOSED_EARLIER_THIS_MONTH, bd: "#E2E8F0" },
  ];

  const curX = ranked.find((x) => x.c.id === cur);

  const addMsg = (id, msg) => setExtra((st) => ({ ...st, [id]: (st[id] || []).concat([msg]) }));

  return (
    <AdminMain gap={18}>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-1">
          <h1 className="m-0 font-display text-[26px] font-bold leading-tight sm:text-[30px]">Support tickets</h1>
          <span className="text-sm text-slate-600">Customers sorted by how urgent their open tickets are — most important first.</span>
        </div>
        <SearchBox label="Search customers" placeholder="Customer name, phone or ticket ID" value={q} onChange={setQ} className="w-full sm:w-auto sm:min-w-[280px]" />
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(160px,100%),1fr))] gap-3">
        {tiles.map((t) => (
          <div key={t.l} className="flex flex-col gap-1 rounded-[14px] border-2 bg-white px-4 py-3.5" style={{ borderColor: t.bd }}>
            <span className="text-xs font-semibold text-slate-600">{t.l}</span>
            <b className="font-display text-[26px] leading-tight">{t.v}</b>
          </div>
        ))}
      </div>

      <Segmented
        label="Customer filter"
        options={TICKET_FILTERS.map((f) => ({ id: f.id, label: `${f.label} (${counts[f.id]})` }))}
        value={filter}
        onChange={setFilter}
        size="lg"
        className="self-start rounded-xl p-1.5"
      />

      <section aria-label="Customers" className="flex flex-col gap-2.5">
        {shown.length === 0 && <div className="rounded-[14px] bg-white p-7 text-center text-slate-600">No customers match.</div>}
        {shown.map((x) => {
          const has = x.act.length > 0;
          const p = PRIORITY[x.top.pr];
          return (
            <button
              key={x.c.id}
              type="button"
              onClick={() => {
                setCur(x.c.id);
                setTab(has ? "active" : "closed");
                setOpenT(x.top.id);
                setDraft("");
              }}
              className="flex w-full cursor-pointer flex-wrap items-center gap-3.5 rounded-[14px] border border-l-[5px] border-slate-200 bg-white px-4 py-3.5 text-left text-navy transition-shadow hover:shadow-md sm:px-[18px]"
              style={{ borderLeftColor: has ? p[4] : "#CBD5E1" }}
            >
              <span className="w-[26px] font-display text-sm font-bold text-slate-500">#{x.rank}</span>
              <span
                aria-hidden="true"
                className="flex size-11 flex-none items-center justify-center rounded-full font-bold"
                style={{ background: has ? "#0B192C" : "#E2E8F0", color: has ? "#FF8A4C" : "#475569" }}
              >
                {x.c.init}
              </span>
              <span className="flex min-w-0 flex-[1_1_200px] flex-col gap-0.5">
                <b className="text-base">{x.c.name}</b>
                <span className="text-xs text-slate-600">
                  {x.c.phone} · {x.c.city}
                </span>
              </span>
              <span className="flex min-w-0 flex-[2_1_260px] flex-col gap-0.5">
                <span className="text-[13px] font-semibold">{has ? `${x.top.id} · ${x.top.subject}` : "No active tickets"}</span>
                <span className="text-xs text-slate-600">
                  {has ? `${slaTxt(x.top.sla)} · ${x.top.status}${x.act.length > 1 ? ` · +${x.act.length - 1} more open` : ""}` : `Last: ${x.top.subject}`}
                </span>
              </span>
              <span className="rounded-full px-2.5 py-1 text-xs font-bold" style={{ background: has ? p[2] : "#F1F5F9", color: has ? p[3] : "#475569" }}>
                {has ? p[1] : "All closed"}
              </span>
              <span className="flex gap-1.5 text-xs font-semibold">
                <span className="rounded-md bg-slate-100 px-2 py-1">{x.act.length} active</span>
                <span className="rounded-md bg-slate-100 px-2 py-1 text-slate-600">{x.closed} closed</span>
              </span>
            </button>
          );
        })}
      </section>
      <span className="text-xs text-slate-500">
        Importance: Urgent (breach, refund overdue, money at risk) → High (delivery late) → Medium → Low; then overdue first, then nearest SLA. Customers with no active tickets go to the end.
      </span>

      {curX && (
        <CustomerDrawer
          x={curX}
          tab={tab}
          onTab={setTab}
          openT={openT}
          onToggle={(id) => {
            setOpenT((v) => (v === id ? null : id));
            setDraft("");
          }}
          draft={draft}
          onDraft={setDraft}
          onSend={(t) => {
            const d = draft.trim();
            if (!d) return;
            addMsg(t.id, { w: "a", who: "You", at: "Now", t: d });
            setDraft("");
          }}
          onResolve={(t) => {
            setDone((st) => ({ ...st, [t.id]: true }));
            toast(`${t.id} marked resolved.`);
          }}
          onRaise={(t) => setRaised((st) => ({ ...st, [t.id]: PRIORITY_UP[t.pr] }))}
          onEscalate={(t) => {
            setEsc((st) => ({ ...st, [t.id]: true }));
            addMsg(t.id, { w: "n", who: "Internal note", at: "Now", t: "Escalated to grievance officer (Kunal)." });
          }}
          onClose={() => setCur(null)}
        />
      )}
    </AdminMain>
  );
}

/* Drawer with one customer's tickets. */
function CustomerDrawer({ x, tab, onTab, openT, onToggle, draft, onDraft, onSend, onResolve, onRaise, onEscalate, onClose }) {
  const c = x.c;
  const waiting = x.mine.filter((t) => t.status === "Waiting on dealer");
  const TB = [
    { id: "active", label: "Active", list: x.act },
    { id: "waiting", label: "Waiting on dealer", list: waiting },
    { id: "closed", label: "Closed", list: x.mine.filter((t) => !t.active) },
    { id: "all", label: "All", list: x.mine },
  ];
  const list = TB.find((t) => t.id === tab).list;
  const small = "min-h-9 cursor-pointer rounded-lg px-3 text-[13px] font-semibold";

  return (
    <AdminDrawer label={`${c.name} tickets`} width={760} onClose={onClose}>
      <DrawerHeader
        avatar={<span className="font-display text-lg font-bold text-brand-soft">{c.init}</span>}
        title={c.name}
        lines={[`${c.phone} · ${c.email}`, `${c.addr} · ${c.bookings}`]}
        onClose={onClose}
      />
      <Segmented
        label="Ticket status"
        options={TB.map((t) => ({ id: t.id, label: `${t.label} (${t.list.length})` }))}
        value={tab}
        onChange={onTab}
        track="grey"
        size="sm"
        selectedStyle="white"
        className="mx-4 mt-3.5 self-start sm:mx-[22px]"
      />
      <div className="flex flex-1 flex-col gap-2.5 overflow-y-auto px-4 pb-[18px] pt-3.5 sm:px-[22px]">
        {list.length === 0 && <div className="rounded-xl bg-slate-50 p-6 text-center text-slate-600">No tickets here.</div>}
        {list.map((t) => {
          const p = PRIORITY[t.pr];
          const isO = openT === t.id;
          const S =
            t.status === "Resolved"
              ? ["#DCFCE7", "#166534"]
              : t.status === "Escalated"
                ? ["#FEF2F2", "#991B1B"]
                : t.status === "Waiting on dealer"
                  ? ["#DBEAFE", "#1E3A8A"]
                  : ["#FFF7ED", "#9A3412"];
          return (
            <article key={t.id} className="overflow-hidden rounded-xl border border-l-[5px]" style={{ borderColor: isO ? "#94A3B8" : "#E2E8F0", borderLeftColor: t.active ? p[4] : "#CBD5E1" }}>
              <button
                type="button"
                onClick={() => onToggle(t.id)}
                aria-expanded={isO}
                className="flex w-full cursor-pointer flex-wrap items-center gap-2.5 border-0 px-3.5 py-3 text-left text-navy"
                style={{ background: isO ? "#F8FAFC" : "#FFFFFF" }}
              >
                <span className="flex min-w-0 flex-[1_1_260px] flex-col gap-0.5">
                  <b className="text-sm">
                    {t.id} · {t.subject}
                  </b>
                  <span className="text-xs text-slate-600">{t.meta}</span>
                </span>
                <span className="rounded-full px-2 py-[3px] text-[11px] font-bold" style={{ background: t.active ? p[2] : "#F1F5F9", color: t.active ? p[3] : "#475569" }}>
                  {p[1]}
                </span>
                <span className="rounded-full px-2 py-[3px] text-[11px] font-bold" style={{ background: S[0], color: S[1] }}>
                  {t.status}
                </span>
                <span className="whitespace-nowrap text-xs font-bold" style={{ color: slaFg(t.sla) }}>
                  {slaTxt(t.sla)}
                </span>
              </button>

              {isO && (
                <div className="flex flex-col gap-2.5 bg-slate-50 px-3.5 py-3">
                  {t.msgs.map((m, i) => {
                    const [align, bg, bd, whoFg] = MESSAGE_LOOK[m.w];
                    const side = align === "flex-end" ? "self-end items-end" : "self-start items-start";
                    return (
                      <div key={i} className={`flex max-w-[85%] flex-col gap-[3px] ${side}`}>
                        <span className="text-[11px] font-bold" style={{ color: whoFg }}>
                          {m.who} · {m.at}
                        </span>
                        <div className="rounded-xl border px-3 py-[9px] text-[13px] leading-normal" style={{ background: bg, borderColor: bd }}>
                          {m.t}
                        </div>
                      </div>
                    );
                  })}

                  {t.active && (
                    <div className="flex flex-col gap-2 border-t border-slate-200 pt-2.5">
                      <form
                        className="flex gap-2"
                        onSubmit={(e) => {
                          e.preventDefault();
                          onSend(t);
                        }}
                      >
                        <label className="flex min-w-0 flex-1">
                          <span className="sr-only">Reply to customer</span>
                          <input
                            type="text"
                            value={draft}
                            onChange={(e) => onDraft(e.target.value)}
                            placeholder="Reply to customer…"
                            className="h-[42px] min-w-0 flex-1 rounded-[10px] border border-slate-300 px-3 text-sm font-medium text-navy outline-none focus:border-navy"
                          />
                        </label>
                        <button type="submit" className={`${abtn.primary} min-h-[42px] px-4`}>
                          Send
                        </button>
                      </form>
                      <div className="flex flex-wrap gap-1.5">
                        <button type="button" onClick={() => onResolve(t)} className={`${small} border-0 bg-navy text-white hover:bg-navy-raised`}>
                          Mark resolved
                        </button>
                        <button type="button" onClick={() => onRaise(t)} className={`${small} border border-red-700 bg-white text-red-700 hover:bg-red-50`}>
                          Raise priority
                        </button>
                        <button type="button" onClick={() => onEscalate(t)} className={`${small} border border-slate-300 bg-white text-navy hover:border-navy`}>
                          Escalate to grievance officer
                        </button>
                        <Link href={ADMIN.bookings} className={`${small} inline-flex items-center border border-slate-300 bg-white text-navy no-underline hover:border-navy hover:text-navy`}>
                          Open booking
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </AdminDrawer>
  );
}
