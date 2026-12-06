"use client";

/*
 * QuotesView — the dealer offers page for one car (design screen C3).
 *
 * Sections, top to bottom:
 *   1. Title + navy "best offer is ₹X below the median" bar
 *   2. Price trend chart + "likely to rise in January" note
 *   3. CARNEX RECOMMENDS — the 3 picks
 *   4. All dealer offers — filters, toggles, offer cards, pagination
 *   5. Chat drawer (opens from any "Chat" button)
 *
 * State:
 *   filters     – the 5 dropdowns in the Filters panel ("any" = not used)
 *   filtersOpen – is the Filters panel showing?
 *   specialOnly / recoOnly – the two toggle buttons
 *   openId      – which offer card has its line items expanded
 *   page / perPage – pagination
 *   chatId      – which dealer's chat is open (null = closed)
 *   threads     – chat messages per dealer (sending adds here; nothing leaves the browser)
 */

import Link from "next/link";
import { useCallback, useMemo, useState } from "react";
import { ChevronDown, Filter, Gift, Lock, MessageCircle, Star, TrendingUp } from "lucide-react";
import { Stars } from "../Stars";
import { Pagination } from "../Pagination";
import { ChatDrawer } from "../chat/ChatDrawer";
import { Breadcrumb } from "../ui";
import { PriceTrend } from "./PriceTrend";
import { AL } from "@/app/data/after-login/routes";
import { CARS } from "@/app/data/after-login/cars";
import { CHAT_THREADS, FILTER_OPTIONS, QUICK_REPLIES, buildOffers, relPct } from "@/app/data/after-login/quotes";

const inr = (n) => "₹" + Math.round(n).toLocaleString("en-IN");
const NO_FILTERS = { stock: "any", del: "any", max: "any", home: "any", rel: "any" };
const FILTER_LABELS = { stock: "Stock", del: "Delivery by", max: "Max on-road price", home: "Delivery type", rel: "Dealer record" };

/* Text for an active-filter chip, e.g. "Delivery by 2 Dec". */
function chipLabel(key, value) {
  const opt = FILTER_OPTIONS[key].find((o) => o.value === value);
  if (key === "del") return `Delivery by ${opt.label}`;
  return opt.label;
}

