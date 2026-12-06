"use client";

/*
 * RateDealerForm — the Rate your dealer page body.
 *
 * State:
 *   overall – overall star rating (0 = not picked yet; Submit stays hidden)
 *   cats    – star rating for each of the 4 categories
 *   tags    – selected "What stood out?" chips
 *   text    – the written review
 *   done    – true after Submit → shows the "Thanks for rating!" card
 *
 * The review box warns if it contains a phone number, email or link
 * (CARNEX keeps buyer–dealer contact on the platform).
 * API-ready: submit() is where POST /api/bookings/:id/rating would go.
 */

import Link from "next/link";
import { useState } from "react";
import { Stars } from "../Stars";
import { btn } from "../ui";
import { AL } from "@/app/data/after-login/routes";
import { USER } from "@/app/data/after-login/user";

const LABELS = ["Tap a star", "Poor", "Below average", "Okay", "Good", "Excellent"];

const CATEGORIES = [
  { id: "price", title: "Price honesty", desc: "Final invoice matched the offer — no surprise charges" },
  { id: "delivery", title: "Delivery on time", desc: "Car arrived by the promised date" },
  { id: "comm", title: "Communication", desc: "Clear, quick replies and paperwork help" },
  { id: "showroom", title: "Delivery-day experience", desc: "Car condition, handover and staff" },
];

const TAGS = ["No hidden charges", "On-time delivery", "Helpful staff", "Quick paperwork", "Clean car at delivery", "Pushed accessories", "Delivery delayed", "Slow replies"];

/* Phone number, email address or web link → show the warning. */
const CONTACT_PATTERN = /(\+?91[\s-]?)?[6-9](?:[\s-]?\d){9}\b|[\w.+-]+@[\w-]+\.[a-z]|https?:\/\/|www\./i;

const card = "flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:px-7 sm:py-[26px]";

