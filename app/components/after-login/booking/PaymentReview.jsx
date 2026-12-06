"use client";

/*
 * PaymentReview — "Review & pay booking amount" (design screen C4b).
 *
 * Shows the full on-road price breakdown, a coupon box, and the pay button.
 *
 * State:
 *   mode    – payment mode ("direct" / "hold"); starts from the URL (?mode=)
 *   code    – what the buyer typed in the coupon box
 *   applied – the coupon code that is currently applied (or null)
 *   error   – coupon error message
 *   agreed  – refund-rules checkbox; the pay button only works when ticked
 *   paid    – true after "Pay" → shows the success card
 *
 * IMPORTANT: no real payment happens. "Pay with Razorpay" only flips `paid`
 * to show the success screen. API-ready: create a Razorpay order on the
 * server and open its checkout inside pay() later.
 */

import Link from "next/link";
import { useState } from "react";
import { Lock } from "lucide-react";
import { PreviewToggle } from "../PreviewToggle";
import { Breadcrumb, btn, inr } from "../ui";
import { AL } from "@/app/data/after-login/routes";
import { USER } from "@/app/data/after-login/user";
import { BOOKING_AMOUNT, COUPONS, MODE_TEXT, ON_ROAD, PAYMENT_MODE_OPTIONS, PRICE } from "@/app/data/after-login/booking";

/* Check a coupon code. Returns an error message, or null when it's OK. */
function couponError(code) {
  if (!code) return "Enter a coupon code.";
  const c = COUPONS.find((x) => x.code === code);
  if (!c) return `“${code}” isn’t a valid coupon.`;
  if (c.expired) return `${c.code} has expired.`;
  if (c.min && ON_ROAD < c.min) return `${c.code} needs an on-road price above ${inr(c.min)}.`;
  return null;
}

