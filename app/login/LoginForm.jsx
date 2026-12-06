"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Eye, EyeOff, LockKeyhole } from "lucide-react";
import { ROUTES } from "@/app/data/home";
import { useToast } from "../components/AppProviders";
import { SmartLink } from "../components/SmartLink";
import { Field, btnPrimary, inputClass } from "../components/ui";

/** Only follow same-site paths from ?next= (never //host or http://…). */
function safeNext(value) {
  return value && value.startsWith("/") && !value.startsWith("//") ? value : ROUTES.afterLogin;
}

export function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const toast = useToast();
  const [show, setShow] = useState(false);
  const next = safeNext(params.get("next"));

  function onSubmit(e) {
    e.preventDefault();
    toast("Logged in (demo). No account data is stored in this preview.");
    router.push(next);
  }

  return (
    <div className="flex w-full max-w-[480px] flex-col gap-5">
      <form
        onSubmit={onSubmit}
        className="flex flex-col gap-6 rounded-[24px] bg-white p-6 shadow-[0_24px_60px_rgba(11,25,44,0.08)] sm:p-10"
      >
        <span className="flex size-12 items-center justify-center rounded-2xl bg-peach">
          <LockKeyhole className="size-6 text-brand-dark" strokeWidth={2} aria-hidden="true" />
        </span>
        <div className="flex flex-col gap-2">
          <h1 className="m-0 font-display text-[32px] font-bold leading-tight sm:text-[38px]">Log in to see offers</h1>
          <p className="m-0 text-[17px] text-slate-600">Every dealer’s on-road price for your car, with every charge itemised.</p>
        </div>

        <Field label="Email address" htmlFor="login-email">
          <input id="login-email" type="email" autoComplete="email" placeholder="you@example.com" defaultValue="rohit.kumar@gmail.com" className={inputClass} />
        </Field>

        <Field label="Password" htmlFor="login-password">
          <div className="relative">
            <input
              id="login-password"
              type={show ? "text" : "password"}
              autoComplete="current-password"
              defaultValue="demo-password"
              className={`${inputClass} pr-14`}
            />
            <button
              type="button"
              onClick={() => setShow((s) => !s)}
              aria-label={show ? "Hide password" : "Show password"}
              className="absolute right-2 top-1/2 flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition-colors hover:text-navy"
            >
              {show ? <EyeOff className="size-5" aria-hidden="true" /> : <Eye className="size-5" aria-hidden="true" />}
            </button>
          </div>
        </Field>

        <div className="-mt-2 flex justify-end">
          <button
            type="button"
            onClick={() => toast("Password reset is a demo here. In the live app we email you a reset link.")}
            className="cursor-pointer text-sm font-semibold text-navy underline hover:text-brand-dark"
          >
            Forgot password?
          </button>
        </div>

        <button type="submit" className={btnPrimary}>
          Log in
          <ArrowRight className="size-[18px]" strokeWidth={2.6} aria-hidden="true" />
        </button>

        <p className="m-0 text-center text-[15px] text-slate-600">
          New to CARNEX?{" "}
          <SmartLink href={ROUTES.register} className="font-bold text-navy underline">
            Create an account
          </SmartLink>
        </p>
      </form>

      <div className="flex flex-wrap items-center justify-between gap-3 px-1 text-sm">
        <SmartLink href={ROUTES.home} className="flex items-center gap-1.5 font-semibold text-slate-700 hover:text-navy">
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to home
        </SmartLink>
        <span className="flex flex-wrap gap-x-4 gap-y-2">
          <SmartLink href={ROUTES.dealerLogin} className="font-semibold text-slate-700 underline hover:text-navy">
            Dealer log in
          </SmartLink>
          <SmartLink href={ROUTES.help} className="font-semibold text-slate-700 underline hover:text-navy">
            Help
          </SmartLink>
        </span>
      </div>
    </div>
  );
}
