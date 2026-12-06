"use client";

/*
 * BrowseCars — the whole interactive part of the After Login home page (C0):
 * search bar, Filters button + filter panel, sort menu, "Popular" chips,
 * active-filter chips and the grid of car cards.
 *
 * All filtering happens in the browser on the sample CARS list.
 * API-ready: later, send the same state (q, brands, feats, body, fuel,
 * budget, sort) as query params to GET /api/cars and render the response.
 */

import { useEffect, useMemo, useRef, useState } from "react";
import { Filter, Search } from "lucide-react";
import { CarTile } from "./CarTile";
import { BODIES, BRANDS, BUDGETS, CARS, FEATURES, FUELS, QUICK_SEARCHES, SORTS } from "@/app/data/after-login/cars";
import { USER } from "@/app/data/after-login/user";

/* The starting (empty) filter values — also used by "Clear all". */
const NO_FILTERS = { q: "", brands: [], feats: [], body: "All", fuel: "All", budget: 99 };

/*
 * Does one car pass the current filters?
 * `skip` lets us ignore one filter group — used for the little counts next to
 * each checkbox (e.g. "Hyundai 3" counts cars ignoring the Company filter).
 */
function passes(car, f, skip) {
  const q = f.q.trim().toLowerCase();
  const text = `${car.name} ${car.brand} ${car.type} ${car.fuel.join(" ")} ${car.f.join(" ")}`.toLowerCase();
  return (
    (!q || text.includes(q)) &&
    (skip === "brand" || f.brands.length === 0 || f.brands.includes(car.brand)) &&
    (skip === "feat" || f.feats.every((x) => car.f.includes(x))) &&
    (f.body === "All" || car.body === f.body) &&
    (f.fuel === "All" || car.fuel.includes(f.fuel)) &&
    car.min < f.budget
  );
}

const SORTERS = {
  pop: (a, b) => a.pop - b.pop,
  low: (a, b) => a.min - b.min,
  high: (a, b) => b.min - a.min,
  dealers: (a, b) => b.dealers - a.dealers,
};