export function PaymentReview({ initialMode = "direct" }) {
  const [mode, setMode] = useState(initialMode);
  const [code, setCode] = useState("");
  const [applied, setApplied] = useState(null);
  const [error, setError] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [paid, setPaid] = useState(false);

  const t = MODE_TEXT[mode];
  const coupon = COUPONS.find((c) => c.code === applied);
  const save = coupon ? coupon.value : 0;
  const total = ON_ROAD - save;

  function tryApply(raw) {
    const clean = (raw || "").trim().toUpperCase();
    const err = couponError(clean);
    if (err) return setError(err);
    setApplied(clean);
    setCode(clean);
    setError("");
  }

  // Rows of the price table. `tone` colours savings blue and the coupon orange.
  const lines = [
    { label: "Ex-showroom price", note: "Matches the reference price", amount: inr(PRICE.ex) },
    { label: "Dealer discount", note: "Cash discount", amount: `− ${inr(PRICE.disc)}`, tone: "save" },
    { label: "Manufacturer benefit", note: "Open to all buyers", amount: `− ${inr(PRICE.oem)}`, tone: "save" },
    { label: "Registration, road tax & RTO", note: "Set by UP government", amount: inr(PRICE.rto) },
    { label: "Insurance (1 yr OD + 3 yr TP)", note: "Optional — you may buy elsewhere", amount: inr(PRICE.ins) },
    { label: "Accessories", note: "Mats, mud flaps, perfume", amount: inr(PRICE.acc) },
    { label: "Special offer: ceramic coating", note: "Worth ₹12,000 · free with this offer", amount: "₹0", tone: "save" },
    { label: "Handling / logistics", note: "Not charged by this dealer", amount: "₹0" },
    ...(coupon ? [{ label: `Coupon ${coupon.code}`, note: coupon.note, amount: `− ${inr(save)}`, tone: "coupon" }] : []),
  ];
  const toneClass = { save: "text-blue-900", coupon: "font-bold text-brand-dark" };

  return (
    <>
      <div className="flex flex-col gap-1.5">
        <Breadcrumb
          items={[
            { label: "Offers", href: AL.quotes("creta") },
            { label: "Booking", href: AL.booking },
            { label: "Payment" },
          ]}
        />
        <h1 className="m-0 font-display text-[26px] font-bold sm:text-[32px]">Review &amp; pay booking amount</h1>
        <span className="text-[15px] text-slate-600">Hyundai Creta SX(O) 1.5 Turbo DCT · Atlas White · offer from HiXXXXXR</span>
      </div>

      <ol aria-label="Booking progress" className="m-0 grid list-none gap-2.5 p-0 text-sm font-semibold sm:grid-cols-3">
        <li className="rounded-xl bg-blue-100 px-4 py-3 text-blue-900">✓ Stock confirmed · VIN …4F21 held</li>
        <li aria-current={paid ? undefined : "step"} className={`rounded-xl px-4 py-3 ${paid ? "bg-blue-100 text-blue-900" : "bg-navy text-white"}`}>
          {paid ? "✓ Payment" : "2 · Payment"}
        </li>
        <li aria-current={paid ? "step" : undefined} className={`rounded-xl px-4 py-3 ${paid ? "bg-navy text-white" : "border border-slate-200 bg-white text-slate-600"}`}>
          3 · Booking confirmed
        </li>
      </ol>
      <PreviewToggle label="PREVIEW · PAYMENT MODE (SET BY SUPER ADMIN)" options={PAYMENT_MODE_OPTIONS} value={mode} onChange={setMode} />

      {paid ? (
        /* ---------- Success ---------- */
        <section className="flex flex-col items-center gap-3 rounded-2xl border border-slate-200 bg-white p-8 text-center sm:p-10">
          <span aria-hidden="true" className="flex size-16 items-center justify-center rounded-full bg-blue-100 text-[30px] font-bold text-blue-900">
            ✓
          </span>
          <h2 className="m-0 font-display text-[26px] font-bold">{t.doneTitle}</h2>
          <span className="max-w-[560px] text-[15px] text-slate-600">
            {t.doneText} {coupon ? `Coupon ${coupon.code} (${inr(save)}) is applied to your balance at delivery.` : ""} Dealer details unlock 24 hours after payment.
          </span>
          <span role="status" className="flex items-center gap-2 rounded-[10px] bg-blue-100 px-3.5 py-2.5 text-sm font-semibold text-blue-900">
            ✓ Computer-generated invoice CNX-INV-2026-001842 emailed to {USER.email}
          </span>
          <div className="mt-1.5 flex flex-wrap justify-center gap-2.5">
            <Link href={AL.invoiceEmail} className={btn.outline}>
              Download invoice
            </Link>
            <Link href={AL.tracking} className={btn.primary}>
              Track booking
            </Link>
            <Link href={AL.myBookings} className={btn.outline}>
              My bookings
            </Link>
          </div>
        </section>
      ) : (
        <div className="flex flex-wrap items-start gap-5">
          <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-5">
            {/* ---------- Price breakdown ---------- */}
            <section className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:px-7 sm:py-[26px]">
              <div className="flex flex-wrap items-baseline justify-between gap-2.5">
                <h2 className="m-0 text-[19px] font-bold">Full price breakdown</h2>
                <span className="text-[13px] text-slate-600">Checked by CARNEX · lines add up</span>
              </div>
              <table className="w-full border-collapse text-[15px]">
                <caption className="sr-only">On-road price breakdown</caption>
                <tbody>
                  {lines.map((l) => (
                    <tr key={l.label} className="border-t border-slate-100">
                      <th scope="row" className={`py-[11px] pr-3 text-left font-medium ${toneClass[l.tone] || ""}`}>
                        {l.label}
                        <span className="block text-xs font-medium text-slate-600">{l.note}</span>
                      </th>
                      <td className={`whitespace-nowrap py-[11px] text-right font-medium ${toneClass[l.tone] || ""}`}>{l.amount}</td>
                    </tr>
                  ))}
                  <tr className="border-t-2 border-navy">
                    <th scope="row" className="py-3.5 text-left text-[17px]">Total on-road price</th>
                    <td className="py-3.5 text-right font-display text-2xl font-bold">{inr(total)}</td>
                  </tr>
                </tbody>
              </table>
              <div className="grid gap-3 [grid-template-columns:repeat(auto-fit,minmax(min(200px,100%),1fr))]">
                <div className="flex flex-col gap-1 rounded-xl border-2 border-brand bg-cream px-4 py-3.5">
                  <span className="text-xs font-bold tracking-[1px] text-rust">PAY NOW · BOOKING AMOUNT (SET BY DEALER)</span>
                  <b className="font-display text-[26px]">{inr(BOOKING_AMOUNT)}</b>
                  <span className="text-xs text-rust">{t.payNote}</span>
                </div>
                <div className="flex flex-col gap-1 rounded-xl bg-slate-100 px-4 py-3.5">
                  <span className="text-xs font-bold tracking-[1px] text-slate-600">BALANCE AT DELIVERY</span>
                  <b className="font-display text-[26px]">{inr(total - BOOKING_AMOUNT)}</b>
                  <span className="text-xs text-slate-600">Pay the dealer before handover · loan or cash</span>
                </div>
              </div>
            </section>

            {/* ---------- Secure payment ---------- */}
            <section className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:px-7 sm:py-[26px]">
              <h2 className="m-0 text-[19px] font-bold">Secure payment</h2>
              <div className="flex items-start gap-3 text-sm leading-normal text-slate-600">
                <Lock className="size-[22px] flex-none text-navy" strokeWidth={2} aria-hidden="true" />
                <span>{t.how}</span>
              </div>
              <div className="grid gap-3 rounded-xl bg-slate-100 px-4 py-3.5 text-sm [grid-template-columns:repeat(auto-fit,minmax(min(200px,100%),1fr))]">
                <div className="flex flex-col gap-0.5">
                  <span className="text-xs font-bold text-slate-600">PAID TO</span>
                  <b>{t.payPaidTo}</b>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-xs font-bold text-slate-600">RECEIPT</span>
                  <b>CARNEX invoice emailed instantly</b>
                </div>
              </div>
              <label className="flex cursor-pointer items-start gap-3 text-sm leading-normal">
                <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-px size-5 flex-none accent-navy" />
                {t.agree}
              </label>
            </section>
          </div>

          {/* ---------- Sidebar: coupons + pay ---------- */}
          <aside className="flex min-w-0 flex-[1_1_340px] flex-col gap-4 lg:sticky lg:top-4">
            <section className="flex flex-col gap-3.5 rounded-2xl border border-slate-200 bg-white p-[22px]">
              <h2 className="m-0 text-lg font-bold">Apply coupon</h2>
              <div className="flex gap-2">
                <label className="flex min-w-0 flex-1">
                  <span className="sr-only">Coupon code</span>
                  <input
                    type="text"
                    value={code}
                    onChange={(e) => {
                      setCode(e.target.value);
                      setError("");
                    }}
                    onKeyDown={(e) => e.key === "Enter" && tryApply(code)}
                    placeholder="Enter code"
                    className="h-12 w-full min-w-0 rounded-[10px] border border-slate-300 bg-white px-3.5 text-[15px] font-semibold uppercase text-navy outline-none placeholder:normal-case focus:border-brand"
                  />
                </label>
                <button type="button" onClick={() => tryApply(code)} className="min-h-12 cursor-pointer rounded-[10px] border-0 bg-navy px-[18px] text-sm font-bold text-white hover:bg-navy-raised">
                  Apply
                </button>
              </div>
              {error && (
                <span role="alert" className="text-[13px] font-semibold text-red-700">
                  {error}
                </span>
              )}
              {coupon && (
                <div role="status" className="flex items-center justify-between gap-2.5 rounded-xl bg-blue-100 px-3.5 py-3">
                  <span className="text-sm text-blue-900">
                    <b>{coupon.code}</b> applied · you save {inr(save)}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setApplied(null);
                      setCode("");
                    }}
                    className="cursor-pointer border-0 bg-transparent text-[13px] font-bold text-blue-900 underline"
                  >
                    Remove
                  </button>
                </div>
              )}
              <div className="flex flex-col gap-2.5">
                <span className="text-xs font-bold tracking-[1px] text-slate-600">AVAILABLE FOR YOU</span>
                {COUPONS.map((c) => {
                  const on = applied === c.code;
                  return (
                    <div
                      key={c.code}
                      className={`flex items-center justify-between gap-2.5 rounded-xl border border-dashed px-3.5 py-3 ${on ? "border-blue-900 bg-blue-50" : "border-slate-300 bg-white"} ${
                        c.expired ? "opacity-55" : ""
                      }`}
                    >
                      <div className="flex flex-col gap-0.5">
                        <b className="font-mono text-sm tracking-[1px]">{c.code}</b>
                        <span className="text-[13px] font-semibold text-navy">{c.title}</span>
                        <span className="text-xs text-slate-600">{c.note}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => !on && tryApply(c.code)}
                        aria-label={`Apply ${c.code}`}
                        className={`min-h-9 cursor-pointer rounded-lg border bg-white px-3 text-[13px] font-bold ${on ? "border-blue-900 text-blue-900" : "border-navy text-navy"}`}
                      >
                        {on ? "Applied" : c.expired ? "Expired" : "Apply"}
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="flex flex-col gap-2.5 rounded-2xl bg-navy p-[22px] text-white">
              <div className="flex justify-between text-sm text-slate-300">
                <span>Total on-road</span>
                <span>{inr(total)}</span>
              </div>
              {coupon && (
                <div className="flex justify-between text-sm text-brand-soft">
                  <span>Coupon {coupon.code}</span>
                  <span>− {inr(save)}</span>
                </div>
              )}
              <div className="flex items-baseline justify-between border-t border-navy-line pt-2.5">
                <b>Pay now</b>
                <b className="font-display text-[26px]">{inr(BOOKING_AMOUNT)}</b>
              </div>
              <button
                type="button"
                onClick={() => agreed && setPaid(true)}
                aria-disabled={!agreed}
                className={`min-h-[52px] rounded-[10px] border-0 text-base font-bold text-navy transition-colors ${agreed ? "cursor-pointer bg-brand hover:bg-[#ff6a1f]" : "cursor-not-allowed bg-slate-400"}`}
              >
                {agreed ? "Pay ₹25,000 with Razorpay" : "Tick the refund rules to pay"}
              </button>
              <span className="text-center text-xs text-slate-300">{t.foot}</span>
            </section>
          </aside>
        </div>
      )}
    </>
  );
}
