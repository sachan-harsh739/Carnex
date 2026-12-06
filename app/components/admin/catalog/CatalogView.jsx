"use client";

/*
 * Catalog & prices (A7).
 *
 *   Left:  model list (Hyundai · 6 models) — click to switch model.
 *   Right: model header (car art, media counts), price-change banner (if the
 *          manufacturer is changing prices), variant filter tabs and cards.
 *   Drawer: "Apply price change" — choose how dealer offers update, buyer
 *          protection switches, preview of the dealer message, then
 *          "Save draft" or "Send for approval".
 */

import { useState } from "react";
import { CarArt } from "@/app/components/CarArt";
import { useToast } from "@/app/components/AppProviders";
import { AdminHeading, AdminMain, Segmented, abtn, inr } from "@/app/components/admin/ui";
import { CATALOG_BRAND, CATALOG_MODELS, DEFAULT_MODEL, PRICE_CHANGE_AUDIENCE as AUD } from "@/app/data/admin";
import { PriceChangeDrawer } from "./PriceChangeDrawer";

export function CatalogView() {
  const toast = useToast();
  const [modelId, setModelId] = useState(DEFAULT_MODEL);
  const [filter, setFilter] = useState("all");
  const [applyOpen, setApplyOpen] = useState(false);
  const [sent, setSent] = useState(false); // price change sent for Super Admin approval

  const m = CATALOG_MODELS.find((x) => x.id === modelId);
  const changing = !!m.from;
  const nChg = m.variants.filter((v) => v.next).length;
  const changeCount = nChg + (m.hiddenChanging || 0);
  const shown = m.variants.filter((v) => filter === "all" || (filter === "chg" ? v.next : !v.next));

  const filters = [
    { id: "all", label: `All variants (${m.variants.length})` },
    { id: "chg", label: `Price changing (${nChg})` },
    { id: "same", label: `No change (${m.variants.length - nChg})` },
  ];

  return (
    <AdminMain gap={18}>
      <AdminHeading title="Catalog & prices" sub="Every model and variant on CARNEX, its manufacturer ex-showroom price, and any upcoming price change.">
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => toast("Choose a manufacturer price list or circular (PDF) to upload. Upload works once the API is connected.")} className={`${abtn.ghost} min-h-11 px-4`}>
            Upload price list / circular
          </button>
          <button type="button" onClick={() => toast(`New ${m.name} variant form opens here once the catalog API is connected.`)} className={`${abtn.primary} min-h-11 px-4`}>
            + Add variant
          </button>
        </div>
      </AdminHeading>

      <div className="flex flex-wrap items-start gap-[18px]">
        {/* Model list */}
        <nav aria-label="Models" className="flex w-full flex-col gap-1.5 rounded-[14px] bg-white p-3.5 md:w-auto md:max-w-[260px] md:flex-[1_1_220px]">
          <span className="px-1.5 pb-1 text-[11px] font-bold tracking-[1px] text-slate-600">
            {CATALOG_BRAND} · {CATALOG_MODELS.length} MODELS
          </span>
          {CATALOG_MODELS.map((x) => {
            const on = x.id === modelId;
            return (
              <button
                key={x.id}
                type="button"
                aria-current={on}
                onClick={() => {
                  setModelId(x.id);
                  setFilter("all");
                }}
                className="flex cursor-pointer flex-col gap-[3px] rounded-[10px] border px-3 py-2.5 text-left text-navy transition-colors hover:border-slate-400"
                style={{ borderColor: on ? "#0B192C" : "#E2E8F0", background: on ? "#F1F5F9" : "#FFFFFF" }}
              >
                <span className="flex items-center justify-between gap-1.5">
                  <b className="text-sm">{x.name}</b>
                  <span className="text-xs text-slate-600">{x.count} variants</span>
                </span>
                {x.from && <span className="self-start rounded-full bg-peach px-2 py-0.5 text-[11px] font-bold text-rust">▲ Price change {x.from}</span>}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => toast("Adding a brand or model opens here once the catalog API is connected.")}
            className="mt-1 min-h-10 cursor-pointer rounded-[10px] border border-dashed border-slate-300 bg-transparent text-[13px] font-semibold text-slate-600 hover:border-navy hover:text-navy"
          >
            + Add brand or model
          </button>
        </nav>

        <div className="flex min-w-0 flex-[999_1_640px] flex-col gap-4">
          {/* Model header */}
          <section className="flex flex-wrap items-center gap-[18px] rounded-[14px] bg-white px-[18px] py-4">
            <span className="block w-[150px] flex-none overflow-hidden rounded-xl bg-slate-100 px-1 pt-1.5">
              <CarArt shape={m.shape} view="front34" color={m.color} bg="#F1F5F9" decorative />
            </span>
            <div className="flex min-w-0 flex-[1_1_200px] flex-col gap-[3px]">
              <b className="font-display text-[22px]">Hyundai {m.name}</b>
              <span className="text-[13px] text-slate-600">
                {m.body} · shown on Browse · {m.count} variants
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                { l: "PHOTOS", v: m.photos },
                { l: "360° SPIN", v: m.spin },
                { l: "COLOURS", v: String(m.colours) },
              ].map((md) => (
                <span key={md.l} className="flex flex-col gap-px rounded-[10px] bg-slate-50 px-3 py-2">
                  <span className="text-[11px] font-bold tracking-[1px] text-slate-600">{md.l}</span>
                  <b className="text-sm">{md.v}</b>
                </span>
              ))}
            </div>
          </section>

          {/* Price-change banner */}
          {changing && (
            <section aria-label="Price change" className="flex flex-wrap items-center gap-3.5 rounded-[14px] border border-orange-200 bg-cream px-[18px] py-3.5">
              <span aria-hidden="true" className="flex size-10 flex-none items-center justify-center rounded-[10px] bg-brand text-lg font-bold text-navy">
                ▲
              </span>
              <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-0.5">
                <b className="text-[15px]">Manufacturer price increase from {m.from}</b>
                <span className="text-[13px] text-slate-600">
                  {changeCount} variants · {m.offerCount} live dealer offers · {AUD.protectedBookings} paid bookings price-protected · circular uploaded {AUD.circular} by {AUD.uploadedBy}
                </span>
              </div>
              <span className="rounded-full px-2.5 py-[5px] text-xs font-bold" style={{ background: sent ? "#DBEAFE" : "#FFE4D5", color: sent ? "#1E3A8A" : "#9A3412" }}>
                {sent ? "Sent for approval" : "Needs approval"}
              </span>
              <button type="button" onClick={() => setApplyOpen(true)} className={`${abtn.navy} min-h-11 px-[18px]`}>
                {sent ? "View price change" : "Apply price change"}
              </button>
            </section>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <Segmented label="Variant filter" options={filters} value={filter} onChange={setFilter} size="sm" />
            <span className="text-[13px] text-slate-600">Reference ex-showroom · Noida / Greater Noida</span>
          </div>

          {/* Variant cards */}
          <div className="grid grid-cols-[repeat(auto-fill,minmax(min(270px,100%),1fr))] gap-3">
            {shown.map((v) => {
              const chg = !!v.next;
              return (
                <article key={v.name} className="flex flex-col gap-2.5 rounded-[14px] border bg-white px-4 py-3.5" style={{ borderColor: chg ? "#FED7AA" : "#E2E8F0" }}>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-col gap-0.5">
                      <b className="text-base">
                        {m.name} {v.name}
                      </b>
                      <span className="text-xs text-slate-600">{v.spec}</span>
                    </div>
                    <span className="whitespace-nowrap rounded-full px-2 py-[3px] text-[11px] font-bold" style={{ background: chg ? "#FFE4D5" : "#DBEAFE", color: chg ? "#9A3412" : "#1E3A8A" }}>
                      {chg ? `Changing ${m.from}` : "Live"}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-baseline gap-2.5">
                    <b className={`font-display text-[22px] ${chg ? "text-slate-400 line-through" : "text-navy"}`}>{inr(v.price)}</b>
                    {chg && <b className="font-display text-[22px]">→ {inr(v.next)}</b>}
                  </div>
                  {chg && (
                    <span className="self-start rounded-lg bg-red-50 px-2.5 py-1 text-xs font-bold text-red-800">
                      ▲ + {inr(v.next - v.price)} from {m.from}
                    </span>
                  )}
                  <div className="flex justify-between gap-2 border-t border-slate-200 pt-2 text-xs text-slate-600">
                    <span>{v.offers} live offers</span>
                    <span>{chg ? `Circular ${AUD.circular}` : "OEM price list v14"}</span>
                  </div>
                </article>
              );
            })}
          </div>
          <span className="text-xs text-slate-500">
            Offers more than 2% away from the reference price are held for review. Reference prices apply from the next price round, or through a manufacturer price change mid-month.
          </span>
        </div>
      </div>

      {applyOpen && changing && (
        <PriceChangeDrawer
          model={m}
          changeCount={changeCount}
          onClose={() => setApplyOpen(false)}
          onSaveDraft={() => {
            setApplyOpen(false);
            toast("Price change saved as draft.");
          }}
          onSend={() => {
            setApplyOpen(false);
            setSent(true);
            toast("Sent to a Super Admin for approval.");
          }}
        />
      )}
    </AdminMain>
  );
}
