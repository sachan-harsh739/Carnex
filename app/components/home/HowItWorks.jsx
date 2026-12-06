"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Building2, ShieldCheck, UserRound } from "lucide-react";
import { BRAND, HOW_STEPS } from "@/app/data/home";
import { PhoneDemo } from "./PhoneDemo";

const AUTO_ADVANCE_MS = 3500;

function RoleRow({ icon: Icon, iconWrap, iconClass, label, text }) {
  return (
    <div className="flex items-start gap-3.5 rounded-[14px] bg-slate-100 px-4 py-3.5">
      <span className={`box-border flex size-9 flex-none items-center justify-center rounded-[10px] ${iconWrap}`}>
        <Icon className={`size-[18px] ${iconClass}`} strokeWidth={2.2} aria-hidden="true" />
      </span>
      <span className="flex flex-col gap-0.5 text-[15px] leading-normal">
        <b className="text-xs tracking-[0.5px] text-slate-600">{label}</b>
        <span key={text} className="animate-fade-up">{text}</span>
      </span>
    </div>
  );
}

export function HowItWorks() {
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef(null);

  const restart = useCallback(() => {
    clearInterval(timer.current);
    if (paused) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timer.current = setInterval(() => setStep((s) => (s + 1) % HOW_STEPS.length), AUTO_ADVANCE_MS);
  }, [paused]);

  useEffect(() => {
    restart();
    return () => clearInterval(timer.current);
  }, [restart]);

  const go = (n) => {
    setStep((n + HOW_STEPS.length) % HOW_STEPS.length);
    restart();
  };

  const s = HOW_STEPS[step];

  return (
    <section id="how" className="scroll-mt-4 px-4 py-14 sm:px-8">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-6">
        <div
          className="box-border flex flex-col gap-7 rounded-3xl bg-white p-5 sm:p-8"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setPaused(false)}
        >
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-slate-200 pb-5">
            <div className="flex flex-col gap-1.5">
              <span className="text-[13px] font-bold tracking-[1px] text-brand-dark">HOW IT WORKS</span>
              <h2 className="m-0 font-display text-[28px] font-bold sm:text-4xl">From browsing to car keys</h2>
            </div>
            <span className="text-[15px] text-slate-600">5 steps · free for buyers · tap a step to see who does what</span>
          </div>

          <div className="flex flex-col items-center gap-12 lg:flex-row">
            <div className="flex w-full flex-col items-center gap-[18px] lg:w-[340px] lg:flex-none">
              <PhoneDemo step={step} steps={HOW_STEPS} onPick={go} brandName={BRAND.name} />
            </div>

            <div className="flex w-full min-w-0 flex-1 flex-col gap-[22px]">
              <div className="flex flex-col gap-2" aria-live="polite">
                <span className="flex items-center gap-2.5">
                  <span className="text-[13px] font-bold tracking-[1px] text-brand-dark">STEP {step + 1} OF 5</span>
                  <span className="rounded-full bg-peach px-2.5 py-[3px] text-xs font-bold text-rust">{s.tag}</span>
                </span>
                <h3 key={s.title} className="animate-fade-up m-0 font-display text-[28px] font-bold sm:text-[34px]">{s.title}</h3>
                <p className="m-0 text-[17px] leading-[1.55] text-slate-600">{s.desc}</p>
              </div>

              <div className="flex flex-col gap-2.5">
                <RoleRow icon={UserRound} iconWrap="bg-navy" iconClass="text-white" label="YOU" text={s.you} />
                <RoleRow icon={ShieldCheck} iconWrap="bg-brand" iconClass="text-navy" label={BRAND.name.toUpperCase()} text={s.us} />
                <RoleRow icon={Building2} iconWrap="border border-slate-300 bg-white" iconClass="text-navy" label="DEALER" text={s.dealer} />
              </div>

              <ol aria-label="All steps" className="m-0 grid list-none grid-cols-2 gap-2 p-0 sm:grid-cols-3 xl:grid-cols-5">
                {HOW_STEPS.map((item, k) => {
                  const on = k === step;
                  const done = k < step;
                  return (
                    <li key={item.title}>
                      <button
                        type="button"
                        onClick={() => go(k)}
                        aria-pressed={on}
                        className={`flex min-h-12 w-full cursor-pointer items-center gap-2.5 rounded-xl border-2 bg-white px-3 py-2 text-left text-sm font-semibold transition-colors ${
                          k <= step ? "border-brand" : "border-slate-300 hover:border-slate-400"
                        } ${on ? "text-navy" : "text-slate-600"}`}
                      >
                        <span
                          className={`flex size-[26px] flex-none items-center justify-center rounded-full text-[13px] font-bold transition-colors ${
                            on ? "bg-brand text-navy" : done ? "bg-navy text-white" : "bg-white text-slate-600"
                          }`}
                        >
                          {k + 1}
                        </span>
                        {item.title}
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
