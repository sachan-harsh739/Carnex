"use client";

/*
 * OffersView — "Update offers & pricing · November" (D0b).
 *
 * Rules shown on the page:
 *   - 2 price updates a month, each can change many variants, prices only go DOWN.
 *   - Offers (discount, special offer, exchange bonus…) can be added any time.
 *
 * State kept here:
 *   rows   – current price, the "new price" being typed, offers, last-change note
 *   used   – how many of the 2 monthly updates have been used
 *   adding – which row has its "+ Add offer" form open
 *   draft  – what's typed in that form
 *
 * API-ready: `publish` and `addOffer` are where POST requests would go.
 */

import { Fragment, useState } from "react";
import { CarArt } from "@/app/components/CarArt";
import { useToast } from "@/app/components/AppProviders";
import { LIVE_OFFERS, OFFER_RULES, OFFER_TYPES, UPDATES_PER_MONTH } from "@/app/data/dealer/offers";
import { CarThumb, DealerHeading, DealerMain, InfoCard, dbtn, dinput, dlabel, inr } from "../ui";

const EMPTY_DRAFT = { type: "Special offer", text: "", worth: "" };

function initialRows() {
  const d = {};
  LIVE_OFFERS.forEach((b) => {
    d[b.id] = { price: b.price, newPrice: b.price, offers: b.offers.slice(), last: "" };
  });
  return d;
}

/* Turn one offer into the black chip text, e.g. "Special: Free ceramic coating · worth ₹12,000". */
function chipText({ type, text, worth }) {
  if (type === "Special offer") return "Special: " + (text || "offer") + (Number(worth) ? " · worth " + inr(worth) : "");
  return type + (text ? ": " + text : "") + (Number(worth) ? " " + inr(worth) : "");
}

