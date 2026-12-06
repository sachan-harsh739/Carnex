"use client";

/*
 * PriceRoundView — the Monthly price round page (D0).
 *
 * State kept here:
 *   rows  – the editable values per variant (listed, price, stock, offers…)
 *   live  – PREVIEW switch: round live (editable) or closed (everything locked)
 *   model – the model filter chips (All / Creta / Venue / …)
 *   open  – which row has its "Offers & extras" panel open
 *
 * API-ready: "Save offers" would send `rows` to the server. For now it only
 * shows a confirmation toast — nothing is stored.
 */

import Link from "next/link";
import { useState } from "react";
import { CarArt } from "@/app/components/CarArt";
import { useToast } from "@/app/components/AppProviders";
import { DEALER } from "@/app/data/dealer/routes";
import { BOOKING_MAX, BOOKING_MIN, CATALOG, DEFAULT_BOOKING, INITIALLY_OPEN, ROUND_STATES, STOCK_OPTIONS } from "@/app/data/dealer/priceRound";
import { CarThumb, DealerMain, StatTile, dbtn, dinput, dlabel, inr } from "../ui";

/* Build the starting editable values from the catalog. */
function initialRows() {
  const d = {};
  CATALOG.forEach((b) => {
    d[b.id] = {
      book: DEFAULT_BOOKING[b.model] || 21000,
      offer: b.saved,
      listed: b.listed,
      stock: b.stock,
      days: b.days,
      disc: b.disc || 0,
      special: b.special || "",
      specialWorth: b.specialWorth || 0,
      exch: b.exch || 0,
      corp: 0,
      acc: "",
    };
  });
  return d;
}

