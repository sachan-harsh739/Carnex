"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { X } from "lucide-react";
import { BODY_TYPES, BUDGET_RANGES, CARS, ROUTES } from "@/app/data/home";
import { useLocation } from "../components/AppProviders";
import { CarCard } from "../components/CarCard";
import { SmartLink } from "../components/SmartLink";

const SORTS = [
  { id: "popular", label: "Most dealers" },
  { id: "low", label: "Price: low to high" },
  { id: "high", label: "Price: high to low" },
];

function FilterGroup({ title, children }) {
  return (
    <fieldset className="m-0 flex flex-col gap-1.5 border-0 p-0">
      <legend className="mb-2 text-[13px] font-bold tracking-[1px] text-slate-600">{title}</legend>
      {children}
    </fieldset>
  );
}

function Option({ checked, onChange, children, name }) {
  return (
    <label
      className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border px-3.5 text-[15px] font-semibold transition-colors ${
        checked ? "border-brand bg-cream text-navy" : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
      }`}
    >
      <input type="radio" name={name} checked={checked} onChange={onChange} className="size-4 accent-[#ff5500]" />
      {children}
    </label>
  );
}

export function BrowseResults() {
  const params = useSearchParams();
  const router = useRouter();
  const { location } = useLocation();

  const q = params.get("q") ?? "";
  const budget = BUDGET_RANGES[params.get("budget")] ? params.get("budget") : "";
  const body = BODY_TYPES.some((b) => b.id === params.get("body")) ? params.get("body") : "";
  const sort = SORTS.some((s) => s.id === params.get("sort")) ? params.get("sort") : "popular";

  function update(key, value) {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    const qs = next.toString();
    router.replace(qs ? `${ROUTES.browse}?${qs}` : ROUTES.browse, { scroll: false });
  }

  const needle = q.trim().toLowerCase();
  let cars = CARS.filter(
    (c) =>
      (!budget || BUDGET_RANGES[budget].test(c)) &&
      (!body || c.tags.includes(body)) &&
      (!needle || `${c.name} ${c.type}`.toLowerCase().includes(needle)),
  );
  if (sort === "low") cars = [...cars].sort((a, b) => a.min - b.min);
  if (sort === "high") cars = [...cars].sort((a, b) => b.max - a.max);
  if (sort === "popular") cars = [...cars].sort((a, b) => b.dealers - a.dealers);

  const chips = [
    q && { key: "q", label: `“${q}”` },
    budget && { key: "budget", label: BUDGET_RANGES[budget].label },
    body && { key: "body", label: BODY_TYPES.find((b) => b.id === body).label },
  ].filter(Boolean);

  return (
    <div className="mx-auto flex max-w-[1280px] flex-col gap-6">
      <div className="flex flex-col gap-1">
        <nav aria-label="Breadcrumb" className="text-sm text-slate-600">
          <SmartLink href={ROUTES.home} className="text-slate-600 underline hover:text-navy">
            Home
          </SmartLink>{" "}
          / Browse cars
        </nav>
        <h1 className="m-0 font-display text-[30px] font-bold sm:text-[40px]">New cars in {location.city}</h1>
        <p className="m-0 text-[17px] text-slate-600">
          Every car below has live on-road offers from verified dealers near {location.pin}.
        </p>
      </div>

      <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
        <aside aria-label="Filters" className="flex flex-col gap-6 rounded-[20px] bg-white p-5 lg:sticky lg:top-4 lg:w-[280px] lg:flex-none">
          <FilterGroup title="BUDGET (EX-SHOWROOM)">
            <Option name="budget" checked={!budget} onChange={() => update("budget", "")}>
              Any budget
            </Option>
            {Object.entries(BUDGET_RANGES).map(([id, r]) => (
              <Option key={id} name="budget" checked={budget === id} onChange={() => update("budget", id)}>
                {r.label}
              </Option>
            ))}
          </FilterGroup>
          <FilterGroup title="BODY TYPE">
            <Option name="body" checked={!body} onChange={() => update("body", "")}>
              Any body type
            </Option>
            {BODY_TYPES.map((b) => (
              <Option key={b.id} name="body" checked={body === b.id} onChange={() => update("body", b.id)}>
                {b.label}
              </Option>
            ))}
          </FilterGroup>
        </aside>

        <section aria-label="Results" className="flex min-w-0 flex-1 flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-[20px] bg-white px-5 py-4">
            <div className="flex flex-wrap items-center gap-2">
              <b className="text-[15px]">
                {cars.length} {cars.length === 1 ? "car" : "cars"}
              </b>
              {chips.map((c) => (
                <button
                  key={c.key}
                  type="button"
                  onClick={() => update(c.key, "")}
                  className="flex cursor-pointer items-center gap-1.5 rounded-full bg-peach px-3 py-1 text-[13px] font-bold text-rust transition-colors hover:bg-orange-200"
                >
                  {c.label}
                  <X className="size-3.5" strokeWidth={3} aria-label="Remove filter" />
                </button>
              ))}
            </div>
            <label className="flex items-center gap-2 text-sm font-semibold text-slate-600">
              Sort
              <select
                value={sort}
                onChange={(e) => update("sort", e.target.value === "popular" ? "" : e.target.value)}
                className="cursor-pointer rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-sm font-semibold text-navy outline-none focus:border-brand"
              >
                {SORTS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {cars.length ? (
            <div className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-4">
              {cars.map((car) => (
                <CarCard key={car.slug} car={car} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3 rounded-[20px] bg-white px-6 py-14 text-center">
              <b className="font-display text-2xl">No cars match these filters</b>
              <p className="m-0 text-slate-600">Try a wider budget or another body type.</p>
              <button
                type="button"
                onClick={() => router.replace(ROUTES.browse)}
                className="mt-2 min-h-11 cursor-pointer rounded-xl bg-brand px-5 font-bold text-navy transition-colors hover:bg-[#ff6a1f]"
              >
                Clear all filters
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
