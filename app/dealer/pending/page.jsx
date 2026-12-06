/*
 * /dealer/pending — New dealer, waiting for verification (shown instead of
 * the dashboard until CARNEX verifies the documents).
 * Simple navy header with a Log out button; the body is PendingView.
 */

import Link from "next/link";
import { Wordmark } from "@/app/components/Logo";
import { PendingView } from "@/app/components/dealer/onboarding/PendingView";
import { APPLICANT } from "@/app/data/dealer/onboarding";
import { DEALER } from "@/app/data/dealer/routes";

export const metadata = { title: "Verification status" };

export default function DealerPendingPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-slate-100 text-navy">
      <header className="flex flex-wrap items-center justify-between gap-4 bg-navy px-4 py-3.5 text-white sm:px-8">
        <div className="flex flex-col gap-0.5">
          <Wordmark className="text-2xl tracking-[1px]" />
          <span className="text-[11px] font-bold tracking-[2px] text-slate-400">DEALER PORTAL</span>
        </div>
        <div className="flex flex-wrap items-center gap-3.5">
          <span className="text-sm text-slate-300">
            {APPLICANT.name} · {APPLICANT.dealership}
          </span>
          {/* No real session yet — Log out just returns to the dealer log in page. */}
          <Link href={DEALER.login} className="flex min-h-[38px] items-center rounded-[10px] border border-slate-700 px-3.5 text-sm font-semibold text-white no-underline hover:border-slate-500 hover:text-white">
            Log out
          </Link>
        </div>
      </header>
      <PendingView />
    </div>
  );
}
