/*
 * TrackCard — one booking on the "Booking tracking" / "Closed" tabs.
 *
 * Shows the car, the "Next: …" pill, the 9-step progress strip and the
 * buttons for the current step. From the "Platform fee" step on, it also
 * shows the "Close-out after delivery" box (pay fee → upload invoice and
 * handover photo → submit → admin verifies → closed).
 *
 * All changes go up through `onUpdate(patch)`; the parent owns the state.
 */

import { CarArt } from "@/app/components/CarArt";
import { NEXT_ACTIONS, PLATFORM_FEES } from "@/app/data/dealer/bookings";
import { CarThumb, dbtn } from "../ui";
import { bookingSteps } from "./steps";

export function TrackCard({ k, onUpdate, onLetter, onChat }) {
  const closed = k.stage >= 9;
  const fee = PLATFORM_FEES[k.seg];
  const attention = [2, 6, 7].includes(k.stage); // steps where the dealer must act
  const nextTone = closed ? ["#DBEAFE", "#1E3A8A"] : attention ? ["#FFF7ED", "#9A3412"] : ["#F1F5F9", "#334155"];
  const advanceLabel = k.stage === 3 ? "Confirm delivery date" : k.stage === 4 ? "Mark docs & RTO done" : "Mark delivered";
  const num = k.bk.slice(3); // "BK-10392" → "10392"

  const uploads = [
    { key: "inv", label: "2 · CUSTOMER INVOICE", has: k.inv, file: `INV-${num}.pdf`, hint: "Tax invoice issued to the buyer (PDF/JPG)", btn: k.inv ? "Replace file" : "Upload invoice" },
    { key: "photo", label: "3 · HANDOVER PHOTO WITH CUSTOMER", has: k.photo, file: `handover-${num}.jpg`, hint: "Customer with the car, number plate or VIN visible", btn: k.photo ? "Replace photo" : "Upload photo" },
  ];

  return (
    <article className="flex flex-col gap-3.5 rounded-2xl bg-white px-4 py-[18px] sm:px-5">
      <div className="flex flex-wrap items-center gap-3.5">
        <CarThumb width={120}>
          <CarArt shape={k.shape} view="front34" color={k.color} bg="#F1F5F9" decorative />
        </CarThumb>
        <div className="flex min-w-0 flex-[1_1_260px] flex-col gap-1">
          <b className="text-[17px]">{k.car}</b>
          <span className="text-[13px] text-slate-600">
            {k.buyer} · {k.bk} · {k.price}
          </span>
        </div>
        <span className="rounded-full px-3 py-1.5 text-[13px] font-bold" style={{ background: nextTone[0], color: nextTone[1] }}>
          {closed ? "✓ Booking closed" : "Next: " + NEXT_ACTIONS[k.stage]}
        </span>
      </div>

      <ol aria-label="Booking progress" className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(118px,1fr))] gap-2 p-0">
        {bookingSteps(k).map((sp) => (
          <li key={sp.label} className="flex flex-col gap-[3px] rounded-[10px] border px-3 py-2.5" style={{ background: sp.bg, borderColor: sp.bd }}>
            <span className="text-[11px] font-bold tracking-[1px]" style={{ color: sp.fg }}>
              {sp.label}
            </span>
            <b className="text-[13px] text-navy">{sp.value}</b>
            <span className="text-xs text-slate-600">{sp.note}</span>
          </li>
        ))}
      </ol>

      {k.stage >= 6 && (
        <section aria-label="Close-out after delivery" className="flex flex-col gap-3 rounded-[14px] border-2 border-navy bg-slate-50 px-4 py-4 sm:px-[18px]">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <b className="text-[15px]">Close-out after delivery</b>
            <span className="text-[13px] text-slate-600">Pay the platform fee, upload the invoice and a handover photo. CARNEX admin verifies, then the booking closes.</span>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-2.5">
            <div className="flex flex-col gap-1.5 rounded-xl border bg-white p-3.5" style={{ borderColor: k.stage === 6 ? "#FF5500" : "#BFDBFE" }}>
              <span className="text-[11px] font-bold tracking-[1px] text-slate-600">1 · CARNEX PLATFORM FEE</span>
              <b className="font-display text-lg">{fee[0]}</b>
              <span className="text-xs text-slate-600">{fee[1]} · as per your fee schedule</span>
              {/* Payment is not real yet: this button only moves the booking to the next step. */}
              {k.stage === 6 && (
                <button type="button" onClick={() => onUpdate({ stage: 7 })} className={`${dbtn.primary} min-h-[42px] px-4`}>
                  Pay via Razorpay
                </button>
              )}
              {k.stage > 6 && <span className="text-[13px] font-bold text-blue-900">✓ Paid · Razorpay pay_{num}QX</span>}
            </div>
            {uploads.map((u) => (
              <div
                key={u.key}
                className="flex flex-col gap-1.5 rounded-xl border bg-white p-3.5"
                style={{ borderStyle: u.has ? "solid" : "dashed", borderColor: u.has ? "#BFDBFE" : k.stage === 7 ? "#0B192C" : "#CBD5E1" }}
              >
                <span className="text-[11px] font-bold tracking-[1px] text-slate-600">{u.label}</span>
                <b className="break-all text-sm">{u.has ? "✓ " + u.file : k.stage >= 7 ? "Not uploaded" : "Unlocks after fee payment"}</b>
                <span className="text-xs text-slate-600">{u.hint}</span>
                {/* No real upload yet: picking marks the file as uploaded (a new photo also clears the admin's re-upload note). */}
                {k.stage === 7 && (
                  <button
                    type="button"
                    onClick={() => onUpdate({ [u.key]: true, rejected: u.key === "photo" ? "" : k.rejected })}
                    className={`${dbtn.outline} min-h-[42px] px-4 font-bold`}
                  >
                    {u.btn}
                  </button>
                )}
              </div>
            ))}
          </div>

          {k.rejected && k.stage === 7 && (
            <div role="alert" className="rounded-[10px] border border-red-200 bg-red-50 px-3.5 py-2.5 text-[13px] text-red-800">
              <b>Admin asked for a re-upload:</b> {k.rejected}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2.5">
            {k.stage === 7 && k.inv && k.photo && (
              <button type="button" onClick={() => onUpdate({ stage: 8, rejected: "" })} className={`${dbtn.navy} min-h-[42px] px-4 font-bold`}>
                Submit for admin verification
              </button>
            )}
            {k.stage === 7 && !(k.inv && k.photo) && <span className="text-[13px] text-slate-600">Upload both files to submit for verification.</span>}
            {k.stage === 8 && (
              <>
                <span className="rounded-full border border-orange-200 bg-orange-50 px-3 py-2 text-[13px] font-bold text-rust">Admin is verifying · usually within 24 hours</span>
                <button type="button" onClick={() => onUpdate({ stage: 9, closedOn: "22 Nov" })} className={`${dbtn.preview} min-h-9 !rounded-lg px-3`}>
                  Preview: admin approves
                </button>
              </>
            )}
            {closed && (
              <span className="rounded-full bg-blue-100 px-3 py-2 text-[13px] font-bold text-blue-900">✓ Verified by CARNEX admin · booking closed {k.closedOn || ""}</span>
            )}
          </div>
        </section>
      )}

      <div className="flex flex-wrap gap-2">
        {k.stage === 2 && (
          <button type="button" onClick={onLetter} className={`${dbtn.primary} min-h-10 px-3.5`}>
            Send allocation letter
          </button>
        )}
        {k.stage >= 3 && k.stage < 6 && (
          <button type="button" onClick={() => onUpdate({ stage: k.stage + 1 })} className={`${dbtn.outline} min-h-10 px-3.5`}>
            {advanceLabel}
          </button>
        )}
        {!closed && (
          <button type="button" onClick={onChat} className={`${dbtn.ghost} min-h-10 px-3.5`}>
            Message buyer
          </button>
        )}
        {closed && <span className="flex min-h-10 items-center text-[13px] text-slate-600">Chat closed · booking is closed</span>}
      </div>
    </article>
  );
}
