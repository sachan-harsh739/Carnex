import { DEMO_OFFERS } from "@/app/data/home";
import { CarArt } from "../CarArt";
import { Wordmark } from "../Logo";

/* Mini screens shown inside the phone mock-up, one per "How it works" step. */

function Cta({ children, dark = false }) {
  return (
    <span className={`mt-auto rounded-xl p-3 text-center text-[13px] font-bold ${dark ? "bg-navy text-white" : "bg-brand text-navy"}`}>
      {children}
    </span>
  );
}

function Tick() {
  return (
    <span className="flex size-4 flex-none items-center justify-center rounded-full bg-navy text-[10px] text-white" aria-hidden="true">
      ✓
    </span>
  );
}

function BrowseScreen() {
  return (
    <>
      <div className="flex items-center gap-2 rounded-full border border-slate-300 bg-white px-3 py-[9px] text-slate-600">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#475569" strokeWidth="2.4" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-4-4" />
        </svg>
        Search Creta, SUV, ₹15 lakh…
      </div>
      <div className="overflow-hidden rounded-2xl bg-white">
        <div className="relative bg-white px-1.5 pt-2.5">
          <CarArt shape="suv" view="front34" color="#1E3A8A" bg="#FFFFFF" decorative />
          <span className="absolute left-2 top-2 rounded-[5px] bg-navy px-[7px] py-[3px] text-[10px] font-bold text-white">360° · 8 photos</span>
        </div>
        <div className="flex flex-col gap-1 px-3 pb-3 pt-2.5">
          <b className="text-[15px]">Hyundai Creta</b>
          <span className="text-slate-600">₹11.1 – 20.3 L · 5 dealers</span>
          <div className="mt-1 flex gap-1.5">
            <span className="size-[18px] rounded-full border border-slate-300 bg-slate-50" />
            <span className="size-[18px] rounded-full bg-slate-800" />
            <span className="size-[18px] rounded-full bg-[#1E3A8A] shadow-[0_0_0_2px_#fff,0_0_0_4px_#FF5500]" />
            <span className="size-[18px] rounded-full bg-[#9F1239]" />
          </div>
        </div>
      </div>
      <div className="flex gap-1.5">
        <span className="flex-1 rounded-[10px] bg-white p-2 text-center font-semibold">SX(O) Turbo</span>
        <span className="flex-1 rounded-[10px] bg-white p-2 text-center font-semibold">DCT</span>
      </div>
      <Cta>See best offers →</Cta>
    </>
  );
}

function OffersScreen() {
  return (
    <>
      <div className="flex flex-col gap-0.5">
        <b className="text-[15px]">All offers · 3 recommended</b>
        <span className="text-slate-600">Creta SX(O) Turbo DCT · Noida</span>
      </div>
      {DEMO_OFFERS.map((o) => (
        <div
          key={o.dealer}
          className={`flex items-center justify-between rounded-xl bg-white px-3 py-2.5 ${o.best ? "border-2 border-brand" : ""}`}
        >
          <span className="flex flex-col gap-0.5">
            <b>{o.dealer}</b>
            <span className="text-[11px] text-slate-600">{o.status}</span>
          </span>
          <span className="flex flex-col items-end gap-[3px]">
            {o.best && <span className="rounded bg-brand px-1.5 py-0.5 text-[9px] font-bold text-navy">BEST</span>}
            <b className="font-display text-sm">{o.price}</b>
          </span>
        </div>
      ))}
      <span className="mt-auto text-center text-[11px] text-slate-600">From the December price round · names hidden till 24h after payment</span>
    </>
  );
}

function Stat({ label, value }) {
  return (
    <span>
      <span className="block text-[10px] text-slate-600">{label}</span>
      <b>{value}</b>
    </span>
  );
}

function CompareScreen() {
  const cols = [
    { dealer: "HiXXXXXR", price: "₹22.72 L", delivery: "2 Dec", rel: "96%", best: true },
    { dealer: "GrXXXXXD", price: "₹22.76 L", delivery: "6 Dec", rel: "94%" },
  ];
  return (
    <>
      <b className="text-[15px]">Compare side by side</b>
      <div className="grid grid-cols-2 gap-2">
        {cols.map((c) => (
          <div key={c.dealer} className={`flex flex-col gap-2 rounded-xl bg-white p-2.5 ${c.best ? "border-2 border-brand" : ""}`}>
            <b>{c.dealer}</b>
            <Stat label="ON-ROAD" value={c.price} />
            <Stat label="DELIVERY" value={c.delivery} />
            <Stat label="RELIABILITY" value={c.rel} />
            <Stat label="VALID" value="31 Dec" />
          </div>
        ))}
      </div>
      <div className="flex justify-between rounded-xl bg-white px-3 py-2.5">
        <span className="text-slate-600">You save vs median</span>
        <b className="text-brand-dark">₹10,650</b>
      </div>
      <Cta>Choose HiXXXXXR</Cta>
    </>
  );
}

