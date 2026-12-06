"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, BadgeCheck, EyeOff, ReceiptText } from "lucide-react";
import { ROUTES } from "@/app/data/home";
import { useLocation } from "../../components/AppProviders";
import { CarArt } from "../../components/CarArt";
import { CarCard } from "../../components/CarCard";
import { SmartLink } from "../../components/SmartLink";
import { btnPrimary, btnSecondary } from "../../components/ui";

const VIEWS = [
  { id: "front34", label: "Front ¾" },
  { id: "left", label: "Side" },
  { id: "front", label: "Front" },
  { id: "rear", label: "Rear" },
  { id: "top", label: "Top" },
];

const PROMISES = [
  { icon: BadgeCheck, text: "Only verified, authorised dealers" },
  { icon: ReceiptText, text: "Every charge itemised, matched at delivery" },
  { icon: EyeOff, text: "Your number stays private until you book" },
];

export function CarDetail({ car, detail, similar }) {
  const [view, setView] = useState("front34");
  const [color, setColor] = useState(detail.colors[0]);
  const [variant, setVariant] = useState(detail.variants[0].name);
  const { location } = useLocation();
  const offersHref = `${ROUTES.login}?next=${encodeURIComponent(ROUTES.offers(car.slug))}`;

  return (
    <div className="mx-auto flex max-w-[1280px] flex-col gap-6">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-1.5 text-sm text-slate-600">
        <SmartLink href={ROUTES.home} className="text-slate-600 underline hover:text-navy">
          Home
        </SmartLink>
        /
        <SmartLink href={ROUTES.browse} className="text-slate-600 underline hover:text-navy">
          Browse cars
        </SmartLink>
        / <span className="text-navy">{car.name}</span>
      </nav>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_420px]">
        <section aria-label="Car views" className="flex flex-col gap-4 rounded-[20px] bg-white p-4 sm:p-6">
          <div className="rounded-2xl bg-slate-100 px-4 pt-6 sm:px-10">
            <div key={`${view}-${color.hex}`} className="animate-fade-up">
              <CarArt shape={car.shape} view={view} color={color.hex} bg="#F1F5F9" />
            </div>
          </div>
          <div role="tablist" aria-label="Choose a view" className="flex gap-2 overflow-x-auto [scrollbar-width:none]">
            {VIEWS.map((v) => {
              const on = v.id === view;
              return (
                <button
                  key={v.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setView(v.id)}
                  className={`min-h-11 flex-none cursor-pointer rounded-xl px-4 text-sm font-semibold transition-colors ${
                    on ? "bg-navy text-white" : "border border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                  }`}
                >
                  {v.label}
                </button>
              );
            })}
          </div>
          <dl className="m-0 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {Object.entries(detail.specs).map(([k, v]) => (
              <div key={k} className="rounded-xl bg-slate-100 px-4 py-3">
                <dt className="text-xs font-bold tracking-[0.5px] text-slate-600">{k.toUpperCase()}</dt>
                <dd className="m-0 mt-1 text-[15px] font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-label="Configure" className="flex flex-col gap-5 rounded-[20px] bg-white p-5 sm:p-7">
          <div className="flex flex-col gap-1.5">
            <span className="text-[13px] font-bold tracking-[1px] text-brand-dark">{car.type.toUpperCase()}</span>
            <h1 className="m-0 font-display text-[32px] font-bold leading-tight sm:text-[38px]">{car.name}</h1>
            <p className="m-0 text-[15px] text-slate-600">{detail.tagline}</p>
          </div>
          <div className="flex items-baseline justify-between gap-3 border-b border-slate-200 pb-4">
            <b className="font-display text-2xl">{car.price}</b>
            <span className="text-xs text-slate-600">Ref. ex-showroom</span>
          </div>

          <fieldset className="m-0 flex flex-col gap-2.5 border-0 p-0">
            <legend className="mb-2.5 text-[15px] font-semibold">
              Colour · <span className="font-normal text-slate-600">{color.name}</span>
            </legend>
            <div className="flex gap-2.5">
              {detail.colors.map((c) => {
                const on = c.hex === color.hex;
                return (
                  <button
                    key={c.hex}
                    type="button"
                    aria-label={c.name}
                    aria-pressed={on}
                    onClick={() => setColor(c)}
                    className="size-9 cursor-pointer rounded-full border border-slate-300 transition-shadow"
                    style={{ background: c.hex, boxShadow: on ? "0 0 0 2px #fff, 0 0 0 4px #FF5500" : undefined }}
                  />
                );
              })}
            </div>
          </fieldset>

          <fieldset className="m-0 flex flex-col gap-2 border-0 p-0">
            <legend className="mb-2.5 text-[15px] font-semibold">Variant</legend>
            {detail.variants.map((v) => {
              const on = v.name === variant;
              return (
                <label
                  key={v.name}
                  className={`flex min-h-12 cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 text-[15px] transition-colors ${
                    on ? "border-2 border-brand bg-cream" : "border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <span className="flex items-center gap-3 font-semibold">
                    <input type="radio" name="variant" checked={on} onChange={() => setVariant(v.name)} className="size-4 accent-[#ff5500]" />
                    {v.name}
                  </span>
                  <span className="text-slate-600">{v.price}</span>
                </label>
              );
            })}
          </fieldset>

          <div className="flex flex-col gap-2 rounded-xl bg-navy p-4 text-white">
            <b className="text-[15px]">{car.dealers} verified dealers in {location.city} have offers for this car</b>
            <span className="text-sm text-slate-300">Log in to see every on-road price, with the best deals recommended.</span>
          </div>

          <div className="flex flex-col gap-2.5">
            <SmartLink href={offersHref} className={btnPrimary}>
              See dealer offers
              <ArrowRight className="size-[18px]" strokeWidth={2.6} aria-hidden="true" />
            </SmartLink>
            <SmartLink href={ROUTES.browse} className={btnSecondary}>
              <ArrowLeft className="size-[18px]" strokeWidth={2.4} aria-hidden="true" />
              Back to browse
            </SmartLink>
          </div>

          <ul className="m-0 flex list-none flex-col gap-2 p-0 text-sm text-slate-700">
            {PROMISES.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-2.5">
                <Icon className="size-[18px] flex-none text-brand-dark" aria-hidden="true" />
                {text}
              </li>
            ))}
            <li className="pl-7 text-slate-600">
              Questions?{" "}
              <SmartLink href={ROUTES.howItWorks} className="font-semibold text-navy underline">
                How it works
              </SmartLink>{" "}
              ·{" "}
              <SmartLink href={ROUTES.help} className="font-semibold text-navy underline">
                Help centre
              </SmartLink>
            </li>
          </ul>
        </section>
      </div>

      {similar.length > 0 && (
        <section aria-label="Similar cars" className="flex flex-col gap-4 rounded-[20px] bg-white p-5 sm:p-7">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="m-0 font-display text-2xl font-bold">Similar cars</h2>
            <SmartLink href={ROUTES.browse} className="text-[15px] font-bold text-navy hover:text-brand-dark">
              View all cars →
            </SmartLink>
          </div>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-4">
            {similar.map((c) => (
              <CarCard key={c.slug} car={c} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
