/*
 * /dealer/join — Become a dealer partner (P9).
 * Navy header + hero with the four key numbers, then "How it works" next to
 * the application form (JoinForm, a client component).
 */

import Link from "next/link";
import { Wordmark } from "@/app/components/Logo";
import { JoinForm } from "@/app/components/dealer/onboarding/JoinForm";
import { JOIN_STATS, JOIN_STEPS } from "@/app/data/dealer/onboarding";
import { DEALER } from "@/app/data/dealer/routes";

export const metadata = { title: "Become a dealer partner" };

export default function DealerJoinPage() {
  return (
    <div className="min-h-screen w-full bg-white text-navy">
      <header className="bg-navy">
        <nav aria-label="Main" className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-x-6 gap-y-2 px-4 py-4 sm:px-8">
          <Link href={DEALER.publicHome} className="no-underline">
            <Wordmark className="text-[26px] tracking-[1px]" /> <span className="text-[15px] font-medium text-slate-400">for Dealers</span>
          </Link>
          <div className="flex-1" />
          <Link href={DEALER.faq} className="px-1.5 py-2.5 text-[15px] text-white no-underline hover:text-brand-soft">
            Dealer FAQ
          </Link>
          <Link href={DEALER.login} className="px-1.5 py-2.5 text-[15px] font-semibold text-white no-underline hover:text-brand-soft">
            Dealer log in
          </Link>
        </nav>
      </header>

      <section className="bg-navy px-4 pb-16 pt-12 text-white sm:px-8">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-10">
          <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-[18px]">
            <h1 className="m-0 font-display text-[36px] font-bold leading-[1.08] sm:text-[52px]">
              Serious buyers.
              <br />
              <span className="text-brand">Pay only when you deliver.</span>
            </h1>
            <p className="m-0 max-w-[560px] text-lg leading-relaxed text-slate-300">
              Get verified buyers who’ve already picked a model and a timeline. No lead fees, no joining fee in the pilot — just a success fee per delivered, invoiced car.
            </p>
          </div>
          <div className="grid min-w-0 flex-[1_1_380px] grid-cols-2 gap-3">
            {JOIN_STATS.map((s) => (
              <div key={s.label} className="flex flex-col gap-1 rounded-[14px] bg-navy-raised p-[18px]">
                <b className="font-display text-[26px] text-brand">{s.value}</b>
                <span className="text-sm text-slate-300">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-100 px-4 py-14 sm:px-8">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-start gap-8">
          <div className="flex min-w-0 flex-[1_1_340px] flex-col gap-[18px]">
            <h2 className="m-0 font-display text-[30px] font-bold">How it works</h2>
            <ol className="m-0 flex list-none flex-col gap-3.5 p-0">
              {JOIN_STEPS.map((s, i) => (
                <li key={s.title} className="flex gap-3.5">
                  <span className="flex size-8 flex-none items-center justify-center rounded-full bg-navy font-bold text-white">{i + 1}</span>
                  <span className="leading-normal">
                    <b>{s.title}</b>
                    <br />
                    <span className="text-[15px] text-slate-600">{s.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <JoinForm />
        </div>
      </section>
    </div>
  );
}
