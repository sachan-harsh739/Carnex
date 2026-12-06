"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import {
  BODY_IDS,
  BODY_OPTIONS,
  BODY_TYPES,
  BUDGET_IDS,
  CARS,
  BRAND_OPTIONS,
  BUDGET_OPTIONS,
  MODEL_OPTIONS,
  ROUTES,
  SEARCH_TABS,
} from "@/app/data/home";
import { SmartLink } from "../SmartLink";
import { CarArt } from "../CarArt";

function SelectField({ label, value, options, onChange, first = false }) {
  return (
    <label
      className={`flex flex-col gap-0.5 px-3.5 py-2.5 text-xs font-semibold text-slate-600 transition-colors focus-within:bg-cream ${
        first ? "" : "border-t border-slate-300"
      }`}
    >
      {label}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="cursor-pointer border-0 bg-transparent py-1 text-base font-semibold text-navy outline-none"
      >
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}

function FindCarForm() {
  const [tab, setTab] = useState("budget");
  const [budget, setBudget] = useState(BUDGET_OPTIONS[0]);
  const [bodyType, setBodyType] = useState(BODY_OPTIONS[0]);
  const [bodyPick, setBodyPick] = useState("suv");
  const [brand, setBrand] = useState(BRAND_OPTIONS[0]);
  const [model, setModel] = useState(MODEL_OPTIONS[0]);
  const router = useRouter();

  function onSubmit(e) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (tab === "budget") {
      params.set("budget", BUDGET_IDS[budget]);
      if (BODY_IDS[bodyType]) params.set("body", BODY_IDS[bodyType]);
    } else if (tab === "body") {
      params.set("body", bodyPick);
    } else {
      const car = CARS.find((c) => c.name === `Hyundai ${model}`);
      if (car) return router.push(ROUTES.car(car.slug));
    }
    const qs = params.toString();
    router.push(qs ? `${ROUTES.browse}?${qs}` : ROUTES.browse);
  }

  return (
    <form
      aria-label="Find your car"
      onSubmit={onSubmit}
      className="box-border flex w-full min-w-0 flex-col gap-[18px] rounded-[20px] bg-white p-5 text-navy shadow-[0_24px_60px_rgba(0,0,0,0.3)] sm:p-7 lg:w-[420px] lg:flex-none"
    >
      <h1 className="m-0 font-display text-[28px] font-bold leading-[1.1] sm:text-[32px]">Find your new car</h1>

      <div role="tablist" aria-label="Search by" className="grid grid-cols-3 gap-1.5 rounded-xl bg-slate-100 p-[5px]">
        {SEARCH_TABS.map((t) => {
          const on = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setTab(t.id)}
              className={`min-h-11 cursor-pointer rounded-[9px] border-0 text-sm font-semibold transition-colors ${
                on ? "bg-navy text-white" : "bg-transparent text-navy hover:bg-white"
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {tab === "budget" && (
        <div className="animate-fade-up flex flex-col overflow-hidden rounded-xl border border-slate-300">
          <SelectField first label="Budget (ex-showroom)" value={budget} options={BUDGET_OPTIONS} onChange={setBudget} />
          <SelectField label="Body type" value={bodyType} options={BODY_OPTIONS} onChange={setBodyType} />
        </div>
      )}

      {tab === "body" && (
        <div className="animate-fade-up grid grid-cols-3 gap-2">
          {BODY_TYPES.map((b) => {
            const on = bodyPick === b.id;
            return (
              <button
                key={b.id}
                type="button"
                aria-pressed={on}
                onClick={() => setBodyPick(b.id)}
                className={`flex cursor-pointer flex-col items-center gap-0.5 rounded-xl px-1 py-2 text-[13px] font-semibold transition-colors ${
                  on ? "border-2 border-brand bg-cream" : "border border-slate-300 bg-white hover:border-slate-400"
                }`}
              >
                <span className="w-full max-w-[88px]">
                  <CarArt shape={b.shape} view="left" color="#64748B" decorative />
                </span>
                {b.label}
              </button>
            );
          })}
        </div>
      )}

      {tab === "brand" && (
        <div className="animate-fade-up flex flex-col overflow-hidden rounded-xl border border-slate-300">
          <SelectField first label="Brand" value={brand} options={BRAND_OPTIONS} onChange={setBrand} />
          <SelectField label="Model" value={model} options={MODEL_OPTIONS} onChange={setModel} />
        </div>
      )}

      <button
        type="submit"
        className="group flex min-h-[54px] cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand text-[17px] font-bold text-navy transition-colors hover:bg-[#ff6a1f] active:scale-[0.99]"
      >
        Browse cars
        <ArrowRight className="size-[18px] transition-transform group-hover:translate-x-0.5" strokeWidth={2.6} aria-hidden="true" />
      </button>

      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <span className="text-slate-600">Know your car already?</span>
        <SmartLink href={ROUTES.login} className="font-bold text-brand-dark hover:underline">
          See dealer offers →
        </SmartLink>
      </div>
    </form>
  );
}

export function Hero() {
  return (
    <section className="overflow-hidden bg-navy px-4 pb-14 pt-10 text-white sm:px-8">
      <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-10 lg:flex-row">
        <FindCarForm />

        <div className="flex w-full min-w-0 flex-1 flex-col gap-[18px]">
          <span className="self-start rounded-full border border-brand/45 bg-brand/16 px-3.5 py-1.5 text-[13px] font-bold tracking-[0.5px] text-brand-soft">
            NOW LIVE IN NOIDA &amp; GREATER NOIDA
          </span>
          <p className="m-0 max-w-[520px] text-lg leading-normal text-slate-300">
            Every month, verified dealers compete for 7 days to offer the lowest on-road price. You see the best 4 offers instantly — no waiting. Free for buyers.
          </p>
          <div className="relative mt-1">
            <div aria-hidden="true" className="absolute bottom-0 left-[8%] right-[4%] top-[10%] rounded-t-[50%] bg-navy-raised" />
            <div className="relative">
              <CarArt shape="suv" view="front34" color="#FF5500" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
