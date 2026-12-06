"use client";

/*
 * PendingView — "New dealer · waiting for verification" (shown before the dashboard).
 *
 * State:
 *   verified – the "Prototype preview" switch (waiting ⇄ verified)
 *   docs     – each document's status; "Re-upload" moves a rejected one back to "In review"
 *
 * API-ready: the real page would load VERIFICATION + APPLICATION_DOCS from
 * GET /api/dealer/applications/me, and "Re-upload" would POST the new file.
 */

import Link from "next/link";
import { useState } from "react";
import { APPLICATION_DOCS, LOCKED_AREAS, ONBOARDING_HELP, REJECT_REASON, VERIFICATION } from "@/app/data/dealer/onboarding";
import { DEALER } from "@/app/data/dealer/routes";
import { dbtn } from "../ui";

/* Status → [label, pill background, pill text colour]. */
const STATUS = {
  ok: ["Verified", "#DBEAFE", "#1E3A8A"],
  review: ["In review", "#FFF7ED", "#9A3412"],
  rejected: ["Re-upload needed", "#FEF2F2", "#991B1B"],
};

export function PendingView() {
  const [verified, setVerified] = useState(false);
  const [docs, setDocs] = useState(() => Object.fromEntries(APPLICATION_DOCS.map((d) => [d.key, d.status])));

  const statusOf = (key) => (verified ? "ok" : docs[key]);
  const doneCount = APPLICATION_DOCS.filter((d) => statusOf(d.key) === "ok").length;
  const hasRejected = APPLICATION_DOCS.some((d) => statusOf(d.key) === "rejected");

  // The 4-step progress strip.
  const stepDefs = [
    ["Application submitted", VERIFICATION.submitted],
    ["Documents under review", verified ? "All 5 verified" : `${doneCount} of 5 verified`],
    ["Verified by CARNEX", verified ? VERIFICATION.verifiedOn : "Usually within 24–48h"],
    ["Dashboard unlocked", verified ? "Ready now" : "After verification"],
  ];
  const current = verified ? 4 : 1;

  return (
    <main className="mx-auto flex w-full max-w-[1040px] flex-col gap-5 px-4 py-8 sm:px-8">
      {verified ? (
        <section aria-label="Verified" className="flex flex-wrap items-center gap-6 rounded-[18px] border-t-[5px] border-blue-900 bg-white px-5 py-7 sm:px-[30px]">
          <span aria-hidden="true" className="flex size-[72px] flex-none items-center justify-center rounded-full bg-blue-100 text-[34px] font-bold text-blue-900">
            ✓
          </span>
          <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-2">
            <span className="text-xs font-bold tracking-[1px] text-blue-900">VERIFIED BY CARNEX · {VERIFICATION.verifiedOn.toUpperCase()}</span>
            <h1 className="m-0 font-display text-[26px] font-bold sm:text-[30px]">You’re verified — welcome to CARNEX</h1>
            <p className="m-0 text-[15px] leading-relaxed text-slate-600">Your dealer dashboard is unlocked. List your cars in the December price round (24–30 Nov) to start getting buyers.</p>
          </div>
          <Link href={DEALER.dashboard} className={`${dbtn.primary} min-h-[52px] !rounded-xl px-6 text-base`}>
            Go to dashboard →
          </Link>
        </section>
      ) : (
        <section aria-label="Verification status" className="flex flex-wrap items-center gap-6 rounded-[18px] border-t-[5px] border-brand bg-white px-5 py-7 sm:px-[30px]">
          <span aria-hidden="true" className="flex size-[72px] flex-none items-center justify-center rounded-full bg-orange-50">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#C24100" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2h12M6 22h12M7 2v4a5 5 0 0 0 10 0V2M7 22v-4a5 5 0 0 1 10 0v4" />
            </svg>
          </span>
          <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-2">
            <span className="text-xs font-bold tracking-[1px] text-brand-dark">VERIFICATION IN PROGRESS</span>
            <h1 className="m-0 font-display text-[26px] font-bold sm:text-[30px]">CARNEX is verifying your documents</h1>
            <p className="m-0 text-[15px] leading-relaxed text-slate-600">
              This usually takes <b className="text-navy">24–48 hours</b>. Your dealer dashboard, price round, inventory and bookings unlock as soon as you’re verified. We’ll SMS and email you.
            </p>
          </div>
          <div className="flex min-w-0 flex-[1_1_260px] flex-col gap-2 rounded-[14px] bg-slate-50 px-[18px] py-4">
            <div className="flex justify-between gap-3 text-[13px]">
              <span className="text-slate-600">Submitted</span>
              <b>{VERIFICATION.submitted}</b>
            </div>
            <div className="flex justify-between gap-3 text-[13px]">
              <span className="text-slate-600">Expected by</span>
              <b>{VERIFICATION.expected}</b>
            </div>
            <div role="progressbar" aria-label="Verification time used" aria-valuenow={VERIFICATION.timeUsedPct} aria-valuemin={0} aria-valuemax={100} className="h-2 overflow-hidden rounded-full bg-slate-200">
              <div className="h-full bg-brand" style={{ width: `${VERIFICATION.timeUsedPct}%` }} />
            </div>
            <span className="text-xs text-slate-600">
              {hasRejected ? "1 document needs re-upload — the 24–48h clock restarts for that document." : "About 23 hours left · we’ll notify you by SMS and email"}
            </span>
          </div>
        </section>
      )}

      <section aria-label="Progress" className="rounded-[14px] bg-white px-4 py-5 sm:px-6">
        <ol className="m-0 grid list-none grid-cols-2 gap-2.5 p-0 md:grid-cols-4">
          {stepDefs.map(([t, note], i) => {
            const isDone = i < current || (verified && i === 3);
            const isCur = i === current && !verified;
            const tone = isDone ? ["#DBEAFE", "#BFDBFE", "#1E3A8A"] : isCur ? ["#FFF7ED", "#FED7AA", "#FF5500"] : ["#F8FAFC", "#E2E8F0", "#CBD5E1"];
            return (
              <li key={t} className="flex flex-col gap-1.5 rounded-xl border px-3.5 py-3" style={{ background: tone[0], borderColor: tone[1] }}>
                <span
                  className="flex size-7 items-center justify-center rounded-full text-[13px] font-bold"
                  style={{ background: tone[2], color: isCur ? "#0B192C" : "#FFFFFF" }}
                >
                  {isDone ? "✓" : i + 1}
                </span>
                <b className="text-sm">{t}</b>
                <span className="text-xs text-slate-600">{note}</span>
              </li>
            );
          })}
        </ol>
      </section>

      <div className="flex flex-wrap items-start gap-5">
        <section aria-label="Your documents" className="flex min-w-0 flex-[999_1_520px] flex-col gap-2.5 rounded-[14px] bg-white px-4 py-5 sm:px-6">
          <div className="flex items-baseline justify-between gap-2.5">
            <h2 className="m-0 text-lg font-bold">Your documents</h2>
            <span className="text-[13px] text-slate-600">{doneCount} of 5 verified</span>
          </div>
          {APPLICATION_DOCS.map((d) => {
            const s = statusOf(d.key);
            const rejected = s === "rejected";
            const [label, bg, fg] = STATUS[s];
            return (
              <div
                key={d.key}
                className="flex flex-wrap items-center gap-2.5 rounded-xl border px-3.5 py-3"
                style={{ borderColor: rejected ? "#FECACA" : "#E2E8F0", background: rejected ? "#FFFBFB" : "#FFFFFF" }}
              >
                <span aria-hidden="true" className="flex h-11 w-9 flex-none items-center justify-center rounded-md border border-slate-300 bg-white text-[9px] font-bold text-red-700">
                  {d.ext}
                </span>
                <div className="flex min-w-0 flex-[1_1_220px] flex-col gap-0.5">
                  <b className="text-sm">{d.label}</b>
                  <span className="text-xs text-slate-600">{d.file}</span>
                  {rejected && <span className="text-xs font-semibold text-red-800">Reason: {REJECT_REASON}</span>}
                </div>
                <span className="rounded-full px-2.5 py-1 text-xs font-bold" style={{ background: bg, color: fg }}>
                  {label}
                </span>
                {rejected && (
                  <button type="button" onClick={() => setDocs({ ...docs, [d.key]: "review" })} className={`${dbtn.primary} min-h-[38px] !rounded-lg px-3.5 text-[13px]`}>
                    Re-upload
                  </button>
                )}
              </div>
            );
          })}
        </section>

        <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-4">
          <section aria-label="Unlocks after verification" className="flex flex-col gap-2.5 rounded-[14px] bg-white px-[22px] py-5">
            <h2 className="m-0 text-[17px] font-bold">{verified ? "Now unlocked" : "Unlocks after verification"}</h2>
            {LOCKED_AREAS.map((t) => (
              <div key={t} className={`flex items-center gap-2.5 rounded-[10px] bg-slate-50 px-3 py-2.5 text-sm font-semibold ${verified ? "text-blue-900" : "text-slate-500"}`}>
                <span aria-hidden="true" className="w-5 text-center">
                  {verified ? "✓" : "🔒"}
                </span>
                {t}
              </div>
            ))}
          </section>
          <section aria-label="Need help" className="flex flex-col gap-2 rounded-[14px] bg-white px-[22px] py-5 text-sm">
            <h2 className="m-0 text-[17px] font-bold">Need help?</h2>
            <span className="leading-normal text-slate-600">{ONBOARDING_HELP.hours}</span>
            <a href={ONBOARDING_HELP.phoneHref} className="font-semibold text-navy hover:text-brand-dark">
              {ONBOARDING_HELP.phone}
            </a>
            <a href={`mailto:${ONBOARDING_HELP.email}`} className="font-semibold text-navy hover:text-brand-dark">
              {ONBOARDING_HELP.email}
            </a>
            <Link href={DEALER.faq} className="font-semibold text-navy hover:text-brand-dark">
              Dealer FAQ
            </Link>
          </section>
        </div>
      </div>

      <div className="flex items-center justify-end gap-2 text-xs text-slate-500">
        Prototype preview:
        <button type="button" onClick={() => setVerified(!verified)} className={`${dbtn.preview} min-h-8 !rounded-lg px-3`}>
          {verified ? "Show waiting state" : "Show verified state"}
        </button>
      </div>
    </main>
  );
}