export function OffersView() {
  const toast = useToast();
  const [rows, setRows] = useState(initialRows);
  const [used, setUsed] = useState(0);
  const [adding, setAdding] = useState(null);
  const [draft, setDraft] = useState(EMPTY_DRAFT);

  const left = UPDATES_PER_MONTH - used;
  const upd = (id, patch) => setRows((cur) => ({ ...cur, [id]: { ...cur[id], ...patch } }));

  // Count lowered prices (ready to publish) and raised ones (not allowed mid-month).
  let pending = 0;
  let bad = 0;
  LIVE_OFFERS.forEach((b) => {
    const v = rows[b.id];
    const np = Number(v.newPrice) || v.price;
    if (np < v.price) pending++;
    if (np > v.price) bad++;
  });
  const canPub = left > 0 && pending > 0 && bad === 0;

  const publish = () => {
    if (!canPub) return;
    const next = {};
    LIVE_OFFERS.forEach((b) => {
      const v = rows[b.id];
      const np = Number(v.newPrice) || v.price;
      next[b.id] = np < v.price ? { ...v, price: np, newPrice: np, last: `Lowered on 12 Dec (update ${used + 1})` } : { ...v, newPrice: v.price };
    });
    setRows(next);
    setUsed(used + 1);
  };

  const addOffer = (id) => {
    if (!draft.text && !Number(draft.worth)) return; // nothing typed yet
    upd(id, { offers: [...rows[id].offers, { type: draft.type, text: draft.text, worth: Number(draft.worth) || 0 }] });
    setAdding(null);
  };

  const pubLabel = left === 0 ? "No updates left this month" : bad ? "Prices can only go lower" : pending ? `Publish price update (${used + 1} of 2)` : "Publish price update";

  return (
    <DealerMain gap={20}>
      <DealerHeading
        title="Update offers & pricing · November"
        sub="Your November prices were set in the round held 24–31 Oct. During the month you can update them twice — only lower — and add offers any time."
      >
        <div className="flex min-w-[min(240px,100%)] flex-col gap-1.5 rounded-xl border-2 bg-white px-4 py-3" style={{ borderColor: left === 0 ? "#B91C1C" : "#E2E8F0" }}>
          <div className="flex justify-between gap-3 text-[13px]">
            <b>Price updates this month</b>
            <b style={{ color: left === 0 ? "#B91C1C" : "#0B192C" }}>{used} of 2 used</b>
          </div>
          <div className="flex gap-1.5">
            {[0, 1].map((i) => (
              <span key={i} className={`h-2 flex-1 rounded-full ${i < used ? "bg-brand" : "bg-slate-200"}`} />
            ))}
          </div>
          <span className="text-xs text-slate-600">
            {left === 0
              ? "No price updates left · December round 24–30 Nov"
              : left === 1
                ? "1 update left · resets after the December round (24–30 Nov)"
                : "Resets after the December round (24–30 Nov)"}
          </span>
        </div>
      </DealerHeading>

      {/* Manufacturer price change alert. */}
      <div role="alert" className="flex flex-wrap items-center justify-between gap-3.5 rounded-[14px] border border-orange-200 bg-orange-50 px-5 py-4">
        <div className="flex min-w-0 flex-col gap-0.5">
          <b>Hyundai raised the Venue ex-showroom price by ₹15,000 from 28 Nov</b>
          <span className="text-sm text-slate-600">
            Your Venue offer moves up by the same ₹15,000, so your discount stays the same. Confirm by 26 Nov, 6 PM or the offer pauses. Buyers who paid before 28 Nov keep their price.
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => toast("New Venue price confirmed from 28 Nov — this doesn’t use one of your 2 updates (demo).")}
            className={`${dbtn.primary} min-h-11 px-[18px]`}
          >
            Confirm new price
          </button>
          <button
            type="button"
            onClick={() => toast("Hyundai price circular: Venue ex-showroom +₹15,000 from 28 Nov. Buyers who paid before 28 Nov keep their price.")}
            className={`${dbtn.ghost} min-h-11 px-[18px]`}
          >
            See details
          </button>
        </div>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-3">
        {OFFER_RULES.map((r) => (
          <InfoCard key={r.title} title={r.title}>
            {r.text}
          </InfoCard>
        ))}
      </div>

      <section className="relative overflow-x-auto rounded-[14px] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-2.5 px-4 pb-2 pt-[18px] sm:px-[22px]">
          <h2 className="m-0 text-lg font-bold">Your November offers</h2>
          <span className="text-[13px] text-slate-600">{pending ? `${pending} price change${pending > 1 ? "s" : ""} ready to publish` : "Change a price below, then publish"}</span>
        </div>
        <table className="w-full min-w-[960px] border-collapse text-sm">
          <thead>
            <tr className="bg-slate-100 text-left text-xs tracking-[1px] text-slate-600">
              <th scope="col" className="p-3 pl-[22px]">
                VARIANT
              </th>
              <th scope="col" className="p-3">
                CURRENT PRICE
              </th>
              <th scope="col" className="p-3">
                NEW PRICE (LOWER ONLY)
              </th>
              <th scope="col" className="p-3">
                OFFERS &amp; EXTRAS
              </th>
              <th scope="col" className="p-3">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {LIVE_OFFERS.map((b) => {
              const v = rows[b.id];
              const np = Number(v.newPrice) || v.price;
              const raised = np > v.price;
              const lowered = np < v.price;
              const isAdding = adding === b.id;
              const vs = b.vsOctober;
              const trend = vs === 0 ? "Same as October" : vs > 0 ? `▼ ${inr(vs)} lower than October` : `▲ ${inr(-vs)} higher than October`;
              const trFg = vs > 0 ? "#1E3A8A" : vs < 0 ? "#991B1B" : "#64748B";
              return (
                <Fragment key={b.id}>
                  <tr className="border-t border-slate-200 align-top">
                    <td className="py-3.5 pl-[22px] pr-3">
                      <div className="flex items-center gap-3">
                        <CarThumb>
                          <CarArt shape={b.shape} view="front34" color={b.color} bg="#F1F5F9" decorative />
                        </CarThumb>
                        <span>
                          <b>{b.name}</b>
                          <br />
                          <span className="text-[13px] text-slate-600">{b.spec}</span>
                        </span>
                      </div>
                    </td>
                    <td className="px-3 py-3.5 font-semibold">
                      {inr(v.price)}
                      <br />
                      <span className="text-xs font-medium text-slate-600">{v.last || "Set in Oct round (for November)"}</span>
                      <br />
                      <span className="text-xs font-semibold text-blue-900">Booking amount {inr(b.book)} · set in price round</span>
                      <br />
                      <span className="text-xs font-bold" style={{ color: trFg }}>
                        {trend}
                      </span>
                    </td>
                    <td className="px-3 py-3.5">
                      <label className="flex flex-col gap-1">
                        <span className="sr-only">New price for {b.name}</span>
                        <input
                          type="number"
                          step="500"
                          value={v.newPrice}
                          onChange={(e) => upd(b.id, { newPrice: e.target.value })}
                          disabled={left === 0}
                          className={`${dinput} !w-[150px] !rounded-lg`}
                          style={{ borderColor: raised ? "#B91C1C" : lowered ? "#1E3A8A" : "#CBD5E1" }}
                        />
                        <span className="text-xs" style={{ color: raised ? "#B91C1C" : lowered ? "#1E3A8A" : "#475569" }}>
                          {raised ? "Can’t go higher mid-month" : lowered ? `Lower by ${inr(v.price - np)} · pending` : left ? "No change" : "No updates left"}
                        </span>
                      </label>
                    </td>
                    <td className="px-3 py-3.5">
                      <div className="flex max-w-[320px] flex-wrap gap-1.5">
                        {v.offers.map((o, i) => (
                          <span key={i} className="rounded-full bg-navy px-2.5 py-1 text-xs font-semibold text-white">
                            {chipText(o)}
                          </span>
                        ))}
                        {v.offers.length === 0 && <span className="text-[13px] text-slate-600">No offers yet</span>}
                      </div>
                    </td>
                    <td className="py-3.5 pl-3 pr-[22px]">
                      <button
                        type="button"
                        aria-expanded={isAdding}
                        onClick={() => {
                          setAdding(isAdding ? null : b.id);
                          setDraft(EMPTY_DRAFT);
                        }}
                        className={`${dbtn.outline} min-h-[38px] whitespace-nowrap !rounded-lg px-3 text-[13px]`}
                      >
                        {isAdding ? "Close" : "+ Add offer"}
                      </button>
                    </td>
                  </tr>
                  {isAdding && (
                    <tr>
                      <td colSpan={5} className="px-[22px] pb-4">
                        <div className="flex flex-wrap items-end gap-2.5 rounded-[10px] bg-slate-100 p-3.5">
                          <label className={dlabel}>
                            TYPE
                            <select value={draft.type} onChange={(e) => setDraft({ ...draft, type: e.target.value })} className={`${dinput} !h-10 !w-[190px] !rounded-lg`}>
                              {OFFER_TYPES.map((t) => (
                                <option key={t}>{t}</option>
                              ))}
                            </select>
                          </label>
                          <label className={dlabel}>
                            DETAILS
                            <input
                              type="text"
                              value={draft.text}
                              onChange={(e) => setDraft({ ...draft, text: e.target.value })}
                              placeholder="e.g. Free ceramic coating"
                              className={`${dinput} !h-10 !w-[240px] !rounded-lg !font-medium`}
                            />
                          </label>
                          <label className={dlabel}>
                            WORTH (₹)
                            <input type="number" step="500" value={draft.worth} onChange={(e) => setDraft({ ...draft, worth: e.target.value })} className={`${dinput} !h-10 !w-[130px] !rounded-lg`} />
                          </label>
                          <button type="button" onClick={() => addOffer(b.id)} className={`${dbtn.primary} min-h-10 !rounded-lg px-4 text-[13px]`}>
                            Add offer · goes live now
                          </button>
                        </div>
                      </td>
                    </tr>
                  )}
                </Fragment>
              );
            })}
          </tbody>
        </table>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 px-4 pb-5 pt-3.5 sm:px-[22px]">
          <span className="max-w-[620px] text-[13px] text-slate-600">
            Publishing applies every new price above in one go and uses 1 of your 2 updates. Buyers who saved these cars get a “Price dropped” alert.
          </span>
          <button
            type="button"
            onClick={publish}
            aria-disabled={!canPub}
            className={`${dbtn.primary} min-h-12 px-[22px] text-[15px] ${canPub ? "" : "!cursor-not-allowed !bg-slate-300"}`}
          >
            {pubLabel}
          </button>
        </div>
      </section>

      <section className="flex flex-wrap items-center justify-between gap-4 rounded-[14px] bg-navy px-5 py-[18px] text-white sm:px-[22px]">
        <div className="flex max-w-[640px] flex-col gap-1">
          <span className="text-xs font-bold tracking-[1px] text-brand-soft">MONTH-END TARGET BOOST</span>
          <b>Need more bookings before your manufacturer target closes?</b>
          <span className="text-[13px] text-slate-300">Add a special offer now (free, any time), or save one of your price updates for the last week.</span>
        </div>
        <div className="flex flex-col items-end">
          <b className="font-display text-[26px]">7 / 12</b>
          <span className="text-xs text-slate-400">Your Dec target (self-set)</span>
        </div>
      </section>
    </DealerMain>
  );
}
