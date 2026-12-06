"use client";

/*
 * RaiseTicketForm — the "Raise a ticket" form on Contact support.
 *
 * State: `topic` (selected radio, gets the thick navy border), `details`
 * (textarea) and `files` (names of attached files, shown under the box).
 *
 * Frontend only: submitting doesn't send anything — it just opens the
 * sample ticket page. API-ready: POST the form values to /api/tickets in
 * handleSubmit, then navigate to the new ticket's page.
 */

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Paperclip } from "lucide-react";
import { AL } from "@/app/data/after-login/routes";
import { RELATED_BOOKINGS, TICKET_TOPICS } from "@/app/data/after-login/support";

const fieldClass =
  "rounded-[10px] border border-slate-200 bg-slate-100 text-[15px] font-normal text-navy outline-none transition-[border-color,box-shadow] focus:border-brand focus:bg-white focus:shadow-[0_0_0_3px_rgba(255,85,0,0.18)]";

export function RaiseTicketForm() {
  const router = useRouter();
  const [topic, setTopic] = useState(TICKET_TOPICS[0]);
  const [details, setDetails] = useState("");
  const [files, setFiles] = useState([]);

  function handleSubmit(e) {
    e.preventDefault(); // stop the browser's own form submit (page reload)
    router.push(AL.ticket);
  }

  return (
    <form onSubmit={handleSubmit} className="flex min-w-0 flex-[999_1_600px] flex-col gap-[18px] rounded-2xl bg-white p-5 sm:p-7">
      <h2 className="m-0 text-xl font-bold">Raise a ticket</h2>

      <fieldset className="m-0 border-0 p-0">
        <legend className="mb-2.5 text-sm font-semibold">What’s it about?</legend>
        <div className="grid gap-2 [grid-template-columns:repeat(auto-fit,minmax(200px,1fr))]">
          {TICKET_TOPICS.map((t) => (
            <label
              key={t}
              className={`flex min-h-12 cursor-pointer items-center gap-2.5 rounded-[10px] px-3.5 text-sm font-semibold transition-colors ${
                topic === t ? "border-2 border-navy" : "border border-slate-300 hover:border-slate-400"
              }`}
            >
              <input type="radio" name="topic" checked={topic === t} onChange={() => setTopic(t)} className="accent-navy" />
              {t}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="flex flex-col gap-2 text-sm font-semibold">
        Related booking or request
        <select name="booking" className={`${fieldClass} h-12 px-3 font-medium`}>
          {RELATED_BOOKINGS.map((b) => (
            <option key={b}>{b}</option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-2 text-sm font-semibold">
        Tell us what happened
        <textarea
          rows={5}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="e.g. The showroom added a ₹4,500 “handling charge” that wasn’t in my booked offer."
          className={`${fieldClass} resize-y p-3`}
        />
      </label>

      {/* File picker: we only show the chosen file names (nothing is uploaded). */}
      <label className="flex cursor-pointer flex-wrap items-center gap-3.5 rounded-xl border-2 border-dashed border-slate-300 p-4 text-sm text-slate-600 transition-colors hover:border-slate-400">
        <Paperclip className="size-6 flex-none text-navy" strokeWidth={2} aria-hidden="true" />
        <span className="min-w-0 flex-1">
          <b className="text-navy">Attach invoice, photos or screenshots</b> · up to 5 files
          {files.length > 0 && <span className="mt-1 block text-[13px] text-navy">{files.join(", ")}</span>}
        </span>
        <input
          type="file"
          multiple
          onChange={(e) => setFiles([...e.target.files].slice(0, 5).map((f) => f.name))}
          className="max-w-full text-[13px]"
        />
      </label>

      <div className="rounded-xl border border-orange-200 bg-cream px-4 py-3.5 text-sm leading-normal">
        <b>At the showroom right now?</b> Don’t sign or pay anything extra. We’ll call the dealer while you wait.
      </div>

      <div className="flex justify-end">
        <button type="submit" className="flex min-h-[52px] cursor-pointer items-center rounded-[10px] border-0 bg-brand px-7 text-base font-bold text-navy transition-colors hover:bg-[#ff6a1f]">
          Submit ticket
        </button>
      </div>
    </form>
  );
}
