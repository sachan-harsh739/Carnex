/*
 * Car detail (logged in) — URL: /home/cars/<slug>, e.g. /home/cars/creta.
 * Opened by "View car" on Browse cars and the Wishlist.
 *
 * Next.js notes for beginners:
 *   • [slug] in the folder name is a dynamic part of the URL.
 *   • `params` is a Promise in this Next.js version, so we `await` it.
 *   • generateStaticParams() lists every car so the pages are built ahead of time.
 *   • notFound() shows the 404 page for an unknown slug.
 *
 * The design shows the Creta in full (variants table, key specs). Other cars
 * reuse the same layout with their catalogue data.
 */

import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, Shield } from "lucide-react";
import { CarGallery } from "@/app/components/after-login/car/CarGallery";
import { AL } from "@/app/data/after-login/routes";
import { CAR_DETAILS, CARS } from "@/app/data/after-login/cars";

export function generateStaticParams() {
  return CARS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const car = CARS.find((c) => c.slug === slug);
  return { title: car ? car.name : "Car not found" };
}

const PROMISES = [
  "Monthly offers — dealers compete on overall value, not just price",
  "Every charge itemised, insurance always optional",
  "Your number stays private until you book",
];

export default async function CarDetailPage({ params }) {
  const { slug } = await params;
  const car = CARS.find((c) => c.slug === slug);
  if (!car) notFound();

  const detail = CAR_DETAILS[slug]; // only some cars have the extra details
  const offersHref = AL.quotes(slug);
  const specs = detail?.specs || [
    ["Fuel", car.fuel.join(" · ")],
    ["Seats", String(car.seats)],
    ["Body type", car.type],
    ["Offers from", car.offer],
  ];

  return (
    <div className="flex-1 bg-white">
      <main className="mx-auto flex w-full max-w-[1280px] flex-col gap-7 px-4 pb-14 pt-6 sm:px-8">
        <nav aria-label="Breadcrumb" className="text-sm text-slate-600">
          <Link href={AL.home} className="text-slate-600">
            Browse cars
          </Link>{" "}
          / <span className="font-semibold text-navy">{car.name}</span>
        </nav>

        <div className="flex flex-wrap items-start gap-7">
          <CarGallery shape={car.shape} />

          {/* ---------- Price + call to action ---------- */}
          <aside className="flex min-w-0 flex-[1_1_340px] flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <span className="self-start rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold">{detail?.tag || `${car.type} · ${car.seats} seats`}</span>
              <h1 className="m-0 font-display text-[32px] font-bold leading-tight sm:text-[40px]">{car.name}</h1>
              <span className="text-[15px] text-slate-600">{detail?.powertrains || car.fuel.join(" · ")}</span>
            </div>
            <div className="flex flex-col gap-3.5 rounded-[18px] bg-navy p-[22px] text-white">
              <span className="text-[13px] font-semibold text-slate-400">REFERENCE EX-SHOWROOM, NOIDA</span>
              <b className="font-display text-[30px]">
                ₹{car.min.toFixed(1)} – {car.max.toFixed(1)} L
              </b>
              <span className="flex items-center gap-2 text-sm text-slate-300">
                <Shield className="size-4 flex-none text-brand" strokeWidth={2.4} aria-hidden="true" />
                {detail ? 5 : car.dealers} verified dealers serve Noida &amp; Greater Noida
              </span>
              <Link href={offersHref} className="flex min-h-[52px] items-center justify-center rounded-[10px] bg-brand text-base font-bold text-navy no-underline hover:bg-[#ff6a1f] hover:text-navy">
                See all dealer offers
              </Link>
              <span className="text-center text-[13px] text-slate-300">November prices are live · offers ready now · no waiting</span>
            </div>
            <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-sm">
              {PROMISES.map((p) => (
                <li key={p} className="flex gap-2.5">
                  <Check className="size-[18px] flex-none" strokeWidth={2.4} aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
          </aside>
        </div>

        {/* ---------- Variants table (scrolls sideways on small screens) ---------- */}
        {detail?.variants && (
          <section className="flex flex-col gap-3.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="m-0 font-display text-[26px] font-bold">Variants &amp; reference prices</h2>
              <span className="text-[13px] text-slate-600">Sample data</span>
            </div>
            <div className="relative overflow-x-auto rounded-[14px] border border-slate-200">
              <table className="w-full min-w-[720px] border-collapse text-sm">
                <thead>
                  <tr className="bg-navy text-left text-white">
                    <th scope="col" className="px-[18px] py-3.5 font-semibold">Variant</th>
                    <th scope="col" className="px-3 py-3.5 font-semibold">Engine</th>
                    <th scope="col" className="px-3 py-3.5 font-semibold">Transmission</th>
                    <th scope="col" className="px-3 py-3.5 text-right font-semibold">Ref. ex-showroom</th>
                    <th scope="col" className="px-[18px] py-3.5 font-semibold">
                      <span className="sr-only">Action</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {detail.variants.map((v, i) => (
                    <tr key={v.name} className={i % 2 ? "bg-slate-100" : ""}>
                      <td className="px-[18px] py-3.5 font-semibold">
                        {v.name}
                        {v.popular && <span className="ml-1.5 rounded bg-peach px-1.5 py-0.5 text-[11px] font-bold text-rust">Most requested</span>}
                      </td>
                      <td className="px-3 py-3.5">{v.engine}</td>
                      <td className="px-3 py-3.5">{v.gearbox}</td>
                      <td className="px-3 py-3.5 text-right">{v.price}</td>
                      <td className="px-[18px] py-3.5">
                        <Link href={offersHref} className="font-semibold">
                          See offers
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* ---------- Info cards ---------- */}
        <section className="grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr))]">
          <div className="flex flex-col gap-2.5 rounded-2xl bg-slate-100 p-[22px]">
            <h2 className="m-0 text-lg font-bold">Key specs</h2>
            <dl className="m-0 grid grid-cols-[1fr_auto] gap-2 text-sm">
              {specs.map(([k, v]) => (
                <div key={k} className="contents">
                  <dt className="text-slate-600">{k}</dt>
                  <dd className="m-0 text-right font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="flex flex-col gap-2.5 rounded-2xl bg-slate-100 p-[22px]">
            <h2 className="m-0 text-lg font-bold">What a CARNEX offer includes</h2>
            <p className="m-0 text-sm leading-relaxed text-slate-600">
              Ex-showroom price, dealer discount, manufacturer benefits, RTO and road tax, insurance (optional), accessories, any other charges, total on-road price, stock
              status, delivery date and validity.
            </p>
          </div>
          <div className="flex flex-col gap-2.5 rounded-2xl bg-slate-100 p-[22px]">
            <h2 className="m-0 text-lg font-bold">Waiting period</h2>
            <p className="m-0 text-sm leading-relaxed text-slate-600">
              Each dealer states stock status and a delivery date in its offer, so you can sort offers by earliest delivery.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
