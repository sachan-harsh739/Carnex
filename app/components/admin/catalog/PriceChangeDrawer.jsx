"use client";

/*
 * PriceChangeDrawer — "Apply price change" side panel on the Catalog page.
 *
 *   1 · How should dealer offers update?  (two radio cards)
 *   2 · Buyer protection                  (three on/off switches)
 *   3 · What dealers will see             (live preview of the message)
 *
 * The choices stay in this component's state. Later, "Send for approval"
 * would POST { mode, protection } to the price-change API.
 */

import { useState } from "react";
import { Switch, abtn } from "@/app/components/admin/ui";
import { AdminDrawer, CloseButton } from "@/app/components/admin/Drawer";
import { PRICE_CHANGE_AUDIENCE as AUD, PRICE_CHANGE_MODES } from "@/app/data/admin";

export function PriceChangeDrawer({ model: m, changeCount, onClose, onSaveDraft, onSend }) {
  const [mode, setMode] = useState("shift");
  const [prot, setProt] = useState({ keep: true, banner: true, notify: true });

  const protect = [
    { k: "keep", t: `Buyers who paid before ${m.from} keep their price` },
    { k: "banner", t: `Show “Price rises on ${m.from}” on ${m.name} pages until then` },
    { k: "notify", t: `Notify ${AUD.buyers} buyers who viewed or saved ${m.name}` },
  ];

  const preview =
    mode === "shift"
      ? `Your ${m.name} offers will move up by the same amount as the manufacturer increase from ${m.from}. Please confirm within 24 hours. This doesn’t use your monthly price updates.`
      : `Your ${m.name} offers for changed variants are paused. Enter new prices within 48 hours to go live again.`;

  return (
    <AdminDrawer label="Apply price change" width={620} onClose={onClose}>
      <header className="flex items-center gap-3 bg-navy px-4 py-[18px] text-white sm:px-[22px]">
        <div className="flex min-w-0 flex-1 flex-col gap-[3px]">
          <span className="text-xs font-bold tracking-[1px] text-brand-soft">MANUFACTURER PRICE CHANGE</span>
          <b className="font-display text-xl">
            Hyundai {m.name} · from {m.from}
          </b>
          <span className="text-[13px] text-slate-300">
            {changeCount} variants · {m.offerCount} live offers from {AUD.dealers} dealers · {AUD.buyers} buyers to notify
          </span>
        </div>
        <CloseButton onClick={onClose} />
      </header>

      <div className="flex flex-1 flex-col gap-[18px] overflow-y-auto px-4 py-[18px] sm:px-[22px]">
        <div className="flex flex-col gap-2.5">
          <b className="text-[15px]">1 · How should dealer offers update?</b>
          {PRICE_CHANGE_MODES.map((o) => {
            const on = mode === o.id;
            return (
              <button
                key={o.id}
                type="button"
                onClick={() => setMode(o.id)}
                aria-pressed={on}
                className="flex cursor-pointer items-start gap-3 rounded-xl border-2 px-3.5 py-3 text-left text-navy"
                style={{ borderColor: on ? "#0B192C" : "#E2E8F0", background: on ? "#F8FAFC" : "#FFFFFF" }}
              >
                <span aria-hidden="true" className="mt-0.5 flex size-[18px] flex-none items-center justify-center rounded-full border-2 border-navy">
                  <span className="size-2 rounded-full" style={{ background: on ? "#0B192C" : "transparent" }} />
                </span>
                <span className="flex flex-col gap-[3px]">
                  <b className="text-sm">{o.t}</b>
                  <span className="text-[13px] text-slate-600">{o.d}</span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-2">
          <b className="text-[15px]">2 · Buyer protection</b>
          {protect.map((p) => (
            <div key={p.k} className="flex items-center justify-between gap-3 rounded-[10px] bg-slate-50 px-3 py-2.5 text-sm">
              <span>{p.t}</span>
              <Switch on={prot[p.k]} label={p.t} onToggle={() => setProt((s) => ({ ...s, [p.k]: !s[p.k] }))} />
            </div>
          ))}
          <span className="text-xs text-slate-500">Check price protection against your dealer agreement and the manufacturer’s invoicing rules before launch.</span>
        </div>

        <div className="flex flex-col gap-1.5">
          <b className="text-[15px]">3 · What dealers will see</b>
          <span className="rounded-[10px] bg-slate-100 px-3 py-2.5 text-[13px] leading-normal text-slate-700">{preview}</span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-slate-200 px-4 pb-[18px] pt-3.5 sm:px-[22px]">
        <span className="flex-[1_1_240px] text-[13px] text-slate-600">A Super Admin must approve before dealers and buyers are notified.</span>
        <button type="button" onClick={onSaveDraft} className={`${abtn.ghost} min-h-[46px] px-4`}>
          Save draft
        </button>
        <button type="button" onClick={onSend} className={`${abtn.primary} min-h-[46px] px-5`}>
          Send for approval
        </button>
      </div>
    </AdminDrawer>
  );
}
