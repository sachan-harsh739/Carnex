"use client";

/*
 * Dealer directory (A6).
 *
 *   - Header buttons: "Flagged chats" filter, "Pending verification" filter,
 *     "+ Invite dealer".
 *   - Summary tiles, search, sort.
 *   - One card per dealer with stat bars, fee and chat chips, and an action:
 *       verified dealer → "View N offers →" (opens the offers/chats drawer)
 *       new dealer      → "Verify documents" (opens the documents drawer)
 *   - Drawers: DealerOffersDrawer (Offers + read-only Chats tabs) and
 *     DealerDocsDrawer (verify each uploaded document, then the dealer).
 *
 * All decisions (strikes, chat status, document status, verified dealers)
 * live in this component's state so the cards update straight away.
 */

import { useMemo, useState } from "react";
import { useToast } from "@/app/components/AppProviders";
import { AdminMain, PersonIcon, SearchBox, aselect } from "@/app/components/admin/ui";
import { Pagination } from "@/app/components/admin/Pagination";
import { DEALERS, DEALERS_TOTAL, DEALER_CHATS, DEALER_SORTS, DEALER_SUMMARY, INITIAL_STRIKES, PENDING_DEALERS } from "@/app/data/admin";
import { DealerOffersDrawer } from "./DealerOffersDrawer";
import { DealerDocsDrawer } from "./DealerDocsDrawer";
import { chatKinds } from "./chats";

const num = (x) => parseFloat(x) || 0;

/* Coloured bar under a stat: blue if good, orange if close, red if poor. */
function bar(x, good) {
  const n = num(x);
  return { w: Math.min(100, n) + "%", c: n >= good ? "#2563EB" : n >= good - 15 ? "#FF5500" : "#B91C1C" };
}

