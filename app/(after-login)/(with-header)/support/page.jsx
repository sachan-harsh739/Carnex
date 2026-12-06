/*
 * Contact support (design screen C8) — the "Help" tab after login.
 * Contact channels, a "Raise a ticket" form, the buyer's tickets and quick
 * links to help articles.
 *
 * Server component; only the form is a client component.
 */

import Link from "next/link";
import { Mail, MessageCircle, Phone, Shield } from "lucide-react";
import { PageShell } from "@/app/components/after-login/ui";
import { RaiseTicketForm } from "@/app/components/after-login/support/RaiseTicketForm";
import { AL } from "@/app/data/after-login/routes";
import { CONTACT_CHANNELS, MY_TICKETS } from "@/app/data/after-login/support";

export const metadata = { title: "Contact support" };

const ICONS = { chat: MessageCircle, phone: Phone, mail: Mail, shield: Shield };

/* Links in "Quick answers" — they open the public Help centre on the right topic. */
const QUICK_ANSWERS = [
  { label: "How refunds work", href: `${AL.helpCentre}?topic=booking#faq` },
  { label: "What to check at delivery", href: `${AL.helpCentre}?topic=delivery#faq` },
  { label: "Withdraw consent or delete data", href: `${AL.account}#consent` },
];

export default function SupportPage() {
  return (
    <PageShell bg="slate" gap={24}>
      <div className="flex flex-col gap-1.5">
        <Link href={AL.helpCentre} className="self-start text-sm text-slate-600 no-underline hover:text-brand-dark">
          ← Help centre
        </Link>
        <h1 className="m-0 font-display text-[28px] font-bold sm:text-[34px]">Contact support</h1>
        <p className="m-0 text-base text-slate-600">We reply on WhatsApp fastest. For anything about a booking, raise a ticket so the dealer is looped in.</p>
      </div>

      {/* Contact cards. Real numbers/emails aren't decided yet, so these aren't links. */}
      <div className="grid gap-3.5 [grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr))]">
        {CONTACT_CHANNELS.map((c) => {
          const Icon = ICONS[c.icon];
          return (
            <div key={c.id} className={`flex flex-col gap-1.5 rounded-2xl p-[22px] ${c.dark ? "bg-navy text-white" : "bg-white"}`}>
              <Icon className={`size-[26px] ${c.dark ? "text-brand" : "text-brand-dark"}`} strokeWidth={2} aria-hidden="true" />
              <b className="text-[17px]">{c.title}</b>
              <span className={`text-sm ${c.dark ? "text-slate-300" : "text-slate-600"}`}>{c.value}</span>
              <span className={`text-[13px] font-semibold ${c.dark ? "text-slate-300" : "text-slate-700"}`}>{c.note}</span>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-start gap-6">
        <RaiseTicketForm />

        <aside className="flex min-w-0 flex-[1_1_340px] flex-col gap-4">
          <section className="flex flex-col gap-3 rounded-2xl bg-white p-[22px]">
            <h2 className="m-0 text-[17px] font-bold">Your tickets</h2>
            {MY_TICKETS.map((t) => {
              const inner = (
                <>
                  <span className="flex justify-between gap-2">
                    <b className="text-sm">
                      {t.id} · {t.title}
                    </b>
                    <span className={`h-fit whitespace-nowrap rounded-md px-2 py-0.5 text-xs font-bold ${t.open ? "bg-peach text-rust" : "bg-slate-200 text-slate-700"}`}>
                      {t.status}
                    </span>
                  </span>
                  <span className="text-[13px] text-slate-600">{t.meta}</span>
                </>
              );
              // Only the open ticket has a page in this preview; the resolved one is plain text.
              return t.open ? (
                <Link key={t.id} href={AL.ticket} className="flex flex-col gap-1 rounded-xl border border-slate-200 p-3.5 text-navy no-underline transition-colors hover:border-navy hover:text-navy">
                  {inner}
                </Link>
              ) : (
                <div key={t.id} className="flex flex-col gap-1 rounded-xl border border-slate-200 p-3.5">
                  {inner}
                </div>
              );
            })}
          </section>

          <section className="flex flex-col gap-2.5 rounded-2xl bg-white p-[22px] text-sm">
            <h2 className="m-0 text-[17px] font-bold">Quick answers</h2>
            {QUICK_ANSWERS.map((q) => (
              <Link key={q.label} href={q.href} className="self-start">
                {q.label}
              </Link>
            ))}
          </section>
        </aside>
      </div>
    </PageShell>
  );
}
