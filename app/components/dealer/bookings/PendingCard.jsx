/*
 * PendingCard — one stock check: a buyer chose your offer and you must
 * confirm the exact car is in stock within 24 hours.
 * Buttons: Confirm in stock · Not available · Message buyer.
 */

import { CarArt } from "@/app/components/CarArt";
import { CarThumb, dbtn, dinput, dlabel, inr } from "../ui";

export function PendingCard({ p, onConfirm, onDecline, onChat }) {
  return (
    <article className="flex flex-wrap items-center gap-4 rounded-2xl border-2 border-brand bg-white px-4 py-[18px] sm:px-5">
      <CarThumb width={120}>
        <CarArt shape={p.shape} view="front34" color={p.color} bg="#F1F5F9" decorative />
      </CarThumb>
      <div className="flex min-w-0 flex-[1_1_260px] flex-col gap-1">
        <span className="text-xs font-bold tracking-[1px] text-brand-dark">
          CONFIRM BY {p.due} · {p.left} LEFT
        </span>
        <b className="text-[17px]">{p.car}</b>
        <span className="text-[13px] text-slate-600">
          {p.buyer} · {p.req} · your offer {p.price} · booking {inr(p.book)} · chose it {p.at}
        </span>
      </div>
      <label className={dlabel}>
        RESERVE VIN (FROM INVENTORY)
        <select defaultValue={p.vins[0]} className={`${dinput} !h-10 !w-[230px] max-w-full !rounded-lg`}>
          {p.vins.map((v) => (
            <option key={v}>{v}</option>
          ))}
        </select>
      </label>
      <label className={dlabel}>
        DELIVERY DATE
        <input type="text" defaultValue={p.del} className={`${dinput} !h-10 !w-[120px] !rounded-lg`} />
      </label>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={onConfirm} className={`${dbtn.primary} min-h-11 px-4`}>
          Confirm in stock
        </button>
        <button type="button" onClick={onDecline} className={`${dbtn.ghost} min-h-11 px-3.5`}>
          Not available
        </button>
        <button type="button" onClick={onChat} className={`${dbtn.ghost} min-h-11 px-3.5`}>
          Message buyer
        </button>
      </div>
    </article>
  );
}
