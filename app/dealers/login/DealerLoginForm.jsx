"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, CircleCheck } from "lucide-react";
import { ROUTES } from "@/app/data/home";
import { useToast } from "../../components/AppProviders";
import { SmartLink } from "../../components/SmartLink";
import { Field, btnPrimary, btnSecondary, inputClass } from "../../components/ui";

export function DealerLoginForm() {
  const toast = useToast();
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <section aria-live="polite" className="flex flex-col items-start gap-5 p-6 sm:p-10">
        <CircleCheck className="size-12 text-brand" aria-hidden="true" />
        <h2 className="m-0 font-display text-[28px] font-bold">Signed in (demo)</h2>
        <p className="m-0 text-[17px] leading-relaxed text-slate-600">
          In the live app this opens your dealer dashboard. Nothing was checked or stored — open the dealer dashboard preview below.
        </p>
        <div className="flex w-full flex-col flex-wrap gap-3 sm:flex-row">
          <SmartLink href={ROUTES.dealerDashboard} className={btnPrimary}>
            Open dealer dashboard
          </SmartLink>
          <SmartLink href={ROUTES.home} className={btnSecondary}>
            Back to home
          </SmartLink>
          <button type="button" onClick={() => setDone(false)} className={btnSecondary}>
            Sign out
          </button>
        </div>
      </section>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
      className="flex flex-col gap-5 p-6 sm:p-10"
    >
      <div className="flex flex-col gap-1.5">
        <h2 className="m-0 font-display text-[28px] font-bold">Dealer log in</h2>
        <p className="m-0 text-[15px] text-slate-600">For approved dealerships and CARNEX staff.</p>
      </div>
      <Field label="Work email or dealer ID" htmlFor="dl-id">
        <input id="dl-id" autoComplete="username" defaultValue="sales@hyundai-noida.example" className={inputClass} />
      </Field>
      <Field label="Password" htmlFor="dl-pw">
        <input id="dl-pw" type="password" autoComplete="current-password" defaultValue="demo-password" className={inputClass} />
      </Field>
      <Field label="Authenticator code" hint="6 digits from your authenticator app" htmlFor="dl-otp">
        <input id="dl-otp" inputMode="numeric" autoComplete="one-time-code" maxLength={6} placeholder="000000" defaultValue="204816" className={`${inputClass} tracking-[6px]`} />
      </Field>
      <div className="-mt-1 flex justify-end">
        <button
          type="button"
          onClick={() => toast("Dealer access resets go through your CARNEX account manager (demo).")}
          className="cursor-pointer text-sm font-semibold text-navy underline hover:text-brand-dark"
        >
          Can’t sign in?
        </button>
      </div>
      <button type="submit" className={btnPrimary}>
        Log in to dashboard
        <ArrowRight className="size-[18px]" strokeWidth={2.6} aria-hidden="true" />
      </button>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 text-sm">
        <SmartLink href={ROUTES.home} className="flex items-center gap-1.5 font-semibold text-slate-700 hover:text-navy">
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to home
        </SmartLink>
        <span className="flex gap-4">
          <SmartLink href={ROUTES.dealerJoin} className="font-semibold text-slate-700 underline hover:text-navy">
            Become a partner
          </SmartLink>
          <SmartLink href={ROUTES.login} className="font-semibold text-slate-700 underline hover:text-navy">
            Buyer log in
          </SmartLink>
        </span>
      </div>
    </form>
  );
}
