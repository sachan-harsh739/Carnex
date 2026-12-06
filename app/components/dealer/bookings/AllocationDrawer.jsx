"use client";

/*
 * AllocationDrawer — the allocation letter form for one paid booking.
 *
 * The dealer checks the reserved VIN / engine no., picks the manufacture
 * month and delivery date, and adds 5 photos of the exact car. "Send" only
 * works once all 5 photos are in (like the design).
 *
 * No real upload yet: tapping a photo slot toggles it between "Upload" and
 * "Uploaded". API-ready: `onSend` is where the POST with the files would go.
 */

import { ALLOCATION_ANGLES, MANUFACTURED_OPTIONS } from "@/app/data/dealer/bookings";
import { dbtn } from "../ui";
import { Drawer, DrawerClose } from "./Drawer";

const field = "h-[42px] w-full rounded-[10px] border border-slate-300 bg-white px-3 text-sm font-medium text-navy outline-none focus:border-navy";

export function AllocationDrawer({ booking, photos, onTogglePhoto, onClose, onSend }) {
  const [car, colour = ""] = booking.car.split(" · ");
  const num = booking.bk.slice(3);
  const done = ALLOCATION_ANGLES.filter((a) => photos[a.key]).length;
  const ready = done === ALLOCATION_ANGLES.length;

  return (
    <Drawer label={`Allocation letter for ${booking.bk}`} width={600} onClose={onClose}>
      <header className="flex items-center gap-3 bg-navy px-5 py-[18px] text-white">
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="text-xs font-bold tracking-[1px] text-brand-soft">ALLOCATION LETTER · DUE 23 NOV, 9:22 AM · 14H 20M LEFT</span>
          <b className="font-display text-lg">
            {booking.bk} · {car}
          </b>
          <span className="text-[13px] text-slate-300">
            {booking.buyer} · paid ₹{(booking.book || 25000).toLocaleString("en-IN")} · goes to buyer’s dashboard &amp; email
          </span>
        </div>
        <DrawerClose onClick={onClose} />
      </header>
      <div role="progressbar" aria-label="24-hour window used" aria-valuenow={40} aria-valuemin={0} aria-valuemax={100} className="h-1.5 bg-slate-200">
        <div className="h-full w-[40%] bg-brand" />
      </div>

      <div className="flex flex-1 flex-col gap-[18px] overflow-y-auto p-5">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="flex flex-col gap-1.5 text-[13px] font-semibold">
            VIN / chassis no. (reserved)
            <input type="text" defaultValue={`MALC381CLPM${num}F`} className={`${field} uppercase`} />
          </label>
          <label className="flex flex-col gap-1.5 text-[13px] font-semibold">
            Engine no.
            <input type="text" defaultValue={`G4LH PM 7${num}`} className={field} />
          </label>
          <label className="flex flex-col gap-1.5 text-[13px] font-semibold">
            Colour
            <input type="text" value={colour} readOnly className={`${field} !bg-slate-50`} />
          </label>
          <label className="flex flex-col gap-1.5 text-[13px] font-semibold">
            Manufactured
            <select defaultValue={MANUFACTURED_OPTIONS[0]} className={field}>
              {MANUFACTURED_OPTIONS.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>
          <label className="col-span-full flex flex-col gap-1.5 text-[13px] font-semibold">
            Expected delivery
            <input type="text" defaultValue={`${booking.del} 2026`} className={field} />
          </label>
        </div>

        <fieldset className="m-0 flex flex-col gap-2.5 border-0 p-0">
          <legend className="mb-2 text-[15px] font-bold">
            Photos of this exact car · 5 angles <span className="font-medium text-slate-600">({done} of 5)</span>
          </legend>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
            {ALLOCATION_ANGLES.map((a) => {
              const has = !!photos[a.key];
              return (
                <button
                  key={a.key}
                  type="button"
                  onClick={() => onTogglePhoto(a.key)}
                  aria-label={`${has ? "Replace" : "Upload"} ${a.label} photo`}
                  aria-pressed={has}
                  className="flex min-h-24 cursor-pointer flex-col items-center justify-center gap-1 rounded-[10px] border-2 p-1.5 text-center text-xs font-semibold"
                  style={{ borderStyle: has ? "solid" : "dashed", borderColor: has ? "#1E3A8A" : "#CBD5E1", background: has ? "#DBEAFE" : "#F8FAFC", color: has ? "#1E3A8A" : "#475569" }}
                >
                  <span className="text-lg">{has ? "✓" : "+"}</span>
                  <span>{a.label}</span>
                  <span className="text-[11px] font-medium">{has ? "Uploaded" : "Upload"}</span>
                </button>
              );
            })}
          </div>
          <span className="text-xs text-slate-600">Shoot in daylight at your yard. The VIN plate must be visible in the side photo — CARNEX checks it against the VIN above.</span>
        </fieldset>
        <span className="rounded-[10px] bg-slate-50 px-3 py-2.5 text-xs text-slate-600">
          Late letters are flagged to CARNEX ops and lower your reliability score. The VIN can’t be changed after sending without the buyer’s consent.
        </span>
      </div>

      <div className="flex flex-wrap justify-end gap-2.5 border-t border-slate-200 px-5 pb-[18px] pt-3.5">
        <button type="button" onClick={onClose} className={`${dbtn.ghost} min-h-[46px] px-4`}>
          Save draft
        </button>
        <button
          type="button"
          onClick={() => ready && onSend()}
          aria-disabled={!ready}
          className={`${dbtn.primary} min-h-[46px] px-5 ${ready ? "" : "!cursor-not-allowed !bg-slate-300"}`}
        >
          {ready ? "Send allocation letter" : "Add all 5 photos to send"}
        </button>
      </div>
    </Drawer>
  );
}
