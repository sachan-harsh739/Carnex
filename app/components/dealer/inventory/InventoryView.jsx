"use client";

/*
 * InventoryView — stock by variant and colour (D0c).
 *
 * State kept here:
 *   units – { [id]: { units, paused } } changed by the − / + and Pause buttons
 *   q     – the search box text
 *   f     – the filter chip (All / In stock / Low stock / Hidden)
 *
 * A colour with 0 units (or paused) is "hidden" from buyers.
 * API-ready: the − / + / Pause handlers are where PATCH requests would go.
 */

import { useState } from "react";
import { CarArt } from "@/app/components/CarArt";
import { BOOKED_THIS_MONTH, INVENTORY, INVENTORY_FILTERS, INVENTORY_RULES } from "@/app/data/dealer/inventory";
import { DealerHeading, DealerMain, InfoCard, StatTile, dbtn } from "../ui";

export function InventoryView() {
  const [stock, setStock] = useState(() => Object.fromEntries(INVENTORY.map((b) => [b.id, { units: b.units, paused: false }])));
  const [q, setQ] = useState("");
  const [f, setF] = useState("all");

  const upd = (id, patch) => setStock((cur) => ({ ...cur, [id]: { ...cur[id], ...patch } }));
  const isOff = (id) => stock[id].paused || stock[id].units === 0;

  const query = q.trim().toLowerCase();
  const rows = INVENTORY.filter((b) => {
    const v = stock[b.id];
    const off = isOff(b.id);
    const matches = !query || `${b.name} ${b.colour} ${b.spec}`.toLowerCase().includes(query);
    const passes = f === "all" || (f === "stock" && !off) || (f === "low" && !off && v.units === 1) || (f === "hidden" && off);
    return matches && passes;
  });

  const totalUnits = INVENTORY.reduce((a, b) => a + stock[b.id].units, 0);
  const hidden = INVENTORY.filter((b) => isOff(b.id)).length;
  // "1 · ETA 20 Dec" → 1 unit in transit; "—" or "To order…" → 0.
  const transit = INVENTORY.reduce((a, b) => {
    const m = /^(\d+)/.exec(b.transit);
    return a + (m ? Number(m[1]) : 0);
  }, 0);

  return (
    <DealerMain gap={20}>
      <DealerHeading title="Inventory" sub="Keep stock accurate by colour. When a variant reaches 0 it’s hidden from buyers automatically; add stock to show it again." />

      <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-3">
        <StatTile label="Units in stock" value={totalUnits} />
        <StatTile label="In transit" value={transit} />
        <StatTile label="Booked this month" value={BOOKED_THIS_MONTH} />
        <StatTile variant="warn" label="Hidden (sold out / paused)" value={hidden} />
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <label className="flex min-h-12 min-w-0 flex-[1_1_320px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-3.5 focus-within:border-navy">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#475569" strokeWidth="2.2" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" />
          </svg>
          <span className="sr-only">Find a car</span>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Find a car — model, variant or colour"
            className="min-h-[46px] min-w-0 flex-1 border-0 bg-transparent text-[15px] font-medium outline-none"
          />
        </label>
        <div role="group" aria-label="Filter" className="flex flex-wrap gap-1.5">
          {INVENTORY_FILTERS.map((fl) => (
            <button
              key={fl.id}
              type="button"
              aria-pressed={f === fl.id}
              onClick={() => setF(fl.id)}
              className={`min-h-10 cursor-pointer rounded-full border border-navy px-3.5 text-[13px] font-semibold ${f === fl.id ? "bg-navy text-white" : "bg-white text-navy hover:bg-slate-50"}`}
            >
              {fl.label}
            </button>
          ))}
        </div>
      </div>

      {rows.length === 0 && (
        <div className="rounded-[14px] bg-white p-7 text-center text-slate-600">{query ? `No cars match “${q}”.` : "No cars match this filter."}</div>
      )}

      <div className="grid grid-cols-[repeat(auto-fill,minmax(min(260px,100%),1fr))] gap-4">
        {rows.map((b) => {
          const v = stock[b.id];
          const off = isOff(b.id);
          const state = v.paused ? "Paused by you" : v.units === 0 ? (b.transit !== "—" ? "To order" : "Sold out · hidden") : "In stock";
          const chip = off ? (state === "To order" ? ["#FFF7ED", "#9A3412"] : ["#FEF2F2", "#B91C1C"]) : ["#DBEAFE", "#1E3A8A"];
          return (
            <article key={b.id} className="flex flex-col overflow-hidden rounded-2xl border-2 bg-white" style={{ borderColor: off ? "#FED7AA" : "#E2E8F0" }}>
              <div className="relative bg-slate-100 px-2 pt-2.5">
                <CarArt shape={b.shape} view="front34" color={b.sw} bg="#F1F5F9" decorative />
                <span className="absolute left-2.5 top-2.5 rounded-full px-2.5 py-1 text-xs font-bold" style={{ background: chip[0], color: chip[1] }}>
                  {state}
                </span>
                {!off && v.units === 1 && (
                  <span className="absolute right-2.5 top-2.5 rounded-full border border-orange-200 bg-orange-50 px-2.5 py-1 text-xs font-bold text-rust">Low stock</span>
                )}
              </div>
              <div className="flex flex-1 flex-col gap-2.5 px-4 pb-4 pt-3.5">
                <div className="flex flex-col gap-0.5">
                  <b className="text-[17px]">{b.name}</b>
                  <span className="flex items-center gap-1.5 text-[13px] text-slate-600">
                    <span aria-hidden="true" className="size-3 rounded-full border border-slate-300" style={{ background: b.sw }} />
                    {b.colour} · {b.spec}
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-[10px] bg-slate-100 px-2.5 py-2">
                  <span className="text-xs font-bold tracking-[1px] text-slate-600">IN STOCK</span>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => v.units > 0 && upd(b.id, { units: v.units - 1 })}
                      aria-label={`One less ${b.name} ${b.colour}`}
                      className="size-10 cursor-pointer rounded-[10px] border border-slate-300 bg-white text-lg font-bold hover:border-navy"
                    >
                      −
                    </button>
                    <b className="min-w-6 text-center font-display text-[22px]" aria-live="polite">
                      {v.units}
                    </b>
                    <button
                      type="button"
                      onClick={() => upd(b.id, { units: v.units + 1 })}
                      aria-label={`One more ${b.name} ${b.colour}`}
                      className="size-10 cursor-pointer rounded-[10px] border border-slate-300 bg-white text-lg font-bold hover:border-navy"
                    >
                      +
                    </button>
                  </div>
                </div>
                <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-[13px]">
                  <dt className="text-slate-600">In transit</dt>
                  <dd className="m-0 text-right font-semibold">{b.transit}</dd>
                  <dt className="text-slate-600">Booked (Dec)</dt>
                  <dd className="m-0 text-right font-semibold">{b.booked}</dd>
                  <dt className="text-slate-600">Yard location</dt>
                  <dd className="m-0 text-right font-semibold">{b.yard}</dd>
                </dl>
                <button type="button" onClick={() => upd(b.id, { paused: !v.paused })} className={`${dbtn.outline} mt-auto min-h-10`}>
                  {v.paused ? "Resume" : "Pause"}
                </button>
              </div>
            </article>
          );
        })}
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-3">
        {INVENTORY_RULES.map((r) => (
          <InfoCard key={r.title} title={r.title}>
            {r.text}
          </InfoCard>
        ))}
      </div>
    </DealerMain>
  );
}
