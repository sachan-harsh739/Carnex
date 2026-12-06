import { BRAND, FOOTER_LINKS } from "@/app/data/home";
import { SmartLink } from "../SmartLink";
import { Wordmark } from "../Logo";

export function Footer() {
  return (
    <footer className="bg-navy px-4 py-10 text-slate-400 sm:px-8">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-6 text-sm">
        <span className="text-[22px]">
          <Wordmark />{" "}
          <span className="font-sans text-sm font-medium text-slate-400">· {BRAND.tagline}</span>
        </span>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-3">
          {FOOTER_LINKS.map((l) => (
            <SmartLink key={l.label} href={l.href} label={l.page} className="text-slate-300 underline transition-colors hover:text-brand-soft">
              {l.label}
            </SmartLink>
          ))}
        </nav>
      </div>
    </footer>
  );
}