export function BrowseCars() {
  // --- State ---
  const [filters, setFilters] = useState(NO_FILTERS); // what the user is filtering by
  const [sort, setSort] = useState("pop"); // sort order of the grid
  const [showFilters, setShowFilters] = useState(false); // is the filter panel open?
  const hideTimer = useRef(null); // timer that auto-closes the filter panel

  // The design closes the filter panel by itself: 12 s after opening it,
  // or 1.8 s after picking something — so the results get the full width.
  function armAutoHide(ms) {
    clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setShowFilters(false), ms);
  }
  useEffect(() => () => clearTimeout(hideTimer.current), []); // clean up on leave

  function toggleFilters() {
    const open = !showFilters;
    setShowFilters(open);
    if (open) armAutoHide(12000);
    else clearTimeout(hideTimer.current);
  }

  // Change one or more filter values from inside the panel.
  function pick(changes) {
    setFilters((cur) => ({ ...cur, ...changes }));
    if (showFilters) armAutoHide(1800);
  }

  // Add/remove a value in a checkbox list (brands or feats).
  function toggleIn(key, value) {
    const list = filters[key];
    pick({ [key]: list.includes(value) ? list.filter((x) => x !== value) : [...list, value] });
  }

  // --- Derived values (recalculated only when filters/sort change) ---
  const results = useMemo(() => CARS.filter((c) => passes(c, filters)).sort(SORTERS[sort]), [filters, sort]);

  // Blue "chips" that show every active filter; clicking one removes it.
  const chips = [
    ...filters.brands.map((b) => ({ label: b, clear: () => toggleIn("brands", b) })),
    ...filters.feats.map((x) => ({ label: x, clear: () => toggleIn("feats", x) })),
    ...(filters.body !== "All" ? [{ label: filters.body, clear: () => setFilters((c) => ({ ...c, body: "All" })) }] : []),
    ...(filters.fuel !== "All" ? [{ label: filters.fuel, clear: () => setFilters((c) => ({ ...c, fuel: "All" })) }] : []),
    ...(filters.budget < 99 ? [{ label: `Under ₹${filters.budget} L`, clear: () => setFilters((c) => ({ ...c, budget: 99 })) }] : []),
    ...(filters.q.trim() ? [{ label: `“${filters.q}”`, clear: () => setFilters((c) => ({ ...c, q: "" })) }] : []),
  ];
  const clearAll = () => setFilters(NO_FILTERS);

  return (
    <>
      {/* ---------- Navy search hero ---------- */}
      <section aria-label="Search cars" className="flex flex-col gap-3.5 rounded-[18px] bg-navy p-5 sm:px-7 sm:py-[26px]">
        <div className="flex flex-col gap-1">
          <span className="text-[13px] font-bold tracking-[1px] text-brand-soft">WELCOME BACK, {USER.firstName.toUpperCase()}</span>
          <h1 className="m-0 font-display text-[28px] font-bold text-white sm:text-[32px]">Find your next car</h1>
          <span className="text-[15px] text-slate-300">November dealer prices are live in Noida — every car below has offers ready now.</span>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <label className="flex min-h-14 min-w-0 flex-[1_1_420px] items-center gap-2.5 rounded-xl bg-white px-4">
            <Search className="size-5 flex-none text-slate-600" strokeWidth={2.2} aria-hidden="true" />
            <span className="sr-only">Search cars</span>
            <input
              type="search"
              value={filters.q}
              onChange={(e) => setFilters((c) => ({ ...c, q: e.target.value }))}
              placeholder="Search by car, brand or feature — e.g. Creta, Tata, sunroof"
              className="min-h-[54px] w-full min-w-0 flex-1 border-0 bg-transparent text-base font-medium text-navy outline-none placeholder:text-slate-400"
            />
          </label>
          <button
            type="button"
            onClick={toggleFilters}
            aria-expanded={showFilters}
            aria-controls="car-filters"
            className={`flex min-h-14 cursor-pointer items-center gap-2 rounded-xl border border-brand px-[18px] text-[15px] font-bold transition-colors ${
              showFilters ? "bg-brand text-navy" : "bg-transparent text-white hover:bg-white/5"
            }`}
          >
            <Filter className="size-[18px]" strokeWidth={2.2} aria-hidden="true" />
            {showFilters ? "Hide filters" : "Filters"}
            {chips.length > 0 && <span className="rounded-full bg-navy px-2 py-0.5 text-xs text-white">{chips.length}</span>}
          </button>
          <label className="flex min-h-14 items-center gap-2 rounded-xl border border-navy-line bg-navy-raised px-3.5 text-sm font-semibold text-slate-300">
            Sort
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="cursor-pointer border-0 bg-transparent text-sm font-semibold text-white outline-none">
              {SORTS.map((s) => (
                <option key={s.value} value={s.value} className="text-navy">
                  {s.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[13px] text-slate-300">Popular:</span>
          {QUICK_SEARCHES.map((k) => (
            <button
              key={k.label}
              type="button"
              onClick={() => setFilters((c) => ({ ...c, q: k.q }))}
              className="min-h-8 cursor-pointer rounded-full border border-slate-700 bg-transparent px-3 text-[13px] font-medium text-white transition-colors hover:border-slate-400"
            >
              {k.label}
            </button>
          ))}
        </div>
      </section>

      <div className="flex flex-wrap items-start gap-6">
        {/* ---------- Filter panel (only when open) ---------- */}
        {showFilters && (
          <aside id="car-filters" aria-label="Filters" className="flex flex-[1_1_250px] flex-col gap-[22px] rounded-2xl border border-slate-200 bg-white p-[22px]">
            <div className="flex items-center justify-between">
              <div className="flex flex-col gap-0.5">
                <b className="text-[17px]">Filters</b>
                <span className="text-xs text-slate-600">Closes after you pick</span>
              </div>
              {chips.length > 0 && (
                <button type="button" onClick={clearAll} className="cursor-pointer border-0 bg-transparent text-[13px] font-semibold text-brand-dark underline">
                  Clear all
                </button>
              )}
            </div>

            <CheckList
              legend="Company"
              items={BRANDS}
              selected={filters.brands}
              count={(b) => CARS.filter((c) => c.brand === b && passes(c, filters, "brand")).length}
              onToggle={(b) => toggleIn("brands", b)}
            />
            <CheckList
              legend="Features"
              items={FEATURES}
              selected={filters.feats}
              count={(x) => CARS.filter((c) => c.f.includes(x) && passes(c, filters, "feat")).length}
              onToggle={(x) => toggleIn("feats", x)}
            />
            <PillGroup legend="Body type" items={BODIES} value={filters.body} onPick={(v) => pick({ body: v })} />
            <PillGroup legend="Fuel" items={FUELS} value={filters.fuel} onPick={(v) => pick({ fuel: v })} />

            <label className="flex flex-col gap-2 text-sm font-bold">
              Budget (ex-showroom)
              <select
                value={filters.budget}
                onChange={(e) => pick({ budget: Number(e.target.value) })}
                className="h-[42px] rounded-[10px] border border-slate-300 bg-white px-2.5 text-sm font-medium"
              >
                {BUDGETS.map((b) => (
                  <option key={b.value} value={b.value}>
                    {b.label}
                  </option>
                ))}
              </select>
            </label>
          </aside>
        )}

        {/* ---------- Results ---------- */}
        <div className="flex min-w-0 flex-[999_1_640px] flex-col gap-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2.5 text-sm text-slate-600">
            <span>
              <b className="text-navy">{results.length} cars</b> match · Noida &amp; Greater Noida
            </span>
            <span>Sample data · illustrations stand in for manufacturer photos</span>
          </div>

          {chips.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {chips.map((ch) => (
                <button
                  key={ch.label}
                  type="button"
                  onClick={ch.clear}
                  aria-label={`Remove filter ${ch.label}`}
                  className="min-h-8 cursor-pointer rounded-full border-0 bg-blue-100 px-3 text-[13px] font-semibold text-blue-900"
                >
                  {ch.label} ×
                </button>
              ))}
            </div>
          )}

          {results.length === 0 ? (
            <div className="flex flex-col items-center gap-2.5 rounded-2xl border border-slate-200 bg-white p-8 text-center">
              <b className="text-lg">No cars match your search</b>
              <span className="text-sm text-slate-600">Try another brand or remove a feature.</span>
              <button type="button" onClick={clearAll} className="min-h-11 cursor-pointer rounded-[10px] border-0 bg-brand px-[18px] text-sm font-bold text-navy">
                Clear filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid gap-[18px] [grid-template-columns:repeat(auto-fill,minmax(min(280px,100%),1fr))]">
                {results.map((car) => (
                  <CarTile key={car.slug} car={car} />
                ))}
              </div>
              <nav aria-label="Pagination" className="flex items-center justify-between gap-3 border-t border-slate-200 pt-3.5 text-[13px] text-slate-600">
                <span>
                  Showing <b className="text-navy">1–{results.length}</b> of <b className="text-navy">{results.length}</b> cars
                </span>
                <span>Page 1 of 1</span>
              </nav>
            </>
          )}
        </div>
      </div>
    </>
  );
}

/* A fieldset of checkboxes with a count on the right of each one. */
function CheckList({ legend, items, selected, count, onToggle }) {
  return (
    <fieldset className="m-0 border-0 p-0">
      <legend className="mb-2.5 p-0 text-sm font-bold">{legend}</legend>
      {items.map((item) => (
        <label key={item} className="flex min-h-[30px] cursor-pointer items-center justify-between gap-2.5 text-sm">
          <span className="flex items-center gap-2.5">
            <input type="checkbox" checked={selected.includes(item)} onChange={() => onToggle(item)} className="size-[18px] accent-navy" />
            {item}
          </span>
          <span className="text-xs text-slate-600">{count(item)}</span>
        </label>
      ))}
    </fieldset>
  );
}

/* A row of pill buttons where exactly one is selected (Body type, Fuel). */
function PillGroup({ legend, items, value, onPick }) {
  return (
    <fieldset className="m-0 border-0 p-0">
      <legend className="mb-2.5 p-0 text-sm font-bold">{legend}</legend>
      <div className="flex flex-wrap gap-1.5">
        {items.map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => onPick(v)}
            aria-pressed={value === v}
            className={`min-h-9 cursor-pointer rounded-full border border-navy px-3 text-[13px] font-semibold ${value === v ? "bg-navy text-white" : "bg-white text-navy"}`}
          >
            {v}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
