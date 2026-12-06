"use client";

/*
 * WishlistGrid — the saved cars on the Wishlist page.
 *
 * Reads the shared wishlist (WishlistProvider), so a car hearted on Browse
 * cars shows up here, and removing one here updates the header count.
 */

import Link from "next/link";
import { Heart } from "lucide-react";
import { CarArt } from "@/app/components/CarArt";
import { useWishlist } from "../WishlistProvider";
import { AL } from "@/app/data/after-login/routes";
import { CARS } from "@/app/data/after-login/cars";
import { WISHLIST_DETAILS } from "@/app/data/after-login/account";

export function WishlistGrid() {
  const { slugs, remove } = useWishlist();

  // Combine catalogue data with the wishlist-only details (variant, alert…).
  const cars = slugs
    .map((slug) => {
      const car = CARS.find((c) => c.slug === slug);
      if (!car) return null;
      const extra = WISHLIST_DETAILS[slug] || { variant: car.type, saved: "Today", offer: car.offer };
      return { ...car, ...extra };
    })
    .filter(Boolean);

  if (cars.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2.5 rounded-2xl border border-slate-200 bg-white p-10 text-center">
        <b className="text-lg">Your wishlist is empty</b>
        <span className="text-sm text-slate-600">Tap the heart on any car to save it here.</span>
        <Link href={AL.home} className="flex min-h-11 items-center rounded-[10px] bg-brand px-[18px] font-bold text-navy no-underline hover:text-navy">
          Browse cars
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-[18px] [grid-template-columns:repeat(auto-fill,minmax(min(300px,100%),1fr))]">
      {cars.map((car) => (
        <article key={car.slug} className="flex flex-col overflow-hidden rounded-[18px] border border-slate-200 bg-white">
          <div className="relative bg-slate-100 px-2 pt-3">
            <CarArt shape={car.shape} view="front34" color={car.color} bg="#F1F5F9" decorative />
            <button
              type="button"
              onClick={() => remove(car.slug)}
              aria-label={`Remove ${car.name} from wishlist`}
              className="absolute right-3 top-3 flex size-10 cursor-pointer items-center justify-center rounded-full bg-white shadow-[0_2px_8px_rgba(11,25,44,0.15)] transition-transform active:scale-90"
            >
              <Heart className="size-[18px] fill-brand text-brand" strokeWidth={2} aria-hidden="true" />
            </button>
            {car.alert && <span className="absolute left-3 top-3.5 rounded-md bg-navy px-2 py-1 text-[11px] font-bold text-white">{car.alert}</span>}
          </div>
          <div className="flex flex-1 flex-col gap-2 px-[18px] pb-[18px] pt-4">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="m-0 text-[19px] font-bold">{car.name}</h2>
              <span className="text-right text-xs font-semibold text-slate-600">{car.variant}</span>
            </div>
            <span className="text-[13px] text-slate-600">
              Saved {car.saved} · {car.dealers} dealer offers
            </span>
            <b className="font-display text-xl">
              From {car.offer} <span className="font-sans text-xs font-medium text-slate-600">on-road</span>
            </b>
            <div className="mt-auto flex gap-2 pt-2">
              <Link
                href={AL.car(car.slug)}
                className="flex min-h-11 flex-1 items-center justify-center rounded-[10px] border border-slate-300 text-sm font-semibold text-navy no-underline hover:border-navy"
              >
                View car
              </Link>
              <Link
                href={AL.quotes(car.slug)}
                className="flex min-h-11 flex-1 items-center justify-center rounded-[10px] bg-brand text-sm font-bold text-navy no-underline hover:bg-[#ff6a1f] hover:text-navy"
              >
                See offers
              </Link>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
