"use client";

/*
 * DealerOffersDrawer — opens from a dealer card.
 *
 *   Offers tab: every live/held/paused offer this month, with a filter.
 *   Chats tab:  buyer ↔ dealer chats, read-only. Contact details the filter
 *               hid from the buyer are shown to the admin in red, and flagged
 *               chats get actions (warning, strike, false positive, escalate).
 *
 * The parent (DealersView) owns chat status + strikes so the dealer cards
 * update when the admin acts here.
 */

import { useState } from "react";
import { scanText } from "@/app/components/after-login/chat/chatFilter";
import { PersonIcon, Segmented, inr } from "@/app/components/admin/ui";
import { AdminDrawer, DrawerHeader } from "@/app/components/admin/Drawer";
import { OFFER_STATUS } from "@/app/data/admin";
import { chatKinds } from "./chats";

export function DealerOffersDrawer({ dealer: c, tab, onTab, chats, statusOf, strikes, flags, onChatStatus, onStrike, onClose }) {
  const [of, setOf] = useState("all"); // offer filter
  const [openChat, setOpenChat] = useState(null);

  const offers = c.offers.filter((o) => of === "all" || o.status === of);
  const ofTabs = [
    ["all", "All"],
    ["live", "Live"],
    ["held", "Held"],
    ["paused", "Paused"],
  ].map(([id, l]) => ({ id, label: `${l} (${id === "all" ? c.offers.length : c.offers.filter((o) => o.status === id).length})` }));
  const dTabs = [
    { id: "offers", label: `Offers (${c.offers.length})` },
    { id: "chats", label: `Chats (${chats.length}${flags ? ` · ${flags} flagged` : ""})` },
  ];
  const emptyNote = c.offers.length
    ? "No offers in this filter."
    : c.st[0] === "Pending docs"
      ? "No offers yet — verify this dealer’s documents first (Verify documents button)."
      : "No offers listed.";

  return (
    <AdminDrawer label={`${c.name} offers`} onClose={onClose}>
      <DrawerHeader
        avatar={<PersonIcon size={28} color="#FF8A4C" />}
        title={c.name}
        lines={[`${c.sub} · ${c.group} · ★ ${c.rating} · reliability ${c.rel}`, c.addr]}
        right={
          <span className="hidden rounded-full px-2.5 py-[5px] text-xs font-bold sm:inline" style={{ background: c.st[1], color: c.st[2] }}>
            {c.st[0]}
          </span>
        }
        onClose={onClose}
      />

      <div className="grid grid-cols-2 gap-2.5 border-b border-slate-200 px-4 py-4 sm:grid-cols-4 sm:px-[22px]">
        {[
          { l: "Offers listed", v: c.offers.length },
          { l: "Bookings · 90d", v: c.bookings },
          { l: "Stock reply rate", v: c.reply },
          { l: "Conversion", v: c.conv },
        ].map((k) => (
          <div key={k.l} className="flex flex-col gap-0.5 rounded-[10px] bg-slate-50 px-3 py-2.5">
            <span className="text-xs font-semibold text-slate-600">{k.l}</span>
            <b className="font-display text-lg">{k.v}</b>
          </div>
        ))}
      </div>

      <Segmented label="Dealer sections" options={dTabs} value={tab} onChange={onTab} track="grey" className="mx-4 mt-3 self-start sm:mx-[22px]" />

      {tab === "offers" ? (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 pb-1.5 pt-3.5 sm:px-[22px]">
            <h2 className="m-0 text-[17px] font-bold">All offers · November (live)</h2>
            <Segmented label="Offer filter" options={ofTabs} value={of} onChange={setOf} track="grey" size="sm" />
          </div>
          <div className="flex-1 overflow-y-auto px-4 pb-[18px] pt-2 sm:px-[22px]">
            {offers.length === 0 && <div className="rounded-xl bg-slate-50 p-7 text-center text-slate-600">{emptyNote}</div>}
            {offers.map((o) => {
              const [label, bg, fg] = OFFER_STATUS[o.status];
              const ch = o.ch < 0 ? `▼ ${inr(-o.ch)} vs Nov` : o.ch > 0 ? `▲ ${inr(o.ch)} vs Nov` : "Same as Nov";
              const chFg = o.ch < 0 ? "#1E3A8A" : o.ch > 0 ? "#991B1B" : "#64748B";
              return (
                <article
                  key={o.car + o.spec}
                  className="mb-2.5 grid grid-cols-2 items-center gap-3 rounded-xl border px-4 py-3.5 sm:grid-cols-[minmax(0,2fr)_repeat(3,minmax(0,1fr))]"
                  style={{ borderColor: o.status === "held" ? "#FED7AA" : "#E2E8F0" }}
                >
                  <div className="col-span-2 flex flex-col gap-[3px] sm:col-span-1">
                    <b className="text-[15px]">{o.car}</b>
                    <span className="text-xs text-slate-600">{o.spec}</span>
                    <span className="text-xs text-slate-700">{o.extras === "—" ? "No extra offers" : o.extras}</span>
                  </div>
                  <div className="flex flex-col gap-[3px]">
                    <span className="text-[11px] font-bold tracking-[1px] text-slate-600">ON-ROAD</span>
                    <b>{inr(o.price)}</b>
                    <span className="text-[11px] font-bold" style={{ color: chFg }}>
                      {ch}
                    </span>
                  </div>
                  <div className="flex flex-col gap-[3px]">
                    <span className="text-[11px] font-bold tracking-[1px] text-slate-600">BOOKING · STOCK</span>
                    <b>{inr(o.book)}</b>
                    <span className="text-xs text-slate-600">{o.stock}</span>
                  </div>
                  <div className="col-span-2 flex flex-col items-start gap-1.5 sm:col-span-1">
                    <span className="rounded-md px-2 py-1 text-xs font-bold" style={{ background: bg, color: fg }}>
                      {label}
                    </span>
                    <span className="text-xs text-slate-600">{o.note}</span>
                  </div>
                </article>
              );
            })}
            <span className="text-xs text-slate-500">
              Opening a dealer’s offers is written to the audit log. Admins see full dealer details; dealers never see each other’s offers or their ranking.
            </span>
          </div>
        </>
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 pb-1.5 pt-3.5 sm:px-[22px]">
            <h2 className="m-0 text-[17px] font-bold">Buyer chats · read-only</h2>
            <span className="text-[13px] font-bold" style={{ color: strikes >= 2 ? "#B91C1C" : "#0B192C" }}>
              Policy strikes: {strikes} of 3
            </span>
          </div>
          <div className="flex flex-1 flex-col gap-2.5 overflow-y-auto px-4 pb-[18px] pt-2 sm:px-[22px]">
            {chats.length === 0 && <div className="rounded-xl bg-slate-50 p-7 text-center text-slate-600">No buyer chats with this dealer yet.</div>}
            {chats.map((it) => (
              <ChatItem
                key={it.id}
                it={it}
                dealerName={c.name}
                status={statusOf(it)}
                open={openChat === it.id}
                onToggle={() => setOpenChat((v) => (v === it.id ? null : it.id))}
                onStatus={(v) => onChatStatus(it.id, v)}
                onStrike={() => onStrike(it.id)}
              />
            ))}
            <span className="text-xs text-slate-500">Admins and Super admins see every chat in full. Chats can’t be deleted. 3 strikes pause the dealer’s offers.</span>
          </div>
        </>
      )}
    </AdminDrawer>
  );
}

