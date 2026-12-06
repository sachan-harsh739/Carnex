"use client";

/*
 * CarTile — one car card on the After Login "Browse cars" page.
 *
 * Shows the illustration, wishlist heart, badges, specs, price, number of
 * dealers and the special offer (if any), plus two buttons:
 *   "View car"   → the logged-in car detail page
 *   "See offers" → the dealer offers (quotes) page for this car
 *
 * Client component because the heart button changes the shared wishlist.
 */

import Link from "next/link";
import { Gift, Heart, RotateCw, Shield } from "lucide-react";
import { CarArt } from "@/app/components/CarArt";
import { AL } from "@/app/data/after-login/routes";
import { useWishlist } from "../WishlistProvider";

export function CarTile({ car }) {
  const { has, toggle } = useWishlist();
  const saved = has(car.slug);

  return (
    <article className="flex flex-col overflow-hidden rounded-[18px] border border-slate-200 bg-white">
      {/* Picture area with badges on top of it */}
      <div className="relative bg-slate-100 px-2 pt-3">
        <CarArt shape={car.shape} view="front34" color={car.color} bg="#F1F5F9" decorative />

        <button
          type="button"
          onClick={() => toggle(car.slug)}
          aria-pressed={saved}
          aria-label={`${saved ? "Remove" : "Add"} ${car.name} ${saved ? "from" : "to"} wishlist`}
          className="absolute right-3 top-3 flex size-10 cursor-pointer items-center justify-center rounded-full bg-white shadow-[0_2px_8px_rgba(11,25,44,0.15)] transition-transform active:scale-90"
        >
          <Heart className={`size-5 ${saved ? "fill-brand text-brand" : "text-navy"}`} strokeWidth={2} aria-hidden="true" />
        </button>

        <div className="absolute left-3 top-3 flex gap-1.5">
          <span className="flex items-center gap-1 rounded-md bg-navy px-2 py-1 text-[11px] font-bold text-white">
            <RotateCw className="size-3 text-brand" strokeWidth={2.6} aria-hidden="true" />
            360°
          </span>
          <span className="rounded-md bg-white px-2 py-1 text-[11px] font-bold text-navy">8 photos</span>
        </div>

        {car.sp && (
          <span className="absolute bottom-2.5 left-3 flex items-center gap-1.5 rounded-md bg-navy px-2.5 py-1.5 text-[11px] font-bold tracking-[0.5px] text-white">
            <Gift className="size-[13px] text-brand-soft" strokeWidth={2.4} aria-hidden="true" />
            SPECIAL OFFER
          </span>
        )}
      </div>

      {/* Text area */}
      <div className="flex flex-1 flex-col gap-2 px-[18px] pb-[18px] pt-4">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="m-0 text-[19px] font-bold">{car.name}</h2>
          <span className="whitespace-nowrap text-xs font-semibold text-slate-600">{car.type}</span>
        </div>
        <span className="text-[13px] text-slate-600">
          {car.fuel.join(" · ")} · {car.seats} seats
        </span>
        <div className="flex flex-wrap gap-1.5">
          {car.f.slice(0, 4).map((f) => (
            <span key={f} className="rounded-md bg-slate-100 px-2 py-[3px] text-xs font-semibold text-slate-700">
              {f}
            </span>
          ))}
        </div>
        <b className="font-display text-xl">
          ₹{car.min.toFixed(1)} – {car.max.toFixed(1)} L <span className="font-sans text-xs font-medium text-slate-600">ex-showroom</span>
        </b>
        <span className="flex items-center gap-1.5 text-[13px] text-slate-700">
          <Shield className="size-3.5 text-brand-dark" strokeWidth={2.4} aria-hidden="true" />
          {car.dealers} dealers · offers from {car.offer}
        </span>
        {car.sp && (
          <span className="rounded-md border-l-[3px] border-brand bg-cream px-2.5 py-1.5 text-[13px] font-semibold text-navy">Special offer: {car.sp}</span>
        )}
        <div className="mt-auto flex gap-2 pt-2">
          <Link
            href={AL.car(car.slug)}
            className="flex min-h-11 flex-1 items-center justify-center rounded-[10px] border border-slate-300 text-sm font-semibold text-navy no-underline transition-colors hover:border-navy"
          >
            View car
          </Link>
          <Link
            href={AL.quotes(car.slug)}
            className="flex min-h-11 flex-1 items-center justify-center rounded-[10px] bg-brand text-sm font-bold text-navy no-underline transition-colors hover:bg-[#ff6a1f] hover:text-navy"
          >
            See offers
          </Link>
        </div>
      </div>
    </article>
  );
}