/* Small lock / arrow / chart icons used in the info strip (copied from the design). */
const LockIcon = ({ size = 16, stroke = "#C24100", width = 2.4 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={width} aria-hidden="true">
    <rect x="4" y="10" width="16" height="11" rx="2" />
    <path d="M8 10V7a4 4 0 018 0v3" />
  </svg>
);

export function PriceRoundView() {
  const toast = useToast();
  const [rows, setRows] = useState(initialRows);
  const [live, setLive] = useState(true);
  const [model, setModel] = useState("All");
  const [open, setOpen] = useState(INITIALLY_OPEN);
  const locked = !live;

  // Change some fields of one row (ignored when the round is closed).
  const upd = (id, patch) => {
    if (!live) return;
    setRows((cur) => ({ ...cur, [id]: { ...cur[id], ...patch } }));
  };

  const models = ["All", ...new Set(CATALOG.map((b) => b.model))];
  const visible = CATALOG.filter((b) => model === "All" || b.model === model);
  const listedAll = CATALOG.filter((b) => rows[b.id].listed);
  const withOffers = listedAll.filter((b) => {
    const v = rows[b.id];
    return Number(v.disc) || v.special || Number(v.exch) || Number(v.corp) || v.acc;
  }).length;
  const inStock = listedAll.filter((b) => rows[b.id].stock === "In stock").length;

  return (
    <DealerMain gap={20}>
      {/* Navy banner with the round status and countdown. */}
      <section className="flex flex-wrap items-center justify-between gap-6 rounded-[18px] bg-navy px-5 py-6 text-white sm:px-[26px]">
        <div className="flex flex-col gap-1.5">
          <span
            className={`self-start rounded-md px-2.5 py-1 text-xs font-bold tracking-[1px] ${live ? "bg-brand text-navy" : "bg-slate-700 text-white"}`}
          >
            {live ? "LIVE · LAST WEEK OF NOVEMBER" : "CLOSED · PRICES LOCKED FOR DECEMBER"}
          </span>
          <h1 className="m-0 font-display text-[26px] font-bold sm:text-[30px]">December price round</h1>
          <span className="text-[15px] text-slate-300">
            {live
              ? "Open 24–30 Nov. Raise or lower your prices as often as you like until 30 Nov, 11:59 PM. Buyers see them from 1 to 31 Dec."
              : "Closed on 30 Nov, 11:59 PM. These prices are live for buyers from 1 to 31 Dec."}
          </span>
        </div>
        {live ? (
          <div className="flex gap-2.5">
            {[
              ["2", "days"],
              ["06", "hours"],
              ["41", "min"],
            ].map(([n, l]) => (
              <div key={l} className="min-w-[70px] rounded-xl bg-navy-raised px-4 py-3 text-center">
                <b className="font-display text-[28px]">{n}</b>
                <div className="text-xs text-slate-400">{l}</div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex items-center gap-2.5 rounded-xl bg-navy-raised px-4 py-3 font-bold">
            <LockIcon size={20} stroke="#FF8A4C" width={2.2} />
            Locked for December
          </div>
        )}
      </section>

      {/* PREVIEW switch — shows how the page looks while live and after it closes. */}
      <div role="group" aria-label="Preview round state" className="flex flex-wrap items-center gap-2.5 text-[13px] text-slate-600">
        <span className="font-bold tracking-[1px]">PREVIEW</span>
        {ROUND_STATES.map((m) => {
          const on = live === m.live;
          return (
            <button
              key={m.label}
              type="button"
              aria-pressed={on}
              onClick={() => setLive(m.live)}
              className={`min-h-9 cursor-pointer rounded-full border border-navy px-3.5 text-[13px] font-semibold ${on ? "bg-navy text-white" : "bg-white text-navy hover:bg-slate-50"}`}
            >
              {m.label}
            </button>
          );
        })}
      </div>

      {locked && (
        <div role="status" className="flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-orange-200 bg-orange-50 px-5 py-4 text-sm leading-normal text-rust">
          <span>
            <b>Round closed — December prices are locked.</b> During the month you get 2 price updates (only lower) and can add offers any time. Manufacturer price changes don’t count.
          </span>
          <Link href={DEALER.offers} className={`${dbtn.navy} min-h-[42px] px-4`}>
            Update offers &amp; pricing
          </Link>
        </div>
      )}

      <div className="grid grid-cols-[repeat(auto-fit,minmax(190px,1fr))] gap-3">
        <StatTile label="Variants listed" value={`${listedAll.length} of 18`} />
        <StatTile label="With offers or extras" value={withOffers} />
        <StatTile label="In stock" value={inStock} />
        <StatTile variant="warn" label="Not listed yet" value={CATALOG.length - listedAll.length} />
      </div>

      <div className="flex flex-wrap gap-[18px] rounded-[14px] bg-white px-[18px] py-3.5 text-sm text-slate-700">
        <span className="flex items-center gap-2">
          <LockIcon />
          Your prices are sealed — other dealers never see them
        </span>
        <span className="flex items-center gap-2">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C24100" strokeWidth="2.4" aria-hidden="true">
            <path d="M12 5v14M6 13l6 6 6-6" />
          </svg>
          {live ? "Edit prices up or down, any number of times, while the round is live" : "Round closed · 2 price updates this month, only lower"}
        </span>
        <span className="flex items-center gap-2">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C24100" strokeWidth="2.4" aria-hidden="true">
            <path d="M3 3v18h18" />
            <path d="M7 15l4-4 3 3 5-6" />
          </svg>
          <span>
            Expected December demand: <b>~120 Creta, ~70 Venue</b> buyers
          </span>
        </span>
      </div>

      <div role="note" className="flex flex-wrap items-center gap-x-[18px] gap-y-2.5 rounded-[14px] border border-orange-200 bg-orange-50 px-[18px] py-3.5">
        <b className="text-sm text-rust">▲ Price outlook</b>
        <span className="min-w-0 flex-[1_1_420px] text-sm leading-normal text-slate-700">
          Hyundai has announced a price increase of up to 2% from 1 Jan 2027. Your December prices stay fixed till 31 Dec. Buyers see whether your price went up or down vs November, and a “likely to rise in January” note.
        </span>
      </div>

      <section aria-label="Your catalog for December" className="flex flex-col gap-3.5 rounded-[14px] bg-white px-4 py-[18px] sm:px-[22px]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-col gap-0.5">
            <h2 className="m-0 text-lg font-bold">Hyundai catalog · pick what you’ll sell in December</h2>
            <span className="text-[13px] text-slate-600">
              Loaded from your manufacturer at signup. Tick <b>List</b>, set your on-road price, then add offers, special offers and exchange bonus.
            </span>
          </div>
          <span className="rounded-full bg-navy px-3 py-1.5 text-[13px] font-bold text-white">
            {listedAll.length} of {CATALOG.length} variants listed
          </span>
        </div>

        <div role="group" aria-label="Filter by model" className="flex flex-wrap gap-1.5">
          {models.map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={model === m}
              onClick={() => setModel(m)}
              className={`min-h-9 cursor-pointer rounded-full border border-navy px-3 text-[13px] font-semibold ${model === m ? "bg-navy text-white" : "bg-white text-navy hover:bg-slate-50"}`}
            >
              {m}
            </button>
          ))}
        </div>

        {visible.map((b) => (
          <VariantRow key={b.id} base={b} v={rows[b.id]} locked={locked} open={open === b.id} onToggleOpen={() => setOpen(open === b.id ? null : b.id)} upd={(patch) => upd(b.id, patch)} />
        ))}
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="m-0 max-w-[640px] text-[13px] leading-normal text-slate-600">
          Prices and offers lock when the round closes on 30 Nov at 11:59 PM. Offers are binding for every buyer who books in December, subject to the stock you declare.
        </p>
        {live && (
          <button
            type="button"
            onClick={() => toast(`Saved — ${listedAll.length} variants listed for December. You can keep editing until 30 Nov, 11:59 PM (demo, nothing stored).`)}
            className={`${dbtn.primary} min-h-[50px] px-6 text-[15px]`}
          >
            Save offers
          </button>
        )}
      </div>
    </DealerMain>
  );
}

/* One variant card: list checkbox, price inputs, offer chips and the optional extras panel. */
function VariantRow({ base: b, v, locked, open, onToggleOpen, upd }) {
  const offer = Number(v.offer) || b.saved;
  const dlt = offer - b.saved;
  const trend = "Nov " + inr(b.saved) + (dlt === 0 ? " · no change" : dlt < 0 ? " · ▼ " + inr(-dlt) : " · ▲ " + inr(dlt));
  const trFg = dlt < 0 ? "#1E3A8A" : dlt > 0 ? "#991B1B" : "#64748B";
  const bk = Number(v.book) || 0;
  const bookOk = bk >= BOOKING_MIN && bk <= BOOKING_MAX;

  // The black chips under the row summarise what the buyer will see.
  const chips = [bookOk ? "Booking amount " + inr(bk) : "Booking amount must be ₹5,000 – ₹51,000"];
  if (Number(v.disc)) chips.push("Cash discount " + inr(v.disc));
  if (v.special) chips.push("Special: " + v.special + (Number(v.specialWorth) ? " · worth " + inr(v.specialWorth) : ""));
  if (Number(v.exch)) chips.push("Exchange bonus " + inr(v.exch));
  if (Number(v.corp)) chips.push("Corporate bonus " + inr(v.corp));
  if (v.acc) chips.push("Includes " + v.acc);

  const field = (e) => e.target.value;

  return (
    <article
      className="flex flex-col gap-3 rounded-xl border px-4 py-3.5"
      style={{ borderColor: v.listed && open ? "#0B192C" : "#E2E8F0", background: v.listed ? "#FFFFFF" : "#F8FAFC" }}
    >
      <div className="flex flex-wrap items-center gap-3.5">
        <label className="flex min-w-0 flex-[1_1_340px] cursor-pointer items-center gap-2.5">
          <input type="checkbox" checked={v.listed} onChange={() => upd({ listed: !v.listed })} disabled={locked} aria-label={`List ${b.name}`} className="size-5 flex-none accent-navy" />
          <CarThumb>
            <CarArt shape={b.shape} view="front34" color={b.color} bg="#F1F5F9" decorative />
          </CarThumb>
          <span className="flex min-w-0 flex-col">
            <b className="text-[15px]">{b.name}</b>
            <span className="text-xs text-slate-600">
              {b.spec} · ex-showroom {inr(b.ref)}
            </span>
          </span>
        </label>

        {v.listed ? (
          <>
            <label className={dlabel}>
              ON-ROAD OFFER (₹)
              <input type="number" step="500" value={v.offer} onChange={(e) => upd({ offer: field(e) })} disabled={locked} className={`${dinput} !w-[150px]`} />
              <span className="text-[11px] font-bold" style={{ color: trFg }}>
                {trend}
              </span>
            </label>
            <label className={dlabel}>
              STOCK
              <select value={v.stock} onChange={(e) => upd({ stock: field(e) })} disabled={locked} className={`${dinput} !w-[130px]`}>
                {STOCK_OPTIONS.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </label>
            <label className={dlabel}>
              DELIVERY (DAYS)
              <input type="number" value={v.days} onChange={(e) => upd({ days: field(e) })} disabled={locked} className={`${dinput} !w-[90px]`} />
            </label>
            <label className={dlabel}>
              BOOKING AMOUNT (₹)
              <input
                type="number"
                step="1000"
                min={BOOKING_MIN}
                max={BOOKING_MAX}
                value={v.book}
                onChange={(e) => upd({ book: field(e) })}
                disabled={locked}
                title="Buyer pays this online to book · ₹5,000 – ₹51,000"
                aria-invalid={!bookOk}
                className={`${dinput} !w-[130px]`}
                style={{ borderColor: bookOk ? "#CBD5E1" : "#B91C1C" }}
              />
            </label>
            <button type="button" onClick={onToggleOpen} aria-expanded={open} className={`${dbtn.outline} min-h-10 px-3 text-[13px]`}>
              {open ? "Hide offers" : "Offers & extras"}
            </button>
          </>
        ) : (
          <span className="text-[13px] text-slate-600">Not listed · buyers won’t see this variant from you</span>
        )}
      </div>

      {v.listed && chips.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {chips.map((t) => (
            <span key={t} className="rounded-full bg-navy px-2.5 py-1 text-xs font-semibold text-white">
              {t}
            </span>
          ))}
        </div>
      )}

      {v.listed && open && (
        <div className="grid grid-cols-[repeat(auto-fit,minmax(190px,1fr))] gap-3 rounded-[10px] bg-slate-100 p-3.5">
          <label className={dlabel}>
            CASH DISCOUNT (₹)
            <input type="number" step="500" value={v.disc} onChange={(e) => upd({ disc: field(e) })} disabled={locked} className={dinput} />
          </label>
          <label className={dlabel}>
            SPECIAL OFFER
            <input type="text" value={v.special} onChange={(e) => upd({ special: field(e) })} placeholder="e.g. Free ceramic coating" disabled={locked} className={`${dinput} !font-medium`} />
          </label>
          <label className={dlabel}>
            SPECIAL OFFER WORTH (₹)
            <input type="number" step="500" value={v.specialWorth} onChange={(e) => upd({ specialWorth: field(e) })} disabled={locked} className={dinput} />
          </label>
          <label className={dlabel}>
            EXCHANGE BONUS (₹)
            <input type="number" step="1000" value={v.exch} onChange={(e) => upd({ exch: field(e) })} placeholder="0 = no exchange bonus" disabled={locked} className={dinput} />
          </label>
          <label className={dlabel}>
            CORPORATE BONUS (₹)
            <input type="number" step="1000" value={v.corp} onChange={(e) => upd({ corp: field(e) })} disabled={locked} className={dinput} />
          </label>
          <label className={dlabel}>
            ACCESSORIES INCLUDED
            <input type="text" value={v.acc} onChange={(e) => upd({ acc: field(e) })} placeholder="e.g. Mats, mud flaps" disabled={locked} className={`${dinput} !font-medium`} />
          </label>
          <span className="col-span-full text-xs text-slate-600">
            Exchange and corporate bonuses are conditional — buyers see them as conditional offers. Special offers show as a highlighted badge on your offer. The booking amount is what the buyer pays online to book this car — it’s adjusted in your final invoice.
          </span>
        </div>
      )}
    </article>
  );
}
