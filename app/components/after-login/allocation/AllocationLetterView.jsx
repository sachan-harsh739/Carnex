"use client";

/*
 * AllocationLetterView — body of the Allocation letter page.
 *
 * State:
 *   view     – "waiting" (letter not sent yet, countdown card) or
 *              "received" (the full letter). Switched with the preview toggle.
 *   accepted – true after "Looks right — confirm"; the button turns into a
 *              blue "✓ Confirmed" status.
 */

import Link from "next/link";
import { useState } from "react";
import { CarArt } from "@/app/components/CarArt";
import { Wordmark } from "@/app/components/Logo";
import { useToast } from "@/app/components/AppProviders";
import { PreviewToggle } from "../PreviewToggle";
import { btn } from "../ui";
import { AL } from "@/app/data/after-login/routes";
import { USER } from "@/app/data/after-login/user";
import { ALLOCATION, ALLOCATION_ANGLES } from "@/app/data/after-login/allocation";

const STATES = [
  { id: "waiting", label: "Within 24h · waiting" },
  { id: "received", label: "Letter received" },
];

export function AllocationLetterView() {
  const toast = useToast();
  const [view, setView] = useState("received");
  const [accepted, setAccepted] = useState(false);

  return (
    <>
      <PreviewToggle label="PREVIEW STATE" options={STATES} value={view} onChange={setView} />

      {view === "waiting" ? (
        /* ---------- Letter not sent yet ---------- */
        <section className="flex flex-col gap-3.5 rounded-2xl border-2 border-brand bg-white p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <h2 className="m-0 text-xl font-bold">Waiting for your allocation letter</h2>
            <span className="rounded-full border border-orange-200 bg-cream px-3 py-1.5 text-[13px] font-bold text-rust">Due in 14h 20m</span>
          </div>
          <div role="progressbar" aria-label="Time used of 24 hours" aria-valuenow={40} aria-valuemin={0} aria-valuemax={100} className="h-2 overflow-hidden rounded-full bg-slate-200">
            <div className="h-full w-[40%] bg-brand" />
          </div>
          <span className="text-sm leading-relaxed text-slate-600">
            Payment received 14 Nov, 11:40 AM. HiXXXXXR must send the letter by <b className="text-navy">15 Nov, 11:40 AM</b> with your car’s VIN, engine number and photos from 5
            angles. We’ll notify you on email the moment it arrives. If it’s late, CARNEX follows up with the dealer.
          </span>
        </section>
      ) : (
        /* ---------- The letter ---------- */
        <>
          <article aria-label={`Allocation letter ${ALLOCATION.id}`} className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <header className="flex flex-wrap items-center justify-between gap-3 bg-navy px-5 py-[22px] text-white sm:px-7">
              <div className="flex flex-col gap-1">
                <Wordmark className="text-[22px] tracking-[1px]" />
                <span className="text-xs tracking-[1px] text-slate-300">VEHICLE ALLOCATION LETTER</span>
              </div>
              <div className="flex flex-col gap-0.5 text-[13px] text-slate-300 sm:text-right">
                <b className="text-[15px] text-white">{ALLOCATION.id}</b>
                <span>{ALLOCATION.issued}</span>
                <span>{ALLOCATION.sentWithin}</span>
              </div>
            </header>

            <div className="flex flex-col gap-[22px] px-5 py-[26px] sm:px-7">
              <p className="m-0 text-[15px] leading-relaxed">
                Dear <b>{USER.shortName}</b>, the vehicle below has been allocated to your booking <b>{ALLOCATION.booking}</b> and is reserved for you at the dealership until
                delivery.
              </p>

              <dl className="m-0 grid gap-4 rounded-xl bg-slate-100 p-[18px] [grid-template-columns:repeat(auto-fit,minmax(200px,1fr))]">
                {ALLOCATION.fields.map((f) => (
                  <div key={f.label} className="flex flex-col gap-0.5">
                    <dt className="text-[11px] font-bold tracking-[1px] text-slate-600">{f.label}</dt>
                    <dd className="m-0 break-words text-[15px] font-semibold">{f.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="flex flex-col gap-2.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="m-0 text-[17px] font-bold">Your allocated car · 5 angles</h2>
                  <span className="text-xs text-slate-600">Photographed at the dealer yard on 15 Nov · VIN plate checked by CARNEX</span>
                </div>
                {/* 5 columns on desktop, fewer on small screens so the drawings stay readable. */}
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-5">
                  {ALLOCATION_ANGLES.map((a) => (
                    <figure key={a.view} className="m-0 flex flex-col gap-1.5">
                      <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100 px-1 pt-2">
                        <CarArt shape="suv" view={a.view} color={ALLOCATION.carColor} bg="#F1F5F9" />
                      </div>
                      <figcaption className="text-center text-xs font-semibold text-slate-600">{a.label}</figcaption>
                    </figure>
                  ))}
                </div>
              </div>

              <div className="grid gap-3 text-sm [grid-template-columns:repeat(auto-fit,minmax(200px,1fr))]">
                {ALLOCATION.tiles.map((t) => (
                  <div key={t.label} className="flex flex-col gap-0.5 rounded-xl border border-slate-200 px-4 py-3.5">
                    <span className="text-xs font-bold text-slate-600">{t.label}</span>
                    <b className="break-words">{t.value}</b>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-end justify-between gap-4 border-t border-dashed border-slate-300 pt-4">
                <span className="max-w-[560px] text-[13px] leading-normal text-slate-600">
                  At delivery, check the VIN and engine number on the car match this letter. If anything differs, don’t sign — report it to CARNEX.
                </span>
                <div className="flex flex-col items-end gap-0.5 text-[13px] text-slate-600">
                  <span className="font-display text-lg italic text-navy">[Authorised signatory]</span>
                  <span>[Dealership name] · digitally signed</span>
                </div>
              </div>
            </div>
          </article>

          <div className="flex flex-wrap gap-2.5">
            <button type="button" onClick={() => toast("The PDF download needs the backend — preview only.")} className={btn.navy}>
              Download PDF
            </button>
            {accepted ? (
              <span role="status" className="flex min-h-12 items-center rounded-[10px] bg-blue-100 px-4 font-bold text-blue-900">
                ✓ Confirmed · see you on 2 Dec
              </span>
            ) : (
              <button type="button" onClick={() => setAccepted(true)} className={btn.primary}>
                Looks right — confirm
              </button>
            )}
            <Link href={AL.ticket} className={btn.ghost}>
              Report a mismatch
            </Link>
            <Link href={AL.allocationEmail} className={`${btn.ghost} border-transparent underline hover:border-transparent`}>
              View the email
            </Link>
          </div>
        </>
      )}
    </>
  );
}
