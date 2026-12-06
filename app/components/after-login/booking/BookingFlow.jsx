"use client";

/*
 * BookingFlow — the "Book with HiXXXXXR" page (design screen C4).
 *
 * Three steps:
 *   1. Dealer confirms stock   (waiting… or ✓ confirmed)
 *   2. Pickup or home delivery (radio choice)
 *   3. Pay the booking amount  (locked until stock is confirmed)
 *
 * State:
 *   stage    – "waiting" | "confirmed"  (preview toggle; real app: from API)
 *   mode     – "direct" | "hold" payment mode (preview toggle; real app: from admin settings)
 *   delivery – "home" | "pickup"
 *   agreed   – the "I have read the rules" checkbox; unlocks "Continue to payment"
 *
 * "Continue to payment" passes the mode in the URL (?mode=hold) so the
 * Payment page shows the same wording.
 */

import Link from "next/link";
import { useState } from "react";
import { Lock } from "lucide-react";
import { useToast } from "@/app/components/AppProviders";
import { PreviewToggle } from "../PreviewToggle";
import { BackLink, StatusPill } from "../ui";
import { AL } from "@/app/data/after-login/routes";
import { DEALER_MASK, MODE_TEXT, OFFER_SUMMARY, PAYMENT_MODE_OPTIONS } from "@/app/data/after-login/booking";

const STAGES = [
  { id: "waiting", label: "Waiting for dealer" },
  { id: "confirmed", label: "Stock confirmed" },
];

/* Numbered circle at the start of each step heading. */
function StepNumber({ n, tone = "navy" }) {
  const styles = { navy: "bg-navy text-white", orange: "bg-brand text-navy", grey: "bg-slate-200 text-slate-600" }[tone];
  return <span className={`flex size-8 flex-none items-center justify-center rounded-full text-sm font-bold ${styles}`}>{n}</span>;
}

/* One box in the 3-box "Offer chosen → Checking stock → Payment" row. */
function ProgressBox({ title, text, active, muted }) {
  return (
    <li
      aria-current={active ? "step" : undefined}
      className={`flex flex-col gap-1 rounded-xl px-3.5 py-3 ${active ? "border border-orange-200 bg-cream text-rust" : "bg-slate-100"} ${muted ? "text-slate-600" : ""}`}
    >
      <b>{title}</b>
      <span className={`text-[13px] ${active ? "" : "text-slate-600"}`}>{text}</span>
    </li>
  );
}

