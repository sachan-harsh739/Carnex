"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, Circle } from "lucide-react";
import { ROUTES } from "@/app/data/home";
import { useToast } from "../components/AppProviders";
import { SmartLink } from "../components/SmartLink";
import { Card, Field, SignupSteps, btnPrimary, inputClass } from "../components/ui";

function Rule({ ok, children }) {
  return (
    <li className={`flex items-center gap-1.5 ${ok ? "text-slate-700" : "text-slate-600"}`}>
      {ok ? <Check className="size-3.5" strokeWidth={2.6} aria-hidden="true" /> : <Circle className="size-3.5" strokeWidth={2} aria-hidden="true" />}
      {children}
      <span className="sr-only">{ok ? "(met)" : "(not met)"}</span>
    </li>
  );
}

function Consent({ checked, onChange, children }) {
  return (
    <label className="flex min-h-[60px] cursor-pointer items-center gap-4 rounded-xl border border-slate-200 px-5 py-3 text-[15px] text-navy transition-colors hover:border-slate-300">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="size-5 flex-none cursor-pointer accent-[#0b192c]" />
      <span>{children}</span>
    </label>
  );
}

export function RegisterForm() {
  const router = useRouter();
  const toast = useToast();
  const [form, setForm] = useState({
    name: "Rohit Kumar",
    email: "rohit.kumar@gmail.com",
    password: "Carnex2026",
    confirm: "Carnex2026",
    phone: "98765 43210",
    pin: "201301",
  });
  const [consent, setConsent] = useState({ terms: true, whatsapp: true, offers: false });
  const [error, setError] = useState("");

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  const pw = form.password;
  const rules = {
    length: pw.length >= 8,
    number: /\d/.test(pw),
    cases: /[a-z]/.test(pw) && /[A-Z]/.test(pw),
    symbol: /[^A-Za-z0-9]/.test(pw),
  };
  const strength = Object.values(rules).filter(Boolean).length;
  const match = pw.length > 0 && pw === form.confirm;

  function onSubmit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.includes("@")) return setError("Enter your full name and a valid email address.");
    if (!(rules.length && rules.number && rules.cases)) return setError("Your password needs 8+ characters, a number, and upper and lower case letters.");
    if (!match) return setError("The two passwords don’t match.");
    if (!consent.terms) return setError("Please agree to the Terms and Privacy notice to continue.");
    setError("");
    router.push(`${ROUTES.verifyEmail}?email=${encodeURIComponent(form.email.trim())}`);
  }

  const showTerms = () => toast("Terms and Privacy notice are sample links in this preview. See the Help centre for privacy questions.");

  return (
    <form onSubmit={onSubmit} noValidate className="mx-auto flex w-full max-w-[640px] flex-col gap-5">
      <SignupSteps current={1} />
      <div className="flex flex-col gap-2">
        <h1 className="m-0 font-display text-[32px] font-bold leading-tight sm:text-[40px]">Create your CARNEX account</h1>
        <p className="m-0 text-[17px] leading-snug text-slate-600">
          Free for buyers. Dealers won’t see your name, email or phone until you book with one.
        </p>
      </div>

      <Card title="Login details">
        <Field label="Full name" hint="As on your PAN" htmlFor="reg-name">
          <input id="reg-name" autoComplete="name" value={form.name} onChange={set("name")} className={inputClass} />
        </Field>
        <Field label="Email address" htmlFor="reg-email">
          <input id="reg-email" type="email" autoComplete="email" value={form.email} onChange={set("email")} className={inputClass} />
        </Field>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-4">
          <Field label="Password" htmlFor="reg-pw">
            <input id="reg-pw" type="password" autoComplete="new-password" value={form.password} onChange={set("password")} className={inputClass} />
          </Field>
          <Field label="Confirm password" htmlFor="reg-pw2">
            <input id="reg-pw2" type="password" autoComplete="new-password" value={form.confirm} onChange={set("confirm")} className={inputClass} />
          </Field>
        </div>
        <div className="-mt-1 flex flex-col gap-3">
          <div className="grid grid-cols-4 gap-1.5" aria-hidden="true">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className={`h-1.5 rounded-full transition-colors ${i < strength ? "bg-navy" : "bg-slate-200"}`} />
            ))}
          </div>
          <ul aria-label="Password rules" className="m-0 flex list-none flex-wrap gap-x-4 gap-y-1.5 p-0 text-sm">
            <Rule ok={rules.length}>8+ characters</Rule>
            <Rule ok={rules.number}>A number</Rule>
            <Rule ok={rules.cases}>Upper &amp; lower case</Rule>
            <Rule ok={rules.symbol}>A symbol (recommended)</Rule>
            <Rule ok={match}>Passwords match</Rule>
          </ul>
        </div>
      </Card>

      <Card title="Contact & area">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-4">
          <Field label="Mobile number" hint="For booking alerts · shared only with your dealer" htmlFor="reg-phone">
            <div className="flex h-[52px] overflow-hidden rounded-xl border border-slate-200 bg-slate-100 transition-[border-color,box-shadow] focus-within:border-brand focus-within:bg-white focus-within:shadow-[0_0_0_3px_rgba(255,85,0,0.18)]">
              <span className="flex items-center border-r border-slate-200 px-4 text-base font-medium">+91</span>
              <input
                id="reg-phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                value={form.phone}
                onChange={set("phone")}
                className="min-w-0 flex-1 border-0 bg-transparent px-4 text-base text-navy outline-none"
              />
            </div>
          </Field>
          <Field label="Pincode" hint="To find dealers near you" htmlFor="reg-pin">
            <input id="reg-pin" inputMode="numeric" autoComplete="postal-code" maxLength={6} value={form.pin} onChange={set("pin")} className={inputClass} />
          </Field>
        </div>
      </Card>

      <Card title="Your consent">
        <div className="-mt-1 flex flex-col gap-3">
          <Consent checked={consent.terms} onChange={(v) => setConsent((c) => ({ ...c, terms: v }))}>
            I agree to the{" "}
            <button type="button" onClick={showTerms} className="cursor-pointer font-semibold text-navy underline">
              Terms
            </button>{" "}
            and have read the{" "}
            <SmartLink href={ROUTES.privacy} className="font-semibold text-navy underline">
              Privacy notice
            </SmartLink>{" "}
            <b className="text-brand-dark">(required)</b>
          </Consent>
          <Consent checked={consent.whatsapp} onChange={(v) => setConsent((c) => ({ ...c, whatsapp: v }))}>
            <b>Booking updates on WhatsApp</b> (optional)
          </Consent>
          <Consent checked={consent.offers} onChange={(v) => setConsent((c) => ({ ...c, offers: v }))}>
            <b>Offers and buying tips</b> by email (optional)
          </Consent>
        </div>
        <p className="m-0 text-sm text-slate-600">Before your first booking we check your PAN once, so dealers can’t pose as buyers.</p>
      </Card>

      {error && (
        <p role="alert" className="m-0 rounded-xl border border-orange-200 bg-cream px-4 py-3 text-[15px] font-semibold text-rust">
          {error}
        </p>
      )}

      <div className="flex flex-col-reverse items-stretch justify-between gap-4 sm:flex-row sm:items-center">
        <span className="text-center text-[15px] text-slate-600 sm:text-left">
          Already registered?{" "}
          <SmartLink href={ROUTES.login} className="font-bold text-navy underline">
            Log in
          </SmartLink>
        </span>
        <button type="submit" className={`${btnPrimary} min-h-[52px]`}>
          Create account
          <ArrowRight className="size-[18px]" strokeWidth={2.6} aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
