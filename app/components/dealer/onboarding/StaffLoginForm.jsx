"use client";

/*
 * StaffLoginForm — the white "Log in" card on the Dealer & staff portal (P10).
 *
 * Frontend only: nothing is checked. "Log in securely" goes straight to the
 * dealer dashboard. (A new, unverified dealer would see /dealer/pending
 * instead — linked from the note at the bottom of the card.)
 *
 * API-ready: `onSubmit` is where POST /api/dealer/login (email, password,
 * authenticator code, trust device) would go before redirecting.
 */

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useToast } from "@/app/components/AppProviders";
import { DEALER } from "@/app/data/dealer/routes";

const input = "h-[50px] rounded-[10px] border border-slate-300 bg-slate-100 px-3.5 text-[15px] font-medium text-navy outline-none focus:border-navy";
const linkBtn = "cursor-pointer border-0 bg-transparent p-0 font-semibold text-navy underline hover:text-brand-dark";

export function StaffLoginForm() {
  const router = useRouter();
  const toast = useToast();

  return (
    <form
      noValidate // demo: the sample email "amit@[dealership].in" isn't a valid address, so skip browser checks
      onSubmit={(e) => {
        e.preventDefault();
        router.push(DEALER.dashboard);
      }}
      className="flex w-full max-w-[460px] flex-col gap-5 rounded-[20px] bg-white p-6 sm:p-9"
    >
      <div className="flex flex-col gap-1.5">
        <h1 className="m-0 font-display text-[28px] font-bold">Log in</h1>
        <p className="m-0 text-[15px] text-slate-600">For dealership staff and CARNEX admins.</p>
      </div>

      <label className="flex flex-col gap-2 text-sm font-semibold">
        Work email
        <input type="email" autoComplete="username" defaultValue="amit@[dealership].in" className={input} />
      </label>

      <label className="flex flex-col gap-2 text-sm font-semibold">
        <span className="flex justify-between">
          Password
          <button type="button" onClick={() => toast("Password resets go through your dealership owner or CARNEX dealer relations (demo).")} className={`${linkBtn} text-[13px]`}>
            Forgot?
          </button>
        </span>
        <input type="password" autoComplete="current-password" defaultValue="••••••••••" className={input} />
      </label>

      <div className="flex flex-col gap-2.5 border-t border-slate-200 pt-[18px]">
        <label htmlFor="totp" className="flex items-center gap-2 text-sm font-semibold">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0B192C" strokeWidth="2" aria-hidden="true">
            <rect x="4" y="10" width="16" height="11" rx="2" />
            <path d="M8 10V7a4 4 0 018 0v3" />
          </svg>
          Authenticator code
        </label>
        <input
          id="totp"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={6}
          placeholder="6-digit code"
          className="h-[50px] min-w-0 rounded-[10px] border-2 border-navy px-3.5 font-display text-xl font-bold tracking-[8px] outline-none placeholder:tracking-normal"
        />
        <span className="text-[13px] text-slate-600">
          From Google Authenticator or similar. Lost your device?{" "}
          <button type="button" onClick={() => toast("Backup codes are on the sheet you saved at setup (demo).")} className={linkBtn}>
            Use a backup code
          </button>
        </span>
      </div>

      <button type="submit" className="flex h-[52px] cursor-pointer items-center justify-center rounded-[10px] border-0 bg-brand text-base font-bold text-navy transition-colors hover:bg-[#ff6a1f]">
        Log in securely
      </button>

      <label className="flex items-center gap-2.5 text-sm">
        <input type="checkbox" className="size-[18px] accent-navy" />
        Trust this device for 30 days
      </label>

      <span className="rounded-[10px] bg-slate-50 px-3 py-2.5 text-[13px] leading-normal text-slate-600">
        New dealer? Until CARNEX verifies your documents (24–48 hours), logging in shows your{" "}
        <Link href={DEALER.pending} className="font-semibold text-navy hover:text-brand-dark">
          verification status
        </Link>{" "}
        instead of the dashboard.
      </span>
    </form>
  );
}
