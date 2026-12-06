"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Mail } from "lucide-react";
import { ROUTES } from "@/app/data/home";
import { useToast } from "../components/AppProviders";
import { SmartLink } from "../components/SmartLink";
import { SignupSteps, btnPrimary } from "../components/ui";

const LENGTH = 6;
const RESEND_SECONDS = 30;

export function VerifyCard() {
  const router = useRouter();
  const toast = useToast();
  const email = useSearchParams().get("email") || "rohit.kumar@gmail.com";
  const [digits, setDigits] = useState(["4", "8", "1", "", "", ""]);
  const [seconds, setSeconds] = useState(28);
  const [error, setError] = useState("");
  const refs = useRef([]);

  useEffect(() => {
    // Focus the first empty box once, on mount.
    refs.current[3]?.focus();
  }, []);

  useEffect(() => {
    if (seconds <= 0) return;
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [seconds]);

  function fill(start, value) {
    const chars = value.replace(/\D/g, "").slice(0, LENGTH - start).split("");
    if (!chars.length) return;
    setDigits((d) => {
      const next = [...d];
      chars.forEach((c, k) => (next[start + k] = c));
      return next;
    });
    setError("");
    refs.current[Math.min(start + chars.length, LENGTH - 1)]?.focus();
  }

  function onKeyDown(i, e) {
    if (e.key === "Backspace" && !digits[i] && i > 0) {
      e.preventDefault();
      setDigits((d) => d.map((x, k) => (k === i - 1 ? "" : x)));
      refs.current[i - 1]?.focus();
    } else if (e.key === "ArrowLeft" && i > 0) refs.current[i - 1]?.focus();
    else if (e.key === "ArrowRight" && i < LENGTH - 1) refs.current[i + 1]?.focus();
  }

  function onSubmit(e) {
    e.preventDefault();
    if (digits.some((d) => !d)) {
      setError("Enter all 6 digits of the code.");
      refs.current[digits.findIndex((d) => !d)]?.focus();
      return;
    }
    toast("Email verified (demo). Welcome to CARNEX!");
    router.push(ROUTES.afterLogin); // verified → the After Login home (Browse cars)
  }

  const mm = Math.floor(seconds / 60);
  const ss = String(seconds % 60).padStart(2, "0");

  return (
    <form
      onSubmit={onSubmit}
      className="box-border flex w-full max-w-[480px] flex-col gap-6 rounded-[24px] bg-white p-6 shadow-[0_30px_80px_rgba(11,25,44,0.08)] sm:p-10"
    >
      <SignupSteps current={2} />

      <span className="flex size-14 items-center justify-center rounded-2xl bg-peach">
        <Mail className="size-7 text-brand-dark" strokeWidth={2} aria-hidden="true" />
      </span>

      <div className="-mt-2 flex flex-col gap-2.5">
        <h1 className="m-0 font-display text-[32px] font-bold leading-tight">Check your inbox</h1>
        <p className="m-0 text-base leading-relaxed text-slate-600">
          We sent a 6-digit code to <b className="whitespace-nowrap text-navy">{email}</b>. Enter it below to finish creating your account.
        </p>
      </div>

      <fieldset className="m-0 border-0 p-0">
        <legend className="sr-only">6-digit code</legend>
        <div className="grid grid-cols-6 gap-2 sm:gap-3">
          {digits.map((d, i) => (
            <input
              key={i}
              ref={(el) => (refs.current[i] = el)}
              value={d}
              onChange={(e) => (e.target.value ? fill(i, e.target.value.slice(-1)) : setDigits((x) => x.map((v, k) => (k === i ? "" : v))))}
              onKeyDown={(e) => onKeyDown(i, e)}
              onPaste={(e) => {
                e.preventDefault();
                fill(i, e.clipboardData.getData("text"));
              }}
              onFocus={(e) => e.target.select()}
              inputMode="numeric"
              autoComplete={i === 0 ? "one-time-code" : "off"}
              maxLength={1}
              aria-label={`Digit ${i + 1}`}
              className={`box-border aspect-[58/66] w-full min-w-0 rounded-xl text-center font-display text-[28px] font-bold text-navy outline-none transition-[border-color,box-shadow] focus:border-2 focus:border-brand focus:bg-white focus:shadow-[0_0_0_4px_#FFE4D5] ${
                d ? "border-2 border-navy bg-white" : "border border-slate-300 bg-slate-100"
              }`}
            />
          ))}
        </div>
      </fieldset>

      {error && (
        <p role="alert" className="-my-2 m-0 text-sm font-semibold text-rust">
          {error}
        </p>
      )}

      <button type="submit" className={`${btnPrimary} min-h-14 text-lg`}>
        Verify &amp; start browsing
      </button>

      <div className="flex flex-wrap items-center justify-between gap-3 text-[15px] text-slate-600">
        {seconds > 0 ? (
          <span aria-live="polite">
            Didn’t get it? Resend in <b className="text-navy">{mm}:{ss}</b>
          </span>
        ) : (
          <button
            type="button"
            onClick={() => {
              setSeconds(RESEND_SECONDS);
              toast(`A new code was sent to ${email} (demo).`);
            }}
            className="cursor-pointer font-semibold text-navy underline hover:text-brand-dark"
          >
            Resend code
          </button>
        )}
        <SmartLink href={ROUTES.register} className="font-bold text-navy underline hover:text-brand-dark">
          Change email
        </SmartLink>
      </div>

      <p className="m-0 rounded-xl bg-slate-100 px-3.5 py-3 text-[13.5px] leading-relaxed text-slate-600">
        Check your spam folder too. The code expires in 15 minutes. CARNEX staff will never ask for your password or this code.
      </p>
    </form>
  );
}