export function RateDealerForm() {
  const [overall, setOverall] = useState(0);
  const [cats, setCats] = useState({ price: 0, delivery: 0, comm: 0, showroom: 0 });
  const [tags, setTags] = useState([]);
  const [text, setText] = useState("");
  const [showName, setShowName] = useState(true);
  const [done, setDone] = useState(false);

  const flagged = CONTACT_PATTERN.test(text);
  const toggleTag = (t) => setTags((cur) => (cur.includes(t) ? cur.filter((x) => x !== t) : [...cur, t]));

  // ---------- "Thanks" state ----------
  if (done) {
    return (
      <section className="flex flex-col items-center gap-3 rounded-2xl border border-slate-200 bg-white p-8 text-center sm:p-10">
        <span aria-hidden="true" className="flex size-16 items-center justify-center rounded-full bg-blue-100 text-[30px] font-bold text-blue-900">
          ✓
        </span>
        <h2 className="m-0 font-display text-[26px] font-bold">Thanks for rating!</h2>
        <Stars value={overall} size={28} />
        <span className="max-w-[520px] text-[15px] text-slate-600">
          Your {overall}-star review will appear on this dealer’s offers within a few minutes after a quick check.
        </span>
        <div className="mt-1.5 flex flex-wrap justify-center gap-2.5">
          <Link href={AL.myBookings} className={btn.navy}>
            Back to bookings
          </Link>
          <button type="button" onClick={() => setDone(false)} className={btn.ghost}>
            Edit rating
          </button>
        </div>
      </section>
    );
  }

  // ---------- Form state ----------
  return (
    <div className="flex flex-wrap items-start gap-5">
      <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-5">
        <section className={card}>
          <h2 className="m-0 text-[19px] font-bold">Overall experience</h2>
          <div className="flex flex-wrap items-center gap-1.5">
            <Stars value={overall} onPick={setOverall} size={40} label="Overall rating" />
            <b className="ml-2.5 text-lg">{LABELS[overall]}</b>
          </div>
        </section>

        <section className={card}>
          <h2 className="m-0 text-[19px] font-bold">Rate each part</h2>
          {CATEGORIES.map((c) => (
            <div key={c.id} className="flex flex-wrap items-center justify-between gap-2.5 border-t border-slate-200 py-2.5">
              <div className="flex flex-col gap-0.5">
                <b className="text-[15px]">{c.title}</b>
                <span className="text-[13px] text-slate-600">{c.desc}</span>
              </div>
              <Stars value={cats[c.id]} onPick={(n) => setCats((cur) => ({ ...cur, [c.id]: n }))} label={c.title} />
            </div>
          ))}
        </section>

        <section className={card}>
          <h2 className="m-0 text-[19px] font-bold">What stood out?</h2>
          <div className="flex flex-wrap gap-2">
            {TAGS.map((t) => {
              const on = tags.includes(t);
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => toggleTag(t)}
                  aria-pressed={on}
                  className={`min-h-[38px] cursor-pointer rounded-full border px-3.5 text-[13px] font-semibold transition-colors ${
                    on ? "border-navy bg-navy text-white" : "border-slate-300 bg-white text-navy hover:border-navy"
                  }`}
                >
                  {t}
                </button>
              );
            })}
          </div>
          <label className="flex flex-col gap-2 text-sm font-semibold">
            <span>
              Write a review <span className="font-medium text-slate-600">(optional)</span>
            </span>
            <textarea
              rows={4}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="How was the price, paperwork and delivery day?"
              className="resize-y rounded-[10px] border border-slate-200 bg-slate-100 p-3 text-[15px] font-medium outline-none focus:border-brand focus:bg-white"
            />
          </label>
          {flagged && (
            <div role="status" className="rounded-[10px] border border-orange-200 bg-cream px-3 py-2 text-[13px] text-rust">
              Please don’t include phone numbers, emails or links — they’ll be removed before your review is published.
            </div>
          )}
          <label className="flex cursor-pointer items-center gap-3 text-sm">
            <input type="checkbox" checked={showName} onChange={(e) => setShowName(e.target.checked)} className="size-5 flex-none accent-navy" />
            Show my review as “{USER.shortName}” (uncheck to post as “Verified buyer”)
          </label>
        </section>

        {overall > 0 ? (
          <button type="button" onClick={() => setDone(true)} className={`${btn.primary} min-h-[52px] self-start px-7 text-base`}>
            Submit rating
          </button>
        ) : (
          <span className="text-sm text-slate-600">Pick an overall star rating to submit.</span>
        )}
      </div>

      {/* ---------- Sidebar ---------- */}
      <aside className="flex min-w-0 flex-[1_1_300px] flex-col gap-4">
        <div className="flex flex-col gap-2.5 rounded-2xl border border-slate-200 bg-white p-[22px]">
          <span className="text-xs font-bold tracking-[1px] text-slate-600">YOUR BOOKING</span>
          <b className="text-[17px]">Hyundai i20 Asta(O) 1.2 IVT · Fiery Red</b>
          <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-3.5 gap-y-1.5 text-sm">
            <dt className="text-slate-600">Dealer</dt>
            <dd className="m-0 font-semibold">[Dealership name]</dd>
            <dt className="text-slate-600">Booking</dt>
            <dd className="m-0 font-semibold">BK-10286</dd>
            <dt className="text-slate-600">Delivered</dt>
            <dd className="m-0 font-semibold">14 Nov 2026</dd>
            <dt className="text-slate-600">Invoice</dt>
            <dd className="m-0 font-semibold text-blue-900">Matched your offer ✓</dd>
          </dl>
        </div>
        <div className="flex flex-col gap-2 rounded-2xl bg-navy p-[22px] text-sm leading-normal text-white">
          <b className="text-base">Only real buyers can rate</b>
          <span className="text-slate-300">
            Ratings are open only after a delivered, invoiced booking — so every review on CARNEX is from a verified buyer. Dealers can reply but can’t edit or remove your
            review.
          </span>
        </div>
      </aside>
    </div>
  );
}
