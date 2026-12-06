import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { ROUTES } from "@/app/data/home";
import { HeaderLink, SimpleHeader } from "../../components/ui";
import { DealerLoginForm } from "./DealerLoginForm";

export const metadata = { title: "Dealer & staff log in · CARNEX" };

const POINTS = [
  "Submit and lower your monthly on-road prices",
  "Confirm stock and reserve cars within 24 hours",
  "Track bookings, payouts and delivery milestones",
];

export default function DealerLoginPage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-100 text-navy">
      <SimpleHeader sub="Dealers">
        <HeaderLink href={ROUTES.help}>Help</HeaderLink>
        <Link href={ROUTES.login} className="hidden font-semibold text-white no-underline hover:text-brand-soft sm:inline">
          Buyer log in
        </Link>
      </SimpleHeader>
      <main className="flex flex-1 items-start justify-center px-4 py-10 sm:py-16">
        <div className="grid w-full max-w-[1040px] grid-cols-1 overflow-hidden rounded-[24px] bg-white shadow-[0_30px_80px_rgba(11,25,44,0.08)] lg:grid-cols-2">
          <section className="flex flex-col gap-6 bg-navy p-6 text-white sm:p-10">
            <span className="self-start rounded-full border border-brand/45 bg-brand/16 px-3.5 py-1.5 text-[13px] font-bold tracking-[0.5px] text-brand-soft">
              DEALER &amp; STAFF PORTAL
            </span>
            <h1 className="m-0 font-display text-[32px] font-bold leading-tight sm:text-[40px]">Welcome back, partner</h1>
            <p className="m-0 text-[17px] leading-relaxed text-slate-300">Your dashboard for the CARNEX monthly price round and every booking that follows.</p>
            <ul className="m-0 flex list-none flex-col gap-3 p-0">
              {POINTS.map((p) => (
                <li key={p} className="flex items-start gap-3 text-[15px] text-slate-200">
                  <ShieldCheck className="mt-0.5 size-5 flex-none text-brand" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-auto rounded-2xl bg-navy-raised p-5">
              <b className="text-[15px]">Not a partner yet?</b>
              <p className="m-0 mt-1 text-sm text-slate-300">Authorised showrooms in Noida and Greater Noida can apply in about 10 minutes.</p>
              <Link href={ROUTES.dealerJoin} className="mt-3 inline-block font-bold text-brand-soft underline hover:text-white">
                Become a dealer partner →
              </Link>
            </div>
          </section>
          <DealerLoginForm />
        </div>
      </main>
    </div>
  );
}