export function BookingFlow() {
  const toast = useToast();
  const [stage, setStage] = useState("waiting");
  const [mode, setMode] = useState("direct");
  const [delivery, setDelivery] = useState("home");
  const [agreed, setAgreed] = useState(false);

  const waiting = stage === "waiting";
  const t = MODE_TEXT[mode];

  return (
    <>
      <div className="flex flex-col gap-1.5">
        <BackLink href={AL.quotes("creta")}>Back to offers</BackLink>
        <h1 className="m-0 font-display text-[28px] font-bold sm:text-[34px]">Book with {DEALER_MASK}</h1>
        <p className="m-0 text-base text-slate-600">
          {waiting
            ? "You chose this offer. The dealership is checking that your exact car is in stock — payment opens once it confirms."
            : "The dealership has confirmed your car is in stock and reserved it. You can now pay the booking amount."}
        </p>
      </div>
      <PreviewToggle label="PREVIEW STATE" options={STAGES} value={stage} onChange={setStage} />
      <PreviewToggle label="PAYMENT MODE (SUPER ADMIN)" options={PAYMENT_MODE_OPTIONS} value={mode} onChange={setMode} />

      <div className="flex flex-wrap items-start gap-6">
        <div className="flex min-w-0 flex-[999_1_640px] flex-col gap-5">
          {/* ---------- Step 1 ---------- */}
          {waiting ? (
            <section className="flex flex-col gap-4 rounded-2xl border-2 border-brand bg-white p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <StepNumber n={1} tone="orange" />
                  <h2 className="m-0 text-xl font-bold">Waiting for the dealer to confirm stock</h2>
                </div>
                <span className="rounded-full border border-orange-200 bg-cream px-3 py-1.5 text-[13px] font-bold text-rust">20h 43m left to confirm</span>
              </div>
              <ol aria-label="Stock check progress" className="m-0 grid list-none gap-2.5 p-0 text-sm sm:grid-cols-3">
                <ProgressBox title="✓ Offer chosen" text="13 Nov, 10:05 AM" />
                <ProgressBox title="Checking stock…" text="Dealer is checking Atlas White SX(O)" active />
                <ProgressBox title="Payment" text="Opens after confirmation" muted />
              </ol>
              <div role="progressbar" aria-label="Confirmation window used" aria-valuenow={14} aria-valuemin={0} aria-valuemax={100} className="h-2 overflow-hidden rounded-full bg-slate-200">
                <div className="h-full w-[14%] bg-brand" />
              </div>
              <span className="text-[13px] leading-normal text-slate-600">
                We’ll notify you by email and SMS the moment the dealer confirms. You pay nothing until then. If the car isn’t available or the dealer doesn’t reply in 24 hours, you
                can pick the next best offer at no cost.
              </span>
              <div className="flex flex-wrap gap-3">
                <Link
                  href={AL.quotes("creta")}
                  className="flex min-h-11 items-center rounded-[10px] border border-slate-300 bg-white px-[18px] text-sm font-semibold text-navy no-underline hover:border-navy hover:text-navy"
                >
                  Choose a different offer
                </Link>
              </div>
            </section>
          ) : (
            <section className="flex flex-col gap-4 rounded-2xl border-2 border-navy bg-white p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <StepNumber n={1} />
                  <h2 className="m-0 text-xl font-bold">Dealer confirms your car is in stock</h2>
                </div>
                <span className="rounded-full bg-blue-100 px-3 py-1.5 text-[13px] font-bold text-blue-900">✓ Confirmed in 3h 12m</span>
              </div>
              <ol aria-label="Stock check progress" className="m-0 grid list-none gap-2.5 p-0 text-sm sm:grid-cols-3">
                <ProgressBox title="✓ Offer chosen" text="13 Nov, 10:05 AM" />
                <ProgressBox title="✓ Stock confirmed" text="13 Nov, 1:17 PM" />
                <ProgressBox title="Payment unlocked" text="Car held for you till 15 Nov, 1:17 PM" active />
              </ol>
              <dl className="m-0 grid gap-3.5 text-sm [grid-template-columns:repeat(auto-fit,minmax(180px,1fr))]">
                {[
                  ["CAR", "SX(O) Turbo DCT · Atlas White"],
                  ["RESERVED", "VIN ending 4F21 · held 48h"],
                  ["DELIVERY", "2 Dec 2026"],
                ].map(([k, v]) => (
                  <div key={k} className="flex flex-col gap-0.5">
                    <dt className="text-xs font-bold text-slate-600">{k}</dt>
                    <dd className="m-0 font-semibold">{v}</dd>
                  </div>
                ))}
              </dl>
              <span className="text-[13px] leading-normal text-slate-600">
                You pay nothing until the dealer confirms. Dealers have 24 hours to confirm — if your car isn’t available, pick the next offer at no cost.
              </span>
            </section>
          )}

          {/* ---------- Step 2 ---------- */}
          <section className="flex flex-col gap-4 rounded-2xl bg-white p-5 sm:p-7">
            <div className="flex items-center gap-3">
              <StepNumber n={2} />
              <h2 className="m-0 text-xl font-bold">Pickup or home delivery</h2>
            </div>
            <div className="grid gap-3 [grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr))]">
              {[
                { id: "home", title: "Home delivery", text: "Offered by this dealer within Noida · no extra charge in offer" },
                { id: "pickup", title: "Showroom pickup", text: "At the dealership showroom" },
              ].map((o) => (
                <label
                  key={o.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-xl p-4 ${delivery === o.id ? "border-2 border-navy" : "border border-slate-300 hover:border-slate-400"}`}
                >
                  <input type="radio" name="delivery" checked={delivery === o.id} onChange={() => setDelivery(o.id)} className="mt-0.5 size-5 flex-none accent-navy" />
                  <span className="flex flex-col gap-1">
                    <b>{o.title}</b>
                    <span className="text-sm text-slate-600">{o.text}</span>
                  </span>
                </label>
              ))}
            </div>
          </section>

          {/* ---------- Step 3 ---------- */}
          {waiting ? (
            <section aria-disabled="true" className="flex flex-col gap-3.5 rounded-2xl border border-dashed border-slate-300 bg-white p-5 sm:p-7">
              <div className="flex flex-wrap items-center gap-3">
                <StepNumber n={3} tone="grey" />
                <h2 className="m-0 text-xl font-bold text-slate-600">Pay the booking amount</h2>
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600">Locked</span>
              </div>
              <div className="flex items-start gap-3.5 rounded-xl bg-slate-100 p-[18px]">
                <Lock className="size-7 flex-none text-slate-600" strokeWidth={2} aria-hidden="true" />
                <span className="flex flex-col gap-1 text-sm leading-normal text-slate-600">
                  <b className="text-[15px] text-navy">Payment opens after the dealer confirms stock</b>
                  Dealer payment details, the amount and the upload form appear here only once your exact car is confirmed and reserved. Don’t pay anyone before that.
                </span>
              </div>
            </section>
          ) : (
            <section className="flex flex-col gap-[18px] rounded-2xl bg-white p-5 sm:p-7">
              <div className="flex flex-wrap items-center gap-3">
                <StepNumber n={3} />
                <h2 className="m-0 text-xl font-bold">Pay the booking amount</h2>
                <StatusPill tone="blue">Unlocked · stock confirmed</StatusPill>
              </div>
              <div className="grid gap-4 rounded-xl bg-slate-100 p-[18px] [grid-template-columns:repeat(auto-fit,minmax(min(220px,100%),1fr))]">
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-bold text-slate-600">BOOKING AMOUNT</span>
                  <b className="font-display text-[26px]">₹25,000</b>
                  <span className="text-xs text-slate-600">Set by this dealer for this car</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-bold text-slate-600">PAID TO</span>
                  <b>{t.paidTo}</b>
                  <span className="text-[13px] text-slate-600">{t.paidSub}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-bold text-slate-600">HOW YOU PAY</span>
                  <b>Razorpay secure checkout</b>
                  <span className="text-[13px] text-slate-600">UPI, card, net banking or wallet</span>
                </div>
              </div>
              <div className="flex flex-col gap-2 rounded-xl border border-orange-200 bg-cream px-[18px] py-4 text-sm leading-relaxed">
                <b className="text-[15px]">Read before you pay</b>
                <span>• {t.rule1}</span>
                <span>
                  • The dealer’s full name and contact details are shown <b>24 hours after your payment</b>, once the free-cancellation window ends. Until then, talk to the dealer
                  through CARNEX.
                </span>
                <span>• The dealer has already confirmed your car is in stock, so it stays reserved for you once you pay. You get a CARNEX payment receipt right away.</span>
                <span>• {t.rule2}</span>
                <span>• {t.rule3}</span>
              </div>
              <label className="flex cursor-pointer items-start gap-3 text-sm leading-normal">
                <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-px size-5 flex-none accent-navy" />I have read the booking
                amount, recipient and refund rules above.
              </label>
              <div className="flex flex-wrap items-center justify-end gap-3">
                {!agreed && <span className="text-[13px] text-slate-600">Tick the box above to continue</span>}
                {agreed ? (
                  <Link
                    href={`${AL.payment}?mode=${mode}`}
                    className="flex min-h-[52px] items-center rounded-[10px] bg-brand px-7 text-base font-bold text-navy no-underline hover:bg-[#ff6a1f] hover:text-navy"
                  >
                    Continue to payment →
                  </Link>
                ) : (
                  <span aria-disabled="true" className="flex min-h-[52px] cursor-not-allowed items-center rounded-[10px] bg-slate-300 px-7 text-base font-bold text-slate-600">
                    Continue to payment →
                  </span>
                )}
              </div>
            </section>
          )}
        </div>

        {/* ---------- Sidebar ---------- */}
        <aside className="flex min-w-0 flex-[1_1_340px] flex-col gap-4">
          <div className="flex flex-col gap-3.5 rounded-2xl bg-white p-6">
            <span className="text-xs font-bold tracking-[1px] text-slate-600">YOUR CHOSEN OFFER</span>
            <div className="font-display text-xl font-semibold">{OFFER_SUMMARY.car}</div>
            <dl className="m-0 grid grid-cols-[1fr_auto] gap-2 text-sm">
              {OFFER_SUMMARY.lines.map((l) => (
                <div key={l.label} className="contents">
                  <dt className="text-slate-600">{l.label}</dt>
                  <dd className="m-0 text-right">{l.amount}</dd>
                </div>
              ))}
              <div className="col-span-2 flex justify-between gap-4 border-t border-slate-200 pt-2.5 font-bold">
                <dt>Total on-road</dt>
                <dd className="m-0 text-right">{OFFER_SUMMARY.total}</dd>
              </div>
            </dl>
            <div className="flex flex-col gap-1.5 rounded-[10px] bg-slate-100 px-3.5 py-3 text-sm">
              <span>
                <b>Delivery by</b> {waiting ? "2 Dec 2026 · awaiting stock check" : "2 Dec 2026 · in stock"}
              </span>
              <span>
                <b>Price valid</b> till 30 Nov
              </span>
            </div>
            <button
              type="button"
              onClick={() => toast("The offer PDF needs the backend — preview only.")}
              className="cursor-pointer self-start border-0 bg-transparent p-0 text-sm font-semibold text-navy underline hover:text-brand-dark"
            >
              Download offer PDF
            </button>
          </div>
          <div className="flex flex-col gap-2.5 rounded-2xl bg-navy p-[22px] text-sm leading-relaxed text-white">
            <b className="text-base">Dealer details unlock after 24 hours</b>
            <span className="text-slate-300">You’ll see {DEALER_MASK}’s full name, sales contact and phone 24 hours after your payment is verified.</span>
            <b className="mt-1.5 text-base">Your price is locked</b>
            <span className="text-slate-300">
              The dealer can’t change its own lines while the offer is valid. If anything new shows up at the showroom, don’t sign — report it here.
            </span>
            <Link href={AL.ticket} className="self-start font-semibold text-white hover:text-brand-soft">
              Report a problem
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}