export function QuotesView({ slug }) {
  // All prices, scores and picks for this car (recalculated only if the car changes).
  const data = useMemo(() => buildOffers(slug), [slug]);
  const { car, offers, picks, median, minTotal, trend, priceRise } = data;
  const hasCarPage = CARS.some((c) => c.slug === slug); // some cars (e.g. Verna) only have offers

  // --- State ---
  const [filters, setFilters] = useState(NO_FILTERS);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [specialOnly, setSpecialOnly] = useState(false);
  const [recoOnly, setRecoOnly] = useState(false);
  const [openId, setOpenId] = useState(null);
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(5);
  const [chat, setChat] = useState(null); // { id, draft } or null
  const [threads, setThreads] = useState(CHAT_THREADS);

  // Any change to filters sends the buyer back to page 1.
  const setFilter = (key, value) => {
    setFilters((f) => ({ ...f, [key]: value }));
    setPage(1);
  };
  const clearFilters = () => {
    setFilters(NO_FILTERS);
    setPage(1);
  };
  const activeKeys = Object.keys(filters).filter((k) => filters[k] !== "any");

  // --- Filtered + sorted list (best score first, like "Recommended" sort) ---
  const list = offers
    .filter((x) => {
      const f = filters;
      return (
        (!specialOnly || x.sp.length > 0) &&
        (!recoOnly || x.reco) &&
        (f.stock === "any" || x.stock === f.stock) &&
        (f.del === "any" || x.d <= Number(f.del)) &&
        (f.max === "any" || x.total <= Number(f.max)) &&
        (f.home === "any" || (f.home === "home" ? x.home : !x.home)) &&
        (f.rel === "any" || relPct(x) >= Number(f.rel))
      );
    })
    .sort((a, b) => b.score - a.score);
  const pageCount = Math.max(1, Math.ceil(list.length / perPage));
  const safePage = Math.min(page, pageCount);
  const visible = list.slice((safePage - 1) * perPage, safePage * perPage);

  const chatOffer = chat && offers.find((x) => x.id === chat.id);
  const closeChat = useCallback(() => setChat(null), []);

  return (
    <>
      {/* ---------- 1. Title ---------- */}
      <div className="flex flex-col gap-1.5">
        <Breadcrumb
          items={[
            { label: "Browse cars", href: AL.home },
            hasCarPage ? { label: car.name, href: AL.car(slug) } : { label: car.name },
            { label: "Offers" },
          ]}
        />
        <h1 className="m-0 font-display text-[28px] font-bold sm:text-[34px]">
          {car.name} {car.variant}
        </h1>
        <span className="text-[15px] text-slate-600">{car.sub} · Noida 201301 · November prices, fixed till 30 Nov</span>
      </div>

      <section aria-label="Savings" className="flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-navy px-6 py-5 text-white">
        <div className="flex items-center gap-4">
          <span className="flex size-12 flex-none items-center justify-center rounded-xl bg-brand text-navy">
            <TrendingUp className="size-6" strokeWidth={2.2} aria-hidden="true" />
          </span>
          <div className="flex flex-col gap-0.5">
            <span className="text-sm text-slate-300">Best offer is</span>
            <b className="font-display text-[22px] sm:text-[26px]">{inr(median - minTotal)} below the median offer</b>
          </div>
        </div>
      </section>

      {/* ---------- 2. Price trend ---------- */}
      <section aria-label="Price trend and outlook" className="flex flex-wrap items-stretch gap-6 rounded-2xl bg-white px-5 py-5 sm:px-6">
        <div className="flex min-w-0 flex-[999_1_420px] flex-col gap-2.5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="m-0 text-lg font-bold">Price trend · lowest on-road offer</h2>
            <span className="text-[13px] text-slate-600">Last 6 months · Noida</span>
          </div>
          <PriceTrend trend={trend} />
          <span className="text-[13px] text-slate-600">{trend.note}</span>
        </div>
        <div className="flex flex-[1_1_280px] flex-col gap-2.5 rounded-[14px] border border-orange-200 bg-cream px-[18px] py-4">
          <span className="self-start rounded-md border border-orange-200 bg-white px-2 py-[3px] text-[11px] font-bold tracking-[1px] text-rust">▲ LIKELY TO RISE IN JANUARY</span>
          <b className="text-base leading-snug">Manufacturer price increase of up to 2% from 1 Jan 2027</b>
          <span className="text-[13px] leading-normal text-slate-700">
            On this variant that is about {priceRise} more on ex-showroom. Offers booked now keep today’s price — your booking amount locks it.
          </span>
          <span className="text-xs text-slate-600">Based on the manufacturer’s notice. Not a guarantee — prices can also drop with year-end offers.</span>
        </div>
      </section>

      {/* ---------- 3. CARNEX recommends ---------- */}
      <section aria-label="Recommended by CARNEX" className="flex flex-col gap-4 rounded-2xl border-2 border-brand bg-white px-5 py-[22px] sm:px-6">
        <div className="flex flex-col gap-1">
          <span className="self-start rounded-md bg-brand px-2 py-1 text-[11px] font-bold tracking-[1px] text-navy">CARNEX RECOMMENDS</span>
          <h2 className="m-0 font-display text-2xl font-bold">Better deals our engine picked for you</h2>
          <span className="text-[13px] text-slate-600">
            Ranked on what’s best for you overall — price, extras and offers, buyer ratings, past delivery record, delivery time and stock. Not just the lowest price.
          </span>
        </div>
        <div className="grid gap-3.5 [grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr))]">
          {picks.map((p, i) => {
            const x = p.offer;
            return (
              <article key={x.id} className={`flex flex-col gap-2.5 rounded-[14px] border p-[18px] ${i === 0 ? "border-brand bg-cream" : "border-slate-200 bg-white"}`}>
                <span className={`text-xs font-bold tracking-[1px] ${i === 0 ? "text-brand-dark" : "text-blue-900"}`}>{p.tags.join(" · ")}</span>
                <div className="flex flex-wrap items-baseline gap-2.5">
                  <b className="font-display text-[19px] tracking-[1px]">{x.mask}</b>
                  <span className="flex items-center gap-1 text-[13px]">
                    <Stars value={x.rating} size={14} />
                    <b>{x.rating.toFixed(1)}</b>
                    <span className="text-slate-600">({x.reviews})</span>
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-display text-2xl font-bold">{inr(x.total)}</span>
                  <span className="text-[13px] text-slate-600">
                    {x.stock} · delivery {x.del} · {relPct(x)}% on time
                  </span>
                </div>
                <ul className="m-0 pl-[18px] text-[13px] leading-relaxed">
                  {p.why.map((w) => (
                    <li key={w}>{w}</li>
                  ))}
                </ul>
                <div className="mt-auto flex gap-2">
                  <button
                    type="button"
                    onClick={() => setChat({ id: x.id })}
                    className="min-h-[42px] flex-1 cursor-pointer rounded-[10px] border border-navy bg-white text-sm font-semibold text-navy hover:bg-slate-50"
                  >
                    Chat
                  </button>
                  <Link
                    href={AL.booking}
                    className="flex min-h-[42px] flex-[1.4] items-center justify-center rounded-[10px] bg-brand text-sm font-bold text-navy no-underline hover:bg-[#ff6a1f] hover:text-navy"
                  >
                    Choose this offer
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ---------- 4. All offers ---------- */}
      <h2 className="m-0 font-display text-[22px] font-bold">All {offers.length} dealer offers</h2>

      <div className="relative flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={() => setFiltersOpen((o) => !o)}
          aria-expanded={filtersOpen}
          aria-controls="quote-filters"
          className="flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border border-navy bg-white px-4 text-sm font-semibold text-navy"
        >
          <Filter className="size-[18px]" strokeWidth={2.2} aria-hidden="true" />
          Filters
          {activeKeys.length > 0 && <span className="rounded-full bg-brand px-2 py-px text-xs font-bold text-navy">{activeKeys.length}</span>}
          <ChevronDown className={`size-3.5 transition-transform ${filtersOpen ? "rotate-180" : ""}`} strokeWidth={2.6} aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => {
            setSpecialOnly((v) => !v);
            setPage(1);
          }}
          aria-pressed={specialOnly}
          className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border-2 border-brand px-4 text-sm font-bold text-navy ${specialOnly ? "bg-brand" : "bg-white"}`}
        >
          <Gift className="size-[18px]" strokeWidth={2.2} aria-hidden="true" />
          Special offers only · {offers.filter((x) => x.sp.length).length}
        </button>
        <button
          type="button"
          onClick={() => {
            setRecoOnly((v) => !v);
            setPage(1);
          }}
          aria-pressed={recoOnly}
          className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border-2 border-navy px-4 text-sm font-bold ${recoOnly ? "bg-navy text-white" : "bg-white text-navy"}`}
        >
          <Star className="size-[18px]" strokeWidth={2.2} aria-hidden="true" />
          Recommended · {picks.length}
        </button>
        {activeKeys.map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setFilter(k, "any")}
            aria-label={`Remove filter ${chipLabel(k, filters[k])}`}
            className="min-h-[34px] cursor-pointer rounded-full border-0 bg-blue-100 px-3 text-[13px] font-semibold text-blue-900"
          >
            {chipLabel(k, filters[k])} ×
          </button>
        ))}
        {activeKeys.length > 0 && (
          <button type="button" onClick={clearFilters} className="min-h-[34px] cursor-pointer border-0 bg-transparent px-2 text-[13px] font-semibold text-brand-dark underline">
            Clear all
          </button>
        )}

        {/* Dropdown panel with the 5 filters */}
        {filtersOpen && (
          <div
            id="quote-filters"
            role="region"
            aria-label="Filter quotes"
            className="absolute left-0 top-[52px] z-20 flex w-[720px] max-w-full flex-col gap-4 rounded-[14px] border border-slate-200 bg-white p-[18px] shadow-[0_16px_40px_rgba(11,25,44,0.18)]"
          >
            <div className="grid gap-3.5 [grid-template-columns:repeat(auto-fit,minmax(150px,1fr))]">
              {Object.keys(FILTER_OPTIONS).map((key) => (
                <label key={key} className="flex flex-col gap-1.5 text-[13px] font-semibold text-slate-600">
                  {FILTER_LABELS[key]}
                  <select
                    value={filters[key]}
                    onChange={(e) => setFilter(key, e.target.value)}
                    className="h-[42px] rounded-[10px] border border-slate-300 bg-white px-2.5 text-sm font-medium text-navy"
                  >
                    {FILTER_OPTIONS[key].map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </label>
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-3.5">
              <span className="text-[13px] text-slate-600">
                <b className="text-navy">{list.length}</b> of {offers.length} offers match
              </span>
              <div className="flex gap-2">
                <button type="button" onClick={clearFilters} className="min-h-10 cursor-pointer rounded-[10px] border border-slate-300 bg-white px-3.5 text-sm font-semibold">
                  Reset
                </button>
                <button type="button" onClick={() => setFiltersOpen(false)} className="min-h-10 cursor-pointer rounded-[10px] border-0 bg-navy px-[18px] text-sm font-bold text-white">
                  Show {list.length} offers
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {list.length === 0 && (
        <div className="flex flex-col items-center gap-2.5 rounded-[14px] bg-white p-7 text-center">
          <b className="text-[17px]">No offers match these filters</b>
          <span className="text-sm text-slate-600">Try a later delivery date or a higher price limit.</span>
          <button
            type="button"
            onClick={() => {
              clearFilters();
              setSpecialOnly(false);
              setRecoOnly(false);
            }}
            className="min-h-[42px] cursor-pointer rounded-[10px] border-0 bg-brand px-[18px] text-sm font-bold text-navy"
          >
            Clear filters
          </button>
        </div>
      )}

      <div className="flex flex-col gap-3.5">
        {visible.map((x) => (
          <OfferCard key={x.id} offer={x} open={openId === x.id} onToggle={() => setOpenId(openId === x.id ? null : x.id)} onChat={() => setChat({ id: x.id })} />
        ))}
        {list.length > 0 && (
          <Pagination
            page={safePage}
            perPage={perPage}
            total={list.length}
            noun="dealer offers"
            onPage={setPage}
            onPerPage={(n) => {
              setPerPage(n);
              setPage(1);
            }}
            perPageOptions={[5, 10]}
            perPageLabel="Per page"
            className="rounded-xl bg-white px-4 py-3"
          />
        )}
      </div>

      {/* ---------- 5. Chat drawer ---------- */}
      {chatOffer && (
        <ChatDrawer
          key={chatOffer.id}
          title={chatOffer.mask}
          initials={chatOffer.mask.slice(0, 2)}
          subtitle={`Dealer · ${chatOffer.stock} · delivery ${chatOffer.del}`}
          authorName={chatOffer.mask}
          notice={
            <span className="flex items-start gap-2.5">
              <Lock className="mt-px size-[18px] flex-none" strokeWidth={2} aria-hidden="true" />
              <span>
                <b>Protected by CARNEX.</b> Phone numbers, emails, addresses, links and requests to deal outside CARNEX are hidden until 24 hours after your payment. Chats are
                monitored by CARNEX staff and can’t be deleted.
              </span>
            </span>
          }
          messages={threads[chatOffer.id] || []}
          quickReplies={QUICK_REPLIES}
          onSend={(text) => setThreads((t) => ({ ...t, [chatOffer.id]: [...(t[chatOffer.id] || []), { me: true, text, at: "Just now" }] }))}
          onClose={closeChat}
        />
      )}
    </>
  );
}

/* ---------- One dealer offer card ---------- */
function OfferCard({ offer: x, open, onToggle, onChat }) {
  // Border colour: orange for the best price, navy for special/recommended offers.
  const border = x.best ? "border-brand" : x.sp.length || x.reco ? "border-navy" : "border-white";
  const change =
    x.chg < 0
      ? { text: `▼ ${inr(-x.chg)} lower than Oct`, cls: "bg-blue-100 text-blue-900" }
      : x.chg > 0
        ? { text: `▲ ${inr(x.chg)} higher than Oct`, cls: "bg-red-50 text-red-800" }
        : { text: "Same as Oct", cls: "bg-slate-100 text-slate-600" };

  // Line items for the expandable table.
  const lines = [
    ["Ex-showroom price", "Matches reference price", inr(x.l.ex)],
    ["Dealer discount", "Cash discount", `− ${inr(x.l.disc)}`],
    ["Manufacturer benefit", "Open to all buyers", `− ${inr(x.l.oem)}`],
    ["Registration, road tax & RTO", "Set by UP govt", inr(x.l.rto)],
    ["Insurance", "Optional — you may buy elsewhere", inr(x.l.ins)],
    ["Accessories", x.l.acc ? "Mats, mud flaps, perfume" : "None", inr(x.l.acc)],
    ...(x.l.warr ? [["Extended warranty", "3+2 years", inr(x.l.warr)]] : []),
    ...(x.l.hand ? [["Handling / logistics", "Shown as its own line", inr(x.l.hand)]] : []),
  ];

  return (
    <article className={`overflow-hidden rounded-2xl border-2 bg-white ${border}`}>
      {x.sp.length > 0 && (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5 bg-navy px-5 py-3 text-white sm:px-6">
          <span className="flex items-center gap-2 text-[13px] font-bold tracking-[1px]">
            <Gift className="size-[18px]" strokeWidth={2.2} aria-hidden="true" />
            SPECIAL OFFER
          </span>
          {x.sp.map((o) => (
            <span key={o.t} className="rounded-full bg-navy-line px-3 py-[5px] text-[13px] font-semibold">
              {o.t}
              <span className="font-bold text-brand-soft"> · {o.v}</span>
            </span>
          ))}
          <span className="text-xs font-bold sm:ml-auto">{x.sp.some((o) => o.c) ? "Conditional · not in total" : "Included free · in this offer"}</span>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-5 px-5 py-5 sm:px-6">
        <div className="flex min-w-0 flex-[1_1_240px] flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="m-0 font-display text-[19px] font-bold tracking-[1px]">{x.mask}</h2>
            <span title="Full name shown 24 hours after your payment, once the free-cancellation window ends" className="flex items-center gap-1 text-xs text-slate-600">
              <Lock className="size-[13px]" strokeWidth={2.4} aria-hidden="true" />
              Name shown 24h after payment
            </span>
            {x.best && <span className="rounded-md bg-brand px-2 py-1 text-[11px] font-bold tracking-[0.5px] text-navy">BEST PRICE</span>}
            {x.reco && <span className="rounded-md bg-navy px-2 py-1 text-[11px] font-bold tracking-[0.5px] text-white">RECOMMENDED</span>}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Stars value={x.rating} size={16} />
            <b className="text-[15px]">{x.rating.toFixed(1)}</b>
            <span className="text-[13px] text-slate-600">({x.reviews} reviews)</span>
          </div>
          <span className="text-[13px] font-semibold text-slate-700">{x.rel}</span>
        </div>

        <dl className="m-0 grid min-w-0 flex-[2_1_420px] grid-cols-3 gap-3">
          {[
            ["STOCK", x.stock],
            ["DELIVERY BY", x.del],
            ["PRICE VALID", x.valid],
          ].map(([k, v]) => (
            <div key={k} className="flex flex-col gap-1">
              <dt className="text-xs font-semibold text-slate-600">{k}</dt>
              <dd className="m-0 text-[15px] font-semibold">{v}</dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-[1_1_200px] flex-col items-start gap-1 sm:items-end">
          <span className="text-xs font-semibold text-slate-600">TOTAL ON-ROAD</span>
          <span className="font-display text-[28px] font-bold">{inr(x.total)}</span>
          <span title="Change vs this dealer’s October offer" className={`rounded-full px-2 py-[3px] text-xs font-bold ${change.cls}`}>
            {change.text}
          </span>
          <span className="text-[13px] text-slate-600">Booking amount {inr(x.book)} · set by dealer</span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-5 py-3 sm:px-6">
        <button type="button" onClick={onToggle} aria-expanded={open} className="min-h-11 cursor-pointer border-0 bg-transparent px-1 text-sm font-semibold text-navy underline">
          {open ? "Hide line items" : "See line items"}
        </button>
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="text-[13px] text-slate-600">{x.home ? "Home delivery available" : "Showroom pickup only"}</span>
          <button
            type="button"
            onClick={onChat}
            className="flex min-h-11 cursor-pointer items-center gap-2 rounded-[10px] border border-navy bg-white px-4 text-[15px] font-semibold text-navy hover:bg-slate-50"
          >
            <MessageCircle className="size-[18px]" strokeWidth={2} aria-hidden="true" />
            Chat with dealer
          </button>
          <Link
            href={AL.booking}
            className={`flex min-h-11 items-center rounded-[10px] px-5 text-[15px] font-bold no-underline ${
              x.best ? "bg-brand text-navy hover:bg-[#ff6a1f] hover:text-navy" : "bg-navy text-white hover:bg-navy-raised hover:text-white"
            }`}
          >
            Choose this offer
          </Link>
        </div>
      </div>

      {open && (
        <div className="relative overflow-x-auto px-5 pb-5 pt-2 sm:px-6">
          <table className="w-full min-w-[520px] border-collapse text-sm">
            <caption className="py-2 text-left font-semibold text-slate-600">Line-by-line offer (checked by CARNEX: lines add up to the total)</caption>
            <tbody>
              {lines.map(([label, note, amount]) => (
                <tr key={label} className="border-t border-slate-200">
                  <th scope="row" className="py-2.5 text-left font-medium">{label}</th>
                  <td className="py-2.5 text-slate-600">{note}</td>
                  <td className="py-2.5 text-right font-semibold tabular-nums">{amount}</td>
                </tr>
              ))}
              <tr className="border-t-2 border-navy">
                <th scope="row" className="py-3 text-left">Total on-road</th>
                <td />
                <td className="py-3 text-right text-base font-bold">{inr(x.total)}</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </article>
  );
}
