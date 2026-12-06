"use client";

/*
 * ShowroomView — Showroom, staff & payout settings (D6).
 *
 * Interactive bits:
 *   - Service area: remove a pincode with "×", add one with the box + "Add"
 *     (6 digits, no duplicates).
 *   - Booking alerts: on/off switches.
 *   - Buttons that need verification or a real backend (change payout,
 *     invite staff, edit, resend, view agreement) show a demo toast.
 *
 * API-ready: each handler is where a PUT/POST to /api/dealer/... would go.
 */

import { useState } from "react";
import { useToast } from "@/app/components/AppProviders";
import { BOOKING_ALERTS, PAYOUT, SERVICE_PINCODES, SHOWROOM_DOCUMENTS, SHOWROOM_PROFILE, STAFF } from "@/app/data/dealer/showroom";
import { DealerMain, dbtn } from "../ui";

const box = "flex flex-col gap-3.5 rounded-[14px] bg-white p-5 sm:p-[22px]";

export function ShowroomView() {
  const toast = useToast();
  const [pins, setPins] = useState(SERVICE_PINCODES);
  const [newPin, setNewPin] = useState("");
  const [alerts, setAlerts] = useState(() => Object.fromEntries(BOOKING_ALERTS.map((a) => [a.id, a.on])));

  const addPin = () => {
    const pin = newPin.trim();
    if (!/^\d{6}$/.test(pin)) return toast("Enter a 6-digit pincode.");
    if (pins.includes(pin)) return toast(`${pin} is already in your service area.`);
    setPins([...pins, pin]);
    setNewPin("");
  };

  return (
    <DealerMain gap={18}>
      <h1 className="m-0 font-display text-[26px] font-bold sm:text-[30px]">Showroom &amp; staff</h1>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(340px,100%),1fr))] gap-[18px]">
        <section className={box}>
          <div className="flex items-center justify-between">
            <h2 className="m-0 text-lg font-bold">Showroom profile</h2>
            <span className="rounded-md bg-blue-100 px-2 py-1 text-xs font-bold text-blue-900">Verified</span>
          </div>
          <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2.5 text-sm">
            {SHOWROOM_PROFILE.map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="text-slate-600">{k}</dt>
                <dd className="m-0 break-words font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
          <span className="text-[13px] text-slate-600">Changing legal name, GSTIN or brand needs re-verification by CARNEX.</span>
        </section>

        <section className={box}>
          <h2 className="m-0 text-lg font-bold">Service area</h2>
          <p className="m-0 text-sm text-slate-600">Your offers are shown to buyers in these pincodes.</p>
          <div className="flex flex-wrap gap-2">
            {pins.map((pin) => (
              <span key={pin} className="flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-2 text-sm font-semibold">
                {pin}
                <button
                  type="button"
                  onClick={() => setPins(pins.filter((p) => p !== pin))}
                  aria-label={`Remove ${pin}`}
                  className="size-[22px] cursor-pointer rounded-full border-0 bg-slate-200 text-xs font-bold hover:bg-slate-300"
                >
                  ×
                </button>
              </span>
            ))}
            {pins.length === 0 && <span className="text-sm text-slate-600">No pincodes yet — buyers won’t see your offers.</span>}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              addPin();
            }}
            className="flex gap-2 text-sm font-semibold"
          >
            <label className="flex min-w-0 flex-1">
              <span className="sr-only">Add pincode</span>
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={newPin}
                onChange={(e) => setNewPin(e.target.value.replace(/\D/g, ""))}
                placeholder="Add pincode"
                className="h-11 min-w-0 flex-1 rounded-[10px] border border-slate-300 px-3 text-sm font-medium outline-none focus:border-navy"
              />
            </label>
            <button type="submit" className={`${dbtn.navy} min-h-11 px-4`}>
              Add
            </button>
          </form>
        </section>

        <section className={box}>
          <h2 className="m-0 text-lg font-bold">Payout account (from CARNEX)</h2>
          <p className="m-0 text-sm text-slate-600">
            Buyers pay the booking amount to CARNEX via Razorpay. After the 24-hour refund window we release it to this account. Must be in your dealership’s legal name.
          </p>
          <div className="flex flex-col gap-1.5 rounded-xl bg-slate-100 p-3.5 text-sm">
            <span>
              <b>Payout via:</b> {PAYOUT.via} <span className="font-semibold text-blue-900">· verified</span>
            </span>
            <span>
              <b>Bank:</b> {PAYOUT.bank} <span className="font-semibold text-blue-900">· verified</span>
            </span>
          </div>
          <button
            type="button"
            onClick={() => toast("Changing payout details needs the owner’s authenticator code and CARNEX re-verification (demo).")}
            className={`${dbtn.ghost} min-h-11 self-start px-4`}
          >
            Change payout details
          </button>
          <span className="text-[13px] text-slate-600">Changes need owner approval with your authenticator code and pause new bookings until CARNEX re-verifies.</span>
        </section>

        <section className="flex flex-col gap-3 rounded-[14px] bg-white p-5 sm:p-[22px]">
          <h2 className="m-0 text-lg font-bold">Documents</h2>
          {SHOWROOM_DOCUMENTS.map((d) => (
            <div key={d.name} className="flex flex-wrap justify-between gap-2 border-t border-slate-200 py-2.5 text-sm">
              <span>{d.name}</span>
              {d.tone === "link" ? (
                <button type="button" onClick={() => toast("The signed CARNEX agreement opens here once documents are connected (demo).")} className="cursor-pointer border-0 bg-transparent p-0 text-sm font-semibold text-navy underline hover:text-brand-dark">
                  {d.status}
                </button>
              ) : (
                <span className={`font-semibold ${d.tone === "warn" ? "text-brand-dark" : "text-blue-900"}`}>{d.status}</span>
              )}
            </div>
          ))}
        </section>
      </div>

      <section className="relative overflow-x-auto rounded-[14px] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-2.5 px-4 pb-3 pt-5 sm:px-6">
          <h2 className="m-0 text-lg font-bold">Staff accounts</h2>
          <button type="button" onClick={() => toast("Invite sent flow: enter the staff member’s work email and role (demo — no invite is sent).")} className={`${dbtn.primary} min-h-10 !rounded-lg px-3.5 text-[13px]`}>
            + Invite staff
          </button>
        </div>
        <table className="w-full min-w-[820px] border-collapse text-sm">
          <thead>
            <tr className="bg-slate-100 text-left">
              <th scope="col" className="px-6 py-3">
                Name
              </th>
              <th scope="col" className="p-3">
                Role
              </th>
              <th scope="col" className="p-3">
                Can do
              </th>
              <th scope="col" className="p-3">
                Authenticator
              </th>
              <th scope="col" className="p-3">
                Last login
              </th>
              <th scope="col" className="px-6 py-3">
                <span className="sr-only">Action</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {STAFF.map((s, i) => (
              <tr key={s.name} className={`border-t border-slate-200 ${i % 2 ? "bg-slate-50" : ""}`}>
                <td className="px-6 py-3.5 font-semibold">{s.name}</td>
                <td className="px-3 py-3.5">{s.role}</td>
                <td className="px-3 py-3.5">{s.can}</td>
                <td className="px-3 py-3.5">{s.tfa === "On" ? "On" : <span className="font-semibold text-brand-dark">{s.tfa}</span>}</td>
                <td className="px-3 py-3.5">{s.last}</td>
                <td className="px-6 py-3.5">
                  {s.action === "—" ? (
                    <span className="text-slate-600">—</span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => toast(s.action === "Resend" ? `Invite re-sent to ${s.name} (demo).` : `Editing ${s.name}’s role and access (demo).`)}
                      className="cursor-pointer border-0 bg-transparent p-0 text-sm font-semibold text-navy underline hover:text-brand-dark"
                    >
                      {s.action}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="m-0 px-4 pb-5 pt-3 text-[13px] text-slate-600 sm:px-6">Staff phone numbers can’t create buyer accounts. Remove leavers the same day — their access ends immediately.</p>
      </section>

      <section className="flex flex-col gap-2.5 rounded-[14px] bg-white p-5 sm:p-[22px]">
        <h2 className="m-0 text-lg font-bold">Booking alerts</h2>
        {BOOKING_ALERTS.map((a, i) => (
          <label key={a.id} className={`flex cursor-pointer items-center justify-between gap-4 py-2 text-sm ${i ? "border-t border-slate-200" : ""}`}>
            {a.label}
            <input
              type="checkbox"
              role="switch"
              checked={alerts[a.id]}
              onChange={() => setAlerts({ ...alerts, [a.id]: !alerts[a.id] })}
              className="h-[22px] w-10 flex-none accent-navy"
            />
          </label>
        ))}
      </section>
    </DealerMain>
  );
}
