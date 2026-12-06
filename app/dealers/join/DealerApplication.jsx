"use client";

import { useState } from "react";
import { ArrowRight, CircleCheck } from "lucide-react";
import { LOCATIONS, ROUTES } from "@/app/data/home";
import { SmartLink } from "../../components/SmartLink";
import { Field, btnPrimary, btnSecondary, inputClass } from "../../components/ui";

export function DealerApplication() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <section aria-live="polite" className="flex flex-col items-start gap-5 rounded-[20px] bg-white p-6 sm:p-8">
        <CircleCheck className="size-12 text-brand" aria-hidden="true" />
        <h2 className="m-0 font-display text-[28px] font-bold">Application received (demo)</h2>
        <p className="m-0 text-[17px] leading-relaxed text-slate-600">
          In the live app our partner team would call you within 2 working days. This preview doesn’t send or store anything.
        </p>
        <div className="flex w-full flex-col flex-wrap gap-3 sm:flex-row">
          <SmartLink href={ROUTES.dealerPending} className={btnPrimary}>
            See verification status
          </SmartLink>
          <SmartLink href={ROUTES.dealerLogin} className={btnSecondary}>
            Go to dealer log in
          </SmartLink>
          <SmartLink href={ROUTES.home} className={btnSecondary}>
            Back to home
          </SmartLink>
        </div>
      </section>
    );
  }

  return (
    <form
      id="apply"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="flex flex-col gap-5 rounded-[20px] bg-white p-5 sm:p-8"
    >
      <div className="flex flex-col gap-1">
        <h2 className="m-0 font-display text-[28px] font-bold">Apply to become a partner</h2>
        <p className="m-0 text-[15px] text-slate-600">
          Already a partner?{" "}
          <SmartLink href={ROUTES.dealerLogin} className="font-bold text-navy underline">
            Dealer log in
          </SmartLink>
        </p>
      </div>
      <Field label="Dealership name" htmlFor="dj-name">
        <input id="dj-name" required placeholder="e.g. Sector 18 Hyundai" className={inputClass} />
      </Field>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-4">
        <Field label="Brand" htmlFor="dj-brand">
          <select id="dj-brand" className={`${inputClass} cursor-pointer`}>
            <option>Hyundai</option>
          </select>
        </Field>
        <Field label="City" htmlFor="dj-city">
          <select id="dj-city" className={`${inputClass} cursor-pointer`}>
            {LOCATIONS.map((l) => (
              <option key={l.city}>{l.city}</option>
            ))}
          </select>
        </Field>
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-4">
        <Field label="Contact person" htmlFor="dj-person">
          <input id="dj-person" required autoComplete="name" className={inputClass} />
        </Field>
        <Field label="Mobile number" htmlFor="dj-phone">
          <input id="dj-phone" required type="tel" inputMode="numeric" autoComplete="tel" placeholder="+91" className={inputClass} />
        </Field>
      </div>
      <Field label="Work email" htmlFor="dj-email">
        <input id="dj-email" required type="email" autoComplete="email" className={inputClass} />
      </Field>
      <Field label="GSTIN" hint="We verify this before you can join a price round" htmlFor="dj-gst">
        <input id="dj-gst" placeholder="09ABCDE1234F1Z5" className={`${inputClass} uppercase`} />
      </Field>
      <button type="submit" className={btnPrimary}>
        Submit application
        <ArrowRight className="size-[18px]" strokeWidth={2.6} aria-hidden="true" />
      </button>
      <p className="m-0 text-center text-sm text-slate-600">
        Questions first?{" "}
        <SmartLink href={`${ROUTES.help}?topic=dealers#faq`} className="font-semibold text-navy underline">
          Read the dealer FAQ
        </SmartLink>
      </p>
    </form>
  );
}