/* One collapsible chat. */
function ChatItem({ it, dealerName, status, open, onToggle, onStatus, onStrike }) {
  const kinds = chatKinds(it);
  const flagged = kinds.length > 0;
  const col = status === "Open flag" ? ["#FEF2F2", "#991B1B"] : status === "Clean" || status.startsWith("False") ? ["#F1F5F9", "#475569"] : ["#DBEAFE", "#1E3A8A"];
  const smallBtn = "min-h-9 cursor-pointer rounded-lg px-3 text-[13px] font-semibold";

  return (
    <article className="overflow-hidden rounded-xl border" style={{ borderColor: flagged ? "#FECACA" : "#E2E8F0" }}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full cursor-pointer flex-wrap items-center gap-2.5 border-0 px-3.5 py-3 text-left text-navy"
        style={{ background: open ? "#F8FAFC" : "#FFFFFF" }}
      >
        <span className="flex min-w-0 flex-[1_1_220px] flex-col gap-0.5">
          <b className="text-sm">
            {it.buyer} · {it.req}
          </b>
          <span className="text-xs text-slate-600">
            {it.stage} · last message {it.at} · buyer sees “{it.mask}”
          </span>
        </span>
        {kinds.map((k) => (
          <span key={k} className="rounded-md bg-red-50 px-2 py-[3px] text-[11px] font-bold text-red-800">
            {k}
          </span>
        ))}
        <span className="rounded-full px-2.5 py-1 text-xs font-bold" style={{ background: col[0], color: col[1] }}>
          {status}
        </span>
        <span aria-hidden="true" className="text-xs text-slate-600">
          {open ? "▲" : "▼"}
        </span>
      </button>

      {open && (
        <div className="flex flex-col gap-2.5 bg-slate-100 px-3.5 py-3">
          {it.msgs.map((m, i) => {
            const isDealer = m.w === "Dealer";
            const r = isDealer ? scanText(m.t, false) : { segs: [{ t: m.t, hidden: false }], kinds: [], flagged: false };
            const align = isDealer ? "self-start items-start" : "self-end items-end";
            return (
              <div key={i} className={`flex max-w-[82%] flex-col gap-[3px] ${align}`}>
                <span className="text-[11px] text-slate-600">
                  {isDealer ? `${dealerName} (dealer)` : `${it.buyer} (buyer)`} · {m.at}
                </span>
                <div className="rounded-xl border bg-white px-3 py-[9px] text-[13px] leading-normal" style={{ borderColor: r.flagged ? "#FECACA" : "#E2E8F0" }}>
                  {r.segs.map((g, j) =>
                    g.hidden ? (
                      <span key={j} className="rounded bg-red-100 px-1 py-px font-bold text-red-800">
                        {g.raw}
                      </span>
                    ) : (
                      <span key={j}>{g.t}</span>
                    )
                  )}
                </div>
                {r.flagged && <span className="text-[11px] font-semibold text-red-800">Hidden from buyer · {r.kinds.join(", ")}</span>}
              </div>
            );
          })}

          {flagged && (
            <div className="flex flex-wrap gap-1.5 border-t border-slate-300 pt-1.5">
              <button type="button" onClick={() => onStatus("Warning sent")} className={`${smallBtn} border-0 bg-navy text-white hover:bg-navy-raised`}>
                Send warning
              </button>
              <button type="button" onClick={onStrike} className={`${smallBtn} border border-red-700 bg-white text-red-700 hover:bg-red-50`}>
                Add strike
              </button>
              <button type="button" onClick={() => onStatus("False positive")} className={`${smallBtn} border border-slate-300 bg-white text-navy hover:border-navy`}>
                False positive
              </button>
              <button type="button" onClick={() => onStatus("Escalated")} className={`${smallBtn} border border-slate-300 bg-white text-navy hover:border-navy`}>
                Escalate to Super admin
              </button>
            </div>
          )}
        </div>
      )}
    </article>
  );
}
