import { ROUTES } from "@/app/data/home";
import { SmartLink } from "./SmartLink";
import { CarArt } from "./CarArt";

export function CarCard({ car }) {
  return (
    <article className="animate-fade-up group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-[box-shadow,border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-[0_14px_32px_rgba(11,25,44,0.10)]">
      <div className="relative bg-slate-100 px-2 pt-3.5">
        <div className="transition-transform duration-300 group-hover:scale-[1.03]">
          <CarArt shape={car.shape} view="front34" color={car.color} bg="#F1F5F9" />
        </div>
        <span className="absolute left-2.5 top-2.5 rounded-md bg-navy px-2 py-1 text-[11px] font-bold text-white">360° · 8 photos</span>
      </div>
      <div className="flex flex-1 flex-col gap-1.5 px-4 pb-4 pt-3.5">
        <h3 className="m-0 text-lg font-bold">{car.name}</h3>
        <b className="font-display text-lg">{car.price}</b>
        <span className="text-xs text-slate-600">Ref. ex-showroom · {car.type}</span>
        <span className="text-[13px] font-semibold text-slate-700">{car.dealers} verified dealers with live offers</span>
        <div className="mt-auto flex gap-2 pt-2">
          <SmartLink
            href={ROUTES.car(car.slug)}
            className="flex min-h-[42px] flex-1 items-center justify-center rounded-[10px] border border-slate-300 text-sm font-semibold text-navy no-underline transition-colors hover:border-navy hover:bg-slate-50"
          >
            View car
          </SmartLink>
          <SmartLink
            href={`${ROUTES.login}?next=${encodeURIComponent(ROUTES.offers(car.slug))}`}
            className="flex min-h-[42px] flex-1 items-center justify-center rounded-[10px] bg-brand text-sm font-bold text-navy no-underline transition-colors hover:bg-[#ff6a1f]"
          >
            See offers
          </SmartLink>
        </div>
      </div>
    </article>
  );
}
