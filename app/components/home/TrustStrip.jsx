import { LockKeyhole, Lock, ShieldCheck, TextAlignStart } from "lucide-react";
import { BRAND, TRUST_POINTS } from "@/app/data/home";

const ICONS = { shield: ShieldCheck, lock: Lock, list: TextAlignStart, keyhole: LockKeyhole };

export function TrustStrip() {
  return (
    <section aria-label={`Why ${BRAND.name}`} className="border-b border-slate-200 bg-white px-4 py-[18px] sm:px-8">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {TRUST_POINTS.map(({ icon, title, text }) => {
          const Icon = ICONS[icon];
          return (
            <div key={title} className="flex items-center gap-3">
              <span className="flex size-[42px] flex-none items-center justify-center rounded-xl bg-peach">
                <Icon className="size-[22px] text-brand-dark" strokeWidth={2} aria-hidden="true" />
              </span>
              <span className="text-sm leading-[1.4]">
                <b>{title}</b>
                <br />
                <span className="text-slate-600">{text}</span>
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