function BookScreen({ brandName }) {
  return (
    <>
      <b className="text-[15px]">Book with HiXXXXXR</b>
      <div className="flex flex-col gap-1 rounded-[14px] bg-navy p-3.5 text-white">
        <span className="text-[10px] font-bold text-slate-400">BOOKING AMOUNT</span>
        <b className="font-display text-[22px]">₹25,000</b>
        <span className="text-[11px] text-slate-300">Held by {brandName} for 24 hours, then sent to the dealer</span>
      </div>
      <div className="flex flex-col gap-2 rounded-xl bg-white px-3 py-2.5">
        <span className="flex items-center gap-2"><Tick />Dealer confirmed stock</span>
        <span className="flex items-center gap-2"><Tick />Free cancel within 24 hours</span>
        <span className="flex items-center gap-2"><Tick />Full refund within 24 hours · non-refundable after</span>
      </div>
      <div className="rounded-xl border border-orange-200 bg-cream px-3 py-2.5 font-semibold text-rust">Car reserved · now pay to book</div>
      <Cta>Submit payment reference</Cta>
    </>
  );
}

function TrackScreen() {
  const done = ["Dealer confirmed", "Car allocated · VIN 4F21"];
  const todo = ["Registration", "Delivery & invoice check"];
  return (
    <>
      <div className="flex flex-col gap-0.5">
        <b className="text-[15px]">Your Creta is on its way</b>
        <span className="text-slate-600">Delivery 2 Dec · home delivery</span>
      </div>
      <div className="flex flex-col gap-3 rounded-[14px] bg-white p-3.5">
        {done.map((d) => (
          <span key={d} className="flex items-center gap-2.5">
            <span className="flex size-5 items-center justify-center rounded-full bg-navy text-[11px] text-white" aria-hidden="true">✓</span>
            <b>{d}</b>
          </span>
        ))}
        <span className="flex items-center gap-2.5">
          <span className="size-5 rounded-full bg-brand shadow-[0_0_0_4px_#FFE4D5]" aria-hidden="true" />
          <b>Documents &amp; KYC</b>
        </span>
        {todo.map((d) => (
          <span key={d} className="flex items-center gap-2.5 text-slate-600">
            <span className="box-border size-5 rounded-full border-2 border-slate-300" aria-hidden="true" />
            {d}
          </span>
        ))}
      </div>
      <Cta dark>Upload address proof</Cta>
    </>
  );
}

const SCREENS = [BrowseScreen, OffersScreen, CompareScreen, BookScreen, TrackScreen];

export function PhoneDemo({ step, steps, onPick, brandName }) {
  const Screen = SCREENS[step];
  const current = steps[step];

  return (
    <div className="relative box-border h-[610px] w-[300px] max-w-full flex-none rounded-[46px] bg-navy p-3 shadow-[0_30px_60px_rgba(11,25,44,0.25)]">
      <span aria-hidden="true" className="absolute left-1/2 top-[22px] h-[22px] w-[88px] -translate-x-1/2 rounded-full bg-black" />
      <div
        aria-label={`App preview: ${current.title}`}
        className="flex size-full flex-col overflow-hidden rounded-[36px] bg-slate-100 text-xs text-navy"
      >
        <div className="flex items-center justify-between gap-2 border-b border-slate-200 bg-white px-4 pb-2.5 pt-[50px]">
          <Wordmark className="text-[15px]" firstClass="text-navy" />
          <span className="whitespace-nowrap rounded-full bg-peach px-2 py-[3px] text-[11px] font-bold text-rust">
            Step {step + 1} · {current.title}
          </span>
        </div>
        <div key={step} className="animate-fade-up flex flex-1 flex-col gap-2.5 overflow-hidden p-3.5">
          <Screen brandName={brandName} />
        </div>
        <div className="flex justify-center gap-1.5 bg-slate-100 pb-4 pt-2.5">
          {steps.map((s, k) => (
            <button
              key={s.title}
              type="button"
              onClick={() => onPick(k)}
              aria-label={`Show ${s.title}`}
              className={`h-2 cursor-pointer rounded-full border-0 p-0 transition-all duration-300 ${k === step ? "w-[22px] bg-brand" : "w-2 bg-slate-300 hover:bg-slate-400"}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
