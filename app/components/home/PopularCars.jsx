"use client";

import { useState } from "react";
import { CAR_CATEGORIES, CARS, ROUTES } from "@/app/data/home";
import { useLocation } from "../AppProviders";
import { SmartLink } from "../SmartLink";
import { CarCard } from "../CarCard";

export function PopularCars() {
  const [cat, setCat] = useState("popular");
  const { location } = useLocation();
  const cars = CARS.filter((c) => c.tags.includes(cat));

  return (
    <section id="popular" className="px-4 pb-6 pt-12 sm:px-8">
      <div className="mx-auto box-border flex max-w-[1280px] flex-col gap-5 rounded-[20px] bg-white p-5 sm:p-7">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="flex flex-col gap-1">
            <span className="text-[13px] font-bold tracking-[1px] text-brand-dark">BROWSE CARS</span>
            <h2 className="m-0 font-display text-[26px] font-bold sm:text-[32px]">Popular cars in {location.city}</h2>
          </div>
          <SmartLink href={ROUTES.browse} className="text-[15px] font-bold text-navy transition-colors hover:text-brand-dark">
            View all cars →
          </SmartLink>
        </div>

        <div role="tablist" aria-label="Car category" className="flex gap-2 overflow-x-auto border-b border-slate-200 pb-0.5 [scrollbar-width:none]">
          {CAR_CATEGORIES.map((c) => {
            const on = cat === c.id;
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setCat(c.id)}
                className={`min-h-11 flex-none cursor-pointer whitespace-nowrap border-0 border-b-3 bg-transparent px-4 text-[15px] font-semibold transition-colors ${
                  on ? "border-brand text-navy" : "border-transparent text-slate-600 hover:text-navy"
                }`}
              >
                {c.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-4">
          {cars.map((car) => (
            <CarCard key={`${cat}-${car.slug}`} car={car} />
          ))}
        </div>
      </div>
    </section>
  );
}
