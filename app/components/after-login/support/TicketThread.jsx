"use client";

/*
 * TicketThread — the interactive parts of a support ticket:
 *   • the conversation + reply box (Send adds your message to the list),
 *   • the status timeline + "Mark as resolved" / "Escalate" buttons.
 *
 * It is one component because "Mark as resolved" changes both the status
 * list and the pill shown in the page header.
 * API-ready: Send → POST /api/tickets/:id/messages, Resolve → PATCH status.
 */

import { useState } from "react";
import { useToast } from "@/app/components/AppProviders";
import { BackLink } from "../ui";
import { AL } from "@/app/data/after-login/routes";
import { TICKET, TICKET_LINES, TICKET_MESSAGES, TICKET_STATUS } from "@/app/data/after-login/support";

/* Avatar circle + bubble colours for each sender. */
const SENDERS = {
  cx: { initials: "CX", avatar: "bg-brand text-navy" },
  dealer: { initials: "DL", avatar: "bg-blue-100 text-blue-900" },
};

export function TicketThread() {
  const toast = useToast();
  const [messages, setMessages] = useState(TICKET_MESSAGES);
  const [reply, setReply] = useState("");
  const [resolved, setResolved] = useState(false);

  function send() {
    const text = reply.trim();
    if (!text) return; // ignore empty messages
    const time = new Date().toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" });
    setMessages((cur) => [...cur, { id: `m${cur.length + 1}`, who: "me", name: "You", time, text }]);
    setReply("");
  }

  // When resolved, every step becomes "done".
  const status = resolved ? TICKET_STATUS.map((s) => ({ ...s, state: "done" })) : TICKET_STATUS;

  return (
    <>
      {/* ---------- Title row ---------- */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex min-w-0 flex-col gap-1.5">
          <BackLink href={AL.support}>Support</BackLink>
          <h1 className="m-0 font-display text-[26px] font-bold sm:text-[30px]">{TICKET.title}</h1>
          <span className="text-sm text-slate-600">{TICKET.meta}</span>
        </div>
        <span className={`rounded-full px-4 py-2.5 text-sm font-bold ${resolved ? "bg-green-100 text-green-800" : "bg-peach text-rust"}`}>
          {resolved ? "Resolved · thanks for confirming" : TICKET.status}
        </span>
      </div>

      <div className="flex flex-wrap items-start gap-6">
        <div className="flex min-w-0 flex-[999_1_640px] flex-col gap-4">
          {/* ---------- Offer vs invoice (scrolls sideways on phones) ---------- */}
          <section className="relative overflow-x-auto rounded-2xl bg-white">
            <h2 className="m-0 px-6 pb-2 pt-5 text-lg font-bold">Offer vs invoice</h2>
            <table className="w-full min-w-[520px] border-collapse text-sm">
              <thead>
                <tr className="text-left text-slate-600">
                  <th scope="col" className="px-6 py-2.5 font-semibold">Line</th>
                  <th scope="col" className="px-3 py-2.5 text-right font-semibold">Offer</th>
                  <th scope="col" className="px-6 py-2.5 text-right font-semibold">Invoice</th>
                </tr>
              </thead>
              <tbody className="tabular-nums">
                {TICKET_LINES.map((l) => (
                  <tr key={l.line} className={l.flag ? "border-t border-red-200 bg-red-50" : "border-t border-slate-200"}>
                    <th scope="row" className={`px-6 py-2.5 text-left ${l.flag ? "font-bold text-red-700" : "font-medium"}`}>{l.line}</th>
                    <td className="px-3 py-2.5 text-right">{l.offer}</td>
                    <td className={`px-6 py-2.5 text-right ${l.flag ? "font-bold text-red-700" : ""}`}>{l.invoice}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          {/* ---------- Conversation ---------- */}
          <section aria-label="Conversation" className="flex flex-col gap-[18px] rounded-2xl bg-white p-5 sm:p-6">
            <h2 className="m-0 text-lg font-bold">Conversation</h2>
            {messages.map((m) =>
              m.who === "me" ? (
                <div key={m.id} className="flex justify-end gap-3">
                  <div className="flex max-w-[560px] flex-col gap-1.5 rounded-[16px_16px_4px_16px] bg-navy px-4 py-3.5 text-white">
                    <span className="text-xs font-semibold text-slate-400">
                      {m.name} · {m.time}
                    </span>
                    <span className="text-[15px] leading-normal">{m.text}</span>
                    {m.attachment && <span className="text-[13px] text-slate-300">Attachment: {m.attachment}</span>}
                  </div>
                </div>
              ) : (
                <div key={m.id} className="flex gap-3">
                  <span aria-hidden="true" className={`flex size-9 flex-none items-center justify-center rounded-full text-[13px] font-bold ${SENDERS[m.who].avatar}`}>
                    {SENDERS[m.who].initials}
                  </span>
                  <div className="flex min-w-0 max-w-[560px] flex-col gap-1.5 rounded-[16px_16px_16px_4px] bg-slate-100 px-4 py-3.5">
                    <span className="text-xs font-semibold text-slate-600">
                      {m.name} · {m.time}
                    </span>
                    <span className="text-[15px] leading-normal">{m.text}</span>
                  </div>
                </div>
              )
            )}
            <div className="text-center text-[13px] text-slate-600">
              Logged as a breach report against the dealer · resolves once the corrected invoice matches your offer
            </div>
            <label className="flex flex-col gap-2 text-sm font-semibold">
              Reply
              <textarea
                rows={3}
                value={reply}
                onChange={(e) => setReply(e.target.value)}
                placeholder="Write a message…"
                className="resize-y rounded-[10px] border border-slate-200 bg-slate-100 p-3 text-[15px] font-normal outline-none focus:border-brand focus:bg-white"
              />
            </label>
            <div className="flex flex-wrap justify-between gap-2.5">
              <button
                type="button"
                onClick={() => toast("Attachments open your files in the full app — not part of this preview.")}
                className="min-h-11 cursor-pointer rounded-[10px] border border-slate-300 bg-white px-4 text-sm font-semibold transition-colors hover:border-navy"
              >
                Attach file
              </button>
              <button type="button" onClick={send} className="min-h-11 cursor-pointer rounded-[10px] border-0 bg-brand px-[22px] text-sm font-bold text-navy transition-colors hover:bg-[#ff6a1f]">
                Send
              </button>
            </div>
          </section>
        </div>

        {/* ---------- Status sidebar ---------- */}
        <aside className="flex min-w-0 flex-[1_1_320px] flex-col gap-4">
          <section className="flex flex-col gap-3.5 rounded-2xl bg-white p-[22px]">
            <h2 className="m-0 text-[17px] font-bold">Status</h2>
            <ol className="m-0 flex list-none flex-col gap-3 p-0 text-sm">
              {status.map((s) => (
                <li key={s.label} className={`flex items-center gap-2.5 ${s.state === "todo" ? "text-slate-600" : ""}`}>
                  <span
                    className={`size-3 flex-none rounded-full ${
                      s.state === "done" ? "bg-navy" : s.state === "current" ? "bg-brand" : "border-2 border-slate-300"
                    }`}
                  />
                  {s.state === "current" ? <b>{s.label}</b> : s.label}
                </li>
              ))}
            </ol>
            <span className="text-[13px] text-slate-600">We aim to resolve booking issues within 24 hours.</span>
          </section>
          <section className="flex flex-col gap-2.5 rounded-2xl bg-white p-[22px]">
            <button
              type="button"
              disabled={resolved}
              onClick={() => setResolved(true)}
              className="min-h-11 cursor-pointer rounded-[10px] border border-slate-300 bg-white text-sm font-semibold transition-colors hover:border-navy disabled:cursor-default disabled:opacity-60"
            >
              {resolved ? "Marked as resolved" : "Mark as resolved"}
            </button>
            <button
              type="button"
              onClick={() => toast("Escalation request noted (preview only — nothing was sent).")}
              className="min-h-11 cursor-pointer rounded-[10px] border border-slate-300 bg-white text-sm font-semibold transition-colors hover:border-navy"
            >
              Escalate to grievance officer
            </button>
            <span className="text-[13px] text-slate-600">Not happy with the outcome? You can also raise it with the National Consumer Helpline.</span>
          </section>
        </aside>
      </div>
    </>
  );
}
