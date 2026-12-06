/*
 * /dealer/login — Dealer & staff log in (P10).
 * Full navy page with the CARNEX logo, the white log-in card and links
 * for buyers and new dealers.
 */

import Link from "next/link";
import { Wordmark } from "@/app/components/Logo";
import { StaffLoginForm } from "@/app/components/dealer/onboarding/StaffLoginForm";
import { DEALER } from "@/app/data/dealer/routes";

export const metadata = { title: "Dealer & staff log in" };

export default function DealerLoginPage() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center gap-6 bg-navy px-4 py-12 text-navy sm:px-6">
      <Link href={DEALER.publicHome} aria-label="CARNEX home" className="flex flex-col items-center gap-1.5 no-underline">
        <Wordmark className="text-[32px] tracking-[1px]" />
        <span className="text-xs font-bold tracking-[2px] text-slate-400">DEALER &amp; STAFF PORTAL</span>
      </Link>

      <StaffLoginForm />

      <div className="flex flex-wrap justify-center gap-5 text-sm">
        <Link href={DEALER.buyerLogin} className="text-slate-300 underline hover:text-white">
          Buying a car? Log in with phone
        </Link>
        <Link href={DEALER.join} className="font-semibold text-white underline hover:text-brand-soft">
          Become a dealer partner →
        </Link>
      </div>
      <span className="text-center text-xs text-slate-400">Every login, price change and booking action is logged. Never share your code.</span>
    </div>
  );
}
