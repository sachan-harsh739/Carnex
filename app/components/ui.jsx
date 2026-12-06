import Link from "next/link";
import { Check } from "lucide-react";
import { BRAND } from "@/app/data/home";
import { Wordmark } from "./Logo";

/* Shared building blocks for the inner pages (auth, help, dealer, 404). */

export const btnPrimary =
  "inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand px-6 text-[17px] font-bold text-navy no-underline transition-colors hover:bg-[#ff6a1f] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60";
export const btnSecondary =
  "inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 text-[17px] font-semibold text-navy no-underline transition-colors hover:border-navy hover:bg-slate-50";
export const inputClass =
  "box-border h-[52px] w-full rounded-xl border border-slate-200 bg-slate-100 px-4 text-base text-navy outline-none transition-[border-color,box-shadow] placeholder:text-slate-400 focus:border-brand focus:bg-white focus:shadow-[0_0_0_3px_rgba(255,85,0,0.18)]";

/** Navy bar with the wordmark on the left and anything on the right. */
export function SimpleHeader({ children, sub }) {
  return (
    <header className="bg-navy">
      <div className="mx-auto flex min-h-[60px] max-w-[1440px] items-center justify-between gap-4 px-4 py-3 sm:px-8">
        <Link href="/" aria-label={`${BRAND.name} home`} className="flex items-baseline gap-2 no-underline">
          <Wordmark className="text-2xl tracking-[1px]" />
          {sub && <span className="text-[15px] font-medium text-slate-400">{sub}</span>}
        </Link>
        <div className="flex items-center gap-4 text-[15px] text-slate-200 sm:gap-6">{children}</div>
      </div>
    </header>
  );
}

/** Underlined white link used in the simple header ("Help", "Log in"). */
export function HeaderLink({ href, children }) {
  return (
    <Link href={href} className="font-semibold text-white underline underline-offset-2 transition-colors hover:text-brand-soft">
      {children}
    </Link>
  );
}

export function Field({ label, hint, htmlFor, children, className = "" }) {
  return (
    <div className={`flex flex-col ${className}`}>
      <label htmlFor={htmlFor} className="text-[15px] font-semibold text-navy">
        {label}
      </label>
      {hint && <span className="mt-0.5 text-sm text-slate-600">{hint}</span>}
      <div className="mt-2">{children}</div>
    </div>
  );
}

export function Card({ title, children, className = "" }) {
  return (
    <section className={`flex flex-col gap-5 rounded-[20px] bg-white p-5 sm:p-7 ${className}`}>
      {title && <h2 className="m-0 text-xl font-bold">{title}</h2>}
      {children}
    </section>
  );
}

/** "1 Your details · 2 Verify email" pills from the sign-up flow. */
export function SignupSteps({ current }) {
  const steps = [
    { n: 1, label: "Your details", href: "/register" },
    { n: 2, label: "Verify email", href: "/verify-email" },
  ];
  return (
    <ol aria-label="Sign-up steps" className="m-0 flex list-none flex-wrap gap-2 p-0">
      {steps.map((s) => {
        const on = s.n === current;
        const done = s.n < current;
        return (
          <li key={s.n}>
            <Link
              href={s.href}
              aria-current={on ? "step" : undefined}
              className={`flex items-center gap-2.5 rounded-full py-1.5 pl-2 pr-4 text-[15px] font-semibold no-underline transition-colors ${
                on ? "bg-navy text-white" : done ? "bg-slate-100 text-slate-700 hover:bg-slate-200" : "border border-slate-200 bg-white text-slate-700 hover:border-slate-300"
              }`}
            >
              <span
                className={`flex size-6 items-center justify-center rounded-full text-xs font-bold ${
                  on ? "bg-brand text-navy" : done ? "bg-navy text-white" : "bg-slate-100 text-slate-600"
                }`}
              >
                {done ? <Check className="size-3.5" strokeWidth={3} aria-hidden="true" /> : s.n}
              </span>
              {s.label}
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
