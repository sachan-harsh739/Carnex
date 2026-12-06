"use client";

/*
 * SupportView — Dealer help & support (D7).
 *
 *   - 4 guide cards (open a demo toast — the guides aren't written yet),
 *   - "Raise a ticket" form: submitting adds the ticket to "Your tickets"
 *     on the right and clears the form,
 *   - "Your tickets" list and a "Training" box.
 *
 * API-ready: `submit` is where POST /api/dealer/tickets would go.
 */

import { useState } from "react";
import { useToast } from "@/app/components/AppProviders";
import { DEALER_TICKETS, HELP_GUIDES, NEXT_TICKET_NUMBER, RELATIONS_MANAGER, TICKET_TOPICS } from "@/app/data/dealer/support";
import { DealerHeading, DealerMain, dbtn } from "../ui";

const input = "rounded-[10px] border border-slate-300 bg-white px-3 text-sm font-medium text-navy outline-none focus:border-navy";
const EMPTY = { topic: TICKET_TOPICS[0], related: "", details: "" };

export function SupportView() {
  const toast = useToast();
  const [form, setForm] = useState(EMPTY);
  const [tickets, setTickets] = useState(DEALER_TICKETS);
  const [nextNo, setNextNo] = useState(NEXT_TICKET_NUMBER);
  const [formKey, setFormKey] = useState(0); // changing it resets the file picker

  const submit = (e) => {
    e.preventDefault();
    if (!form.details.trim()) return toast("Add a few details so the team can help.");
    const id = `TK-${nextNo}`;
    setTickets([{ id, title: `${id} · ${form.topic}`, note: `${form.related.trim() || "No booking linked"} · reply within 24h`, status: "Open", tone: "open" }, ...tickets]);
    setNextNo(nextNo + 1);
    setForm(EMPTY);
    setFormKey(formKey + 1);
    toast(`Ticket ${id} raised — your dealer relations manager will reply within 24 hours (demo).`);
  };

  return (
    <DealerMain gap={20}>
      <DealerHeading
        title="Help & support"
        sub={
          <>
            Your dealer relations manager: <b className="text-navy">{RELATIONS_MANAGER.name}</b> · {RELATIONS_MANAGER.phone} · {RELATIONS_MANAGER.hours}
          </>
        }
      />

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-3.5">
        {HELP_GUIDES.map((g) => (
          <button
            key={g.title}
            type="button"
            onClick={() => toast(`“${g.title}” guide opens here (demo).`)}
            className="flex cursor-pointer flex-col gap-1.5 rounded-[14px] border-0 bg-white p-5 text-left text-navy transition-shadow hover:shadow-md"
          >
            <b className="text-base">{g.title}</b>
            <span className="text-sm text-slate-600">{g.text}</span>
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-start gap-5">
        <form key={formKey} onSubmit={submit} className="flex min-w-0 flex-[999_1_520px] flex-col gap-4 rounded-[14px] bg-white p-5 sm:p-6">
          <h2 className="m-0 text-lg font-bold">Raise a ticket</h2>
          <label className="flex flex-col gap-2 text-sm font-semibold">
            Topic
            <select value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })} className={`${input} h-[46px]`}>
              {TICKET_TOPICS.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-2 text-sm font-semibold">
            Related offer or booking
            <input type="text" value={form.related} onChange={(e) => setForm({ ...form, related: e.target.value })} placeholder="e.g. OF-DEC-0412 or BK-10392" className={`${input} h-[46px]`} />
          </label>
          <label className="flex flex-col gap-2 text-sm font-semibold">
            Details
            <textarea rows={5} value={form.details} onChange={(e) => setForm({ ...form, details: e.target.value })} className={`${input} resize-y py-3 !font-normal`} />
          </label>
          <label className="flex flex-wrap items-center gap-3 rounded-xl border-2 border-dashed border-slate-300 p-3.5 text-sm text-slate-600">
            <b className="text-navy">Attach files</b>
            <input type="file" multiple className="ml-auto max-w-full text-[13px]" />
          </label>
          <div className="flex justify-end">
            <button type="submit" className={`${dbtn.primary} min-h-12 px-6 text-[15px]`}>
              Submit ticket
            </button>
          </div>
        </form>

        <aside className="flex min-w-0 flex-[1_1_320px] flex-col gap-4">
          <section className="flex flex-col gap-2.5 rounded-[14px] bg-white p-5">
            <h2 className="m-0 text-[17px] font-bold">Your tickets</h2>
            {tickets.map((t) => {
              const respond = t.tone === "respond";
              return (
                <div key={t.id} className={`flex flex-col gap-1 rounded-[10px] border p-3 ${respond ? "border-red-200 bg-red-50" : "border-slate-200"}`}>
                  <span className="flex justify-between gap-2">
                    <b className="text-sm">{t.title}</b>
                    <span className={`h-fit rounded-md px-2 py-0.5 text-xs font-bold ${respond ? "bg-red-700 text-white" : "bg-peach text-rust"}`}>{t.status}</span>
                  </span>
                  <span className="text-[13px] text-slate-600">{t.note}</span>
                </div>
              );
            })}
          </section>
          <section className="flex flex-col gap-2 rounded-[14px] bg-navy p-5 text-sm leading-normal text-white">
            <b className="text-base">Training</b>
            <span className="text-slate-300">15-minute walkthrough for new sales staff: the price round, confirming stock and closing bookings.</span>
            <button
              type="button"
              onClick={() => toast("Training request sent — we’ll call to fix a time (demo).")}
              className="cursor-pointer self-start border-0 bg-transparent p-0 text-sm font-semibold text-white underline hover:text-brand-soft"
            >
              Book a session
            </button>
          </section>
        </aside>
      </div>
    </DealerMain>
  );
}
