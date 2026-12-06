"use client";

/*
 * JoinForm — "Apply to join the Noida pilot" (P9, Become a dealer partner).
 *
 * State: which car companies are selected (Hyundai is pre-selected).
 * Frontend only: "Submit application" saves nothing and simply opens the
 * verification status page (/dealer/pending), like the design.
 *
 * API-ready: `onSubmit` is where POST /api/dealer/applications (the form
 * fields, brands and the three files) would go.
 */

import { useRouter } from "next/navigation";
import { useState } from "react";
import { JOIN_BRANDS, JOIN_DEFAULT_BRANDS, JOIN_DOCUMENTS, JOIN_FIELDS } from "@/app/data/dealer/onboarding";
import { DEALER } from "@/app/data/dealer/routes";

export function JoinForm() {
  const router = useRouter();
  const [brands, setBrands] = useState(JOIN_DEFAULT_BRANDS);

  const toggle = (b) => setBrands((cur) => (cur.includes(b) ? cur.filter((x) => x !== b) : [...cur, b]));

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        router.push(DEALER.pending);
      }}
      className="flex min-w-0 flex-[2_1_560px] flex-col gap-[18px] rounded-[20px] bg-white p-5 sm:p-8"
    >
      <h2 className="m-0 text-[22px] font-bold">Apply to join the Noida pilot</h2>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-3.5">
        {JOIN_FIELDS.map((f) => (
          <label key={f.name} className="flex flex-col gap-2 text-sm font-semibold">
            {f.label}
            <input
              type={f.type}
              name={f.name}
              inputMode={f.inputMode}
              className="h-12 rounded-[10px] border border-slate-200 bg-slate-100 px-3 text-[15px] font-medium outline-none focus:border-navy"
            />
          </label>
        ))}
      </div>

      <fieldset className="m-0 flex flex-col gap-2.5 border-0 p-0">
        <legend className="mb-2.5 text-sm font-semibold">
          Car companies you’re authorised for <span className="font-medium text-slate-600">· pick all that apply</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {JOIN_BRANDS.map((b) => {
            const on = brands.includes(b);
            return (
              <button
                key={b}
                type="button"
                onClick={() => toggle(b)}
                aria-pressed={on}
                className={`min-h-10 cursor-pointer rounded-full border-2 px-3.5 text-sm font-semibold transition-colors ${on ? "border-navy bg-navy text-white" : "border-slate-300 bg-white text-navy hover:border-navy"}`}
              >
                {b}
              </button>
            );
          })}
        </div>
      </fieldset>

      <span className="text-[13px] leading-normal text-slate-600">
        That’s all we need for now. When the monthly price round opens, your manufacturer’s full car list is ready in your dashboard — just pick the variants you sell and set prices and offers.
      </span>

      <fieldset className="m-0 flex flex-col gap-2.5 border-0 p-0">
        <legend className="mb-2.5 text-sm font-semibold">Documents</legend>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] gap-2.5">
          {JOIN_DOCUMENTS.map((d) => (
            <label key={d} className="flex cursor-pointer flex-col gap-1.5 rounded-xl border-2 border-dashed border-slate-300 p-3.5 text-sm font-semibold hover:border-navy">
              {d}
              <input type="file" className="max-w-full text-xs" />
            </label>
          ))}
        </div>
      </fieldset>

      <label className="flex items-start gap-3 text-sm leading-normal">
        <input type="checkbox" className="mt-px size-5 flex-none accent-navy" />
        I confirm our manufacturer dealer agreement permits listing offers on third-party platforms.
      </label>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-[13px] text-slate-600">We review applications within [N] working days. The CARNEX agreement is signed after verification.</span>
        <button type="submit" className="flex min-h-[52px] cursor-pointer items-center rounded-[10px] border-0 bg-brand px-[26px] text-base font-bold text-navy transition-colors hover:bg-[#ff6a1f]">
          Submit application
        </button>
      </div>
    </form>
  );
}