export function DealersView() {
  const toast = useToast();
  const [flagOnly, setFlagOnly] = useState(false);
  const [pendOnly, setPendOnly] = useState(false);
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("attention");

  // Drawer state
  const [openId, setOpenId] = useState(null); // offers/chats drawer
  const [tab, setTab] = useState("offers");
  const [docsFor, setDocsFor] = useState(null); // documents drawer

  // Decisions made by the admin (mock — later saved through the API)
  const [chatStatus, setChatStatus] = useState({}); // { chatId: "Warning sent" | ... }
  const [strikes, setStrikes] = useState(INITIAL_STRIKES);
  const [docs, setDocs] = useState(() => Object.fromEntries(PENDING_DEALERS.map((p) => [p.id, { ...p.docs }])));
  const [verified, setVerified] = useState({}); // { dealerId: true }
  const [askedChanges, setAskedChanges] = useState({});

  const statusOf = (c) => chatStatus[c.id] || (chatKinds(c).length ? "Open flag" : "Clean");
  const chatsOf = (id) => DEALER_CHATS.filter((c) => c.dealerId === id);
  const flagsOf = (id) => chatsOf(id).filter((c) => statusOf(c) === "Open flag").length;

  // Dealers with the admin's decisions applied (a verified new dealer becomes "Active · new").
  const dealers = useMemo(
    () => DEALERS.map((d) => (verified[d.id] ? { ...d, st: ["Active · new", "#DBEAFE", "#1E3A8A"], av: ["#DBEAFE", "#1E3A8A"] } : d)),
    [verified]
  );
  const isPend = (d) => d.st[0] === "Pending docs";
  const pendCount = dealers.filter(isPend).length;
  const flaggedDealers = dealers.filter((d) => flagsOf(d.id) > 0).length;

  // "Needs attention" score: pending docs > flagged chats > suspended > warning > fee pending.
  const att = (d) =>
    (isPend(d) ? 100 : 0) + flagsOf(d.id) * 20 + (/Suspended/.test(d.st[0]) ? 15 : 0) + (/Warning/.test(d.st[0]) ? 10 : 0) + (/pending/.test(d.fee) ? 5 : 0);
  const SORT = {
    attention: (a, b) => att(b) - att(a),
    bookings: (a, b) => b.bookings - a.bookings,
    rel: (a, b) => num(b.rel) - num(a.rel),
    name: (a, b) => a.name.localeCompare(b.name),
  };

  let shown = pendOnly ? dealers.filter(isPend) : flagOnly ? dealers.filter((d) => flagsOf(d.id) > 0) : dealers;
  const s = q.trim().toLowerCase();
  if (s) shown = shown.filter((d) => `${d.name} ${d.addr} ${d.group} ${d.sub}`.toLowerCase().includes(s));
  shown = [...shown].sort(SORT[sort]);

  const openOffers = (id, t = "offers") => {
    setOpenId(id);
    setTab(t);
  };

  const current = dealers.find((d) => d.id === openId);
  const pendingCurrent = PENDING_DEALERS.find((p) => p.id === docsFor);

  const btnBase = "flex min-h-11 cursor-pointer items-center gap-2 rounded-[10px] border px-4 text-sm font-semibold";

  return (
    <AdminMain gap={20}>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h1 className="m-0 font-display text-[26px] font-bold leading-tight sm:text-[30px]">Dealer directory</h1>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setFlagOnly((v) => !v);
              setPendOnly(false);
            }}
            aria-pressed={flagOnly}
            className={`${btnBase} border-red-700 ${flagOnly ? "bg-red-700 text-white" : "bg-white text-red-700 hover:bg-red-50"}`}
          >
            {flagOnly ? "✓ " : ""}Flagged chats ({flaggedDealers} dealers)
          </button>
          <button
            type="button"
            onClick={() => {
              setPendOnly((v) => !v);
              setFlagOnly(false);
            }}
            aria-pressed={pendOnly}
            className={`${btnBase} ${pendOnly ? "border-navy bg-navy text-white" : "border-slate-300 bg-white text-navy hover:border-navy"}`}
          >
            {pendOnly ? "✓ " : ""}Pending verification ({pendCount})
          </button>
          <button
            type="button"
            onClick={() => toast("Invite link copied. Send it to the showroom owner to start their application.")}
            className="min-h-11 cursor-pointer rounded-[10px] border-0 bg-brand px-4 text-sm font-bold text-navy hover:bg-[#ff6a1f]"
          >
            + Invite dealer
          </button>
        </div>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(170px,100%),1fr))] gap-3">
        {DEALER_SUMMARY.map((t) => (
          <div key={t.label} className="flex flex-col gap-1 rounded-[14px] bg-white px-[18px] py-4">
            <span className="text-[13px] font-semibold text-slate-600">{t.label}</span>
            <b className="font-display text-[28px] leading-tight">{t.value}</b>
          </div>
        ))}
      </div>

      {pendOnly && (
        <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-xl border border-orange-200 bg-cream px-4 py-2.5 text-sm">
          <span>
            <b>Showing dealers waiting for document verification ({pendCount})</b> · new dealers see a waiting page until verified (24–48h)
          </span>
          <button type="button" onClick={() => setPendOnly(false)} className="cursor-pointer border-0 bg-transparent text-sm font-semibold text-navy underline">
            Show all dealers
          </button>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2.5">
        <SearchBox label="Search dealers" placeholder="Dealer name, area, phone or group" value={q} onChange={setQ} className="flex-[1_1_280px]" />
        <label className="flex items-center gap-2 text-[13px] font-semibold text-slate-600">
          Sort by
          <select value={sort} onChange={(e) => setSort(e.target.value)} className={aselect}>
            {DEALER_SORTS.map((o) => (
              <option key={o.v} value={o.v}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {shown.length === 0 && <div className="rounded-[14px] bg-white p-7 text-center text-slate-600">No dealers match.</div>}

      <section aria-label="Dealers" className="grid grid-cols-[repeat(auto-fill,minmax(min(520px,100%),1fr))] gap-3.5">
        {shown.map((d) => {
          const pend = isPend(d);
          const nChats = chatsOf(d.id).length;
          const nFlags = flagsOf(d.id);
          const edge = pend ? "#FF5500" : d.st[2] === "#1E3A8A" ? "#2563EB" : d.st[2];
          const stats = [
            { l: "Stock reply rate", v: d.reply, ...bar(d.reply, 85) },
            { l: "Bookings · 90d", v: String(d.bookings), w: Math.min(100, d.bookings * 4) + "%", c: "#2563EB" },
            { l: "Reliability", v: d.rel, ...bar(d.rel, 90) },
            { l: "Rating", v: d.rating + " ★", w: num(d.rating) * 20 + "%", c: "#D4A017" },
          ];
          return (
            <article key={d.id} className="flex min-w-0 flex-col gap-3.5 rounded-[14px] border border-t-4 border-slate-200 bg-white px-4 py-4 sm:px-[18px]" style={{ borderTopColor: edge }}>
              <div className="flex items-start gap-3">
                <span aria-hidden="true" className="flex size-12 flex-none items-center justify-center rounded-full" style={{ background: d.av[0] }}>
                  <PersonIcon size={24} color={d.av[1]} />
                </span>
                <div className="flex min-w-0 flex-1 flex-col gap-[3px]">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => (pend ? setDocsFor(d.id) : openOffers(d.id))}
                      className="cursor-pointer border-0 bg-transparent p-0 text-left font-display text-[17px] font-bold text-navy hover:text-brand-dark"
                    >
                      {d.name}
                    </button>
                    <span className="rounded-md px-2 py-[3px] text-xs font-bold" style={{ background: d.st[1], color: d.st[2] }}>
                      {d.st[0]}
                    </span>
                  </div>
                  <span className="text-[13px] text-slate-600">
                    {d.sub} · {d.group}
                  </span>
                  <span className="text-xs text-slate-500">{d.addr}</span>
                </div>
              </div>

              {!pend && (
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {stats.map((st) => (
                    <div key={st.l} className="flex flex-col gap-1.5 rounded-[10px] bg-slate-50 px-3 py-2.5">
                      <span className="text-[11px] font-semibold text-slate-600">{st.l}</span>
                      <b className="font-display text-xl">{st.v}</b>
                      <span aria-hidden="true" className="flex h-1 rounded bg-slate-200">
                        <span className="rounded" style={{ width: st.w, background: st.c }} />
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {pend && (
                <div className="rounded-[10px] border border-orange-200 bg-cream px-3 py-2.5 text-[13px] font-semibold text-rust">
                  New dealer · documents waiting for review. Dealer sees the waiting page until verified (24–48h).
                </div>
              )}

              <div className="flex flex-wrap items-center gap-2 border-t border-slate-200 pt-3">
                <span className="rounded-lg px-2.5 py-1.5 text-xs font-bold" style={{ background: /pending/.test(d.fee) ? "#FFF7ED" : "#F1F5F9", color: d.feeFg }}>
                  Fee: {d.fee}
                </span>
                <button
                  type="button"
                  onClick={() => openOffers(d.id, "chats")}
                  className="cursor-pointer rounded-lg border-0 px-2.5 py-1.5 text-xs font-bold"
                  style={{ background: nFlags ? "#FEF2F2" : "#F1F5F9", color: nFlags ? "#B91C1C" : "#0B192C" }}
                >
                  {nChats ? `${nChats} ${nChats === 1 ? "chat" : "chats"}${nFlags ? ` · ${nFlags} flagged` : ""}` : "No chats"}
                </button>
                <span className="flex-1" />
                {pend ? (
                  <button type="button" onClick={() => setDocsFor(d.id)} className="min-h-10 cursor-pointer rounded-[10px] border-0 bg-brand px-4 text-sm font-bold text-navy hover:bg-[#ff6a1f]">
                    Verify documents
                  </button>
                ) : (
                  <button type="button" onClick={() => openOffers(d.id)} className="min-h-10 cursor-pointer rounded-[10px] border-0 bg-navy px-4 text-sm font-bold text-white hover:bg-navy-raised">
                    View {d.offers.length} offers →
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </section>

      <Pagination total={DEALERS_TOTAL} noun="dealers" perPage={6} pageCount={5} perPageOptions={[10, 25, 50]} maxButtons={3} className="mt-1" />

      <p className="m-0 text-[13px] text-slate-600">
        Showrooms with the same GSTIN or owner PAN are linked into one group and count as one offer in ranking and savings figures. Suspending or reinstating a dealer needs a Super Admin’s approval.
      </p>

      {current && (
        <DealerOffersDrawer
          dealer={current}
          tab={tab}
          onTab={setTab}
          chats={chatsOf(current.id)}
          statusOf={statusOf}
          strikes={strikes[current.id] || 0}
          flags={flagsOf(current.id)}
          onChatStatus={(chatId, v) => setChatStatus((st) => ({ ...st, [chatId]: v }))}
          onStrike={(chatId) => {
            const n = Math.min(3, (strikes[current.id] || 0) + 1);
            setStrikes((st) => ({ ...st, [current.id]: n }));
            setChatStatus((st) => ({ ...st, [chatId]: n >= 3 ? "Strike 3 · offers paused" : `Strike added (${n}/3)` }));
          }}
          onClose={() => setOpenId(null)}
        />
      )}

      {pendingCurrent && (
        <DealerDocsDrawer
          dealer={pendingCurrent}
          addrSub={dealers.find((d) => d.id === pendingCurrent.id)?.sub}
          docs={docs[pendingCurrent.id]}
          approved={!!verified[pendingCurrent.id]}
          asked={!!askedChanges[pendingCurrent.id]}
          onDoc={(k, v) => setDocs((st) => ({ ...st, [pendingCurrent.id]: { ...st[pendingCurrent.id], [k]: v } }))}
          onApprove={() => {
            setVerified((st) => ({ ...st, [pendingCurrent.id]: true }));
            toast(`${pendingCurrent.name} verified. Their dashboard is unlocked.`);
          }}
          onAsk={() => {
            setAskedChanges((st) => ({ ...st, [pendingCurrent.id]: true }));
            toast(`Changes requested from ${pendingCurrent.name}.`);
          }}
          onClose={() => setDocsFor(null)}
        />
      )}
    </AdminMain>
  );
}
