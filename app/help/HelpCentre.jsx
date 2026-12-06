"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Clock, Columns2, CreditCard, House, Mail, MessageCircle, Minus, Phone, Plus, Search, Shield, Store, TextAlignStart, Truck } from "lucide-react";
import { ROUTES } from "@/app/data/home";
import { FAQS, HELP_CATEGORIES } from "@/app/data/site";
import { SmartLink } from "../components/SmartLink";
import { btnPrimary, btnSecondary } from "../components/ui";

const ICONS = { clock: Clock, columns: Columns2, lines: TextAlignStart, card: CreditCard, home: House, truck: Truck, shield: Shield, store: Store };

function FaqItem({ item, open, onToggle, id }) {
  return (
    <li className="rounded-2xl border border-slate-200 bg-white transition-colors hover:border-slate-300">
      <h3 className="m-0">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={onToggle}
          className="flex min-h-[64px] w-full cursor-pointer items-center justify-between gap-4 bg-transparent px-5 text-left text-[17px] font-semibold text-navy sm:px-7"
        >
          {item.q}
          {open ? <Minus className="size-5 flex-none text-brand-dark" strokeWidth={2.6} aria-hidden="true" /> : <Plus className="size-5 flex-none text-brand-dark" strokeWidth={2.6} aria-hidden="true" />}
        </button>
      </h3>
      {open && (
        <p id={`${id}-panel`} className="animate-fade-up m-0 px-5 pb-6 text-[17px] leading-relaxed text-slate-600 sm:px-7">
          {item.a}
        </p>
      )}
    </li>
  );
}

export function HelpCentre() {
  const initialTopic = useSearchParams().get("topic");
  const [topic, setTopic] = useState(HELP_CATEGORIES.some((c) => c.id === initialTopic) ? initialTopic : "");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(FAQS[0].q);
  const [contactOpen, setContactOpen] = useState(false);

  const needle = query.trim().toLowerCase();
  const list = needle
    ? FAQS.filter((f) => `${f.q} ${f.a}`.toLowerCase().includes(needle))
    : topic
      ? FAQS.filter((f) => f.topic === topic)
      : FAQS.filter((f) => f.popular);
  const heading = needle ? `Results for “${query.trim()}”` : topic ? HELP_CATEGORIES.find((c) => c.id === topic).title : "Popular questions";

  function pickTopic(id) {
    setQuery("");
    setTopic((t) => (t === id ? "" : id));
    setOpen(null);
    document.getElementById("faq")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <main>
      <section className="bg-navy px-4 pb-[120px] pt-12 text-center text-white sm:px-8 sm:pt-16">
        <h1 className="m-0 font-display text-[36px] font-bold leading-tight sm:text-[56px]">How can we help?</h1>
        <p className="m-0 mt-4 text-[17px] text-slate-200">Answers about dealer offers, bookings, refunds and delivery.</p>
        <form role="search" onSubmit={(e) => e.preventDefault()} className="mx-auto mt-7 flex h-[60px] max-w-[760px] items-center gap-3 rounded-2xl bg-white px-5 text-left transition-shadow focus-within:shadow-[0_0_0_3px_rgba(255,85,0,0.45)]">
          <Search className="size-5 flex-none text-slate-600" aria-hidden="true" />
          <label htmlFor="help-search" className="sr-only">
            Search help
          </label>
          <input
            id="help-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try “refund”, “booking amount”, “hidden charges”"
            className="min-w-0 flex-1 border-0 bg-transparent text-[17px] text-navy outline-none placeholder:text-slate-500"
          />
        </form>
      </section>

      <section aria-label="Help topics" className="-mt-[60px] px-4 sm:px-8">
        <ul className="m-0 mx-auto grid max-w-[1280px] list-none grid-cols-1 gap-3.5 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {HELP_CATEGORIES.map((c) => {
            const Icon = ICONS[c.icon];
            const on = topic === c.id && !needle;
            return (
              <li key={c.id}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => pickTopic(c.id)}
                  className={`flex h-full min-h-[124px] w-full cursor-pointer flex-col items-start gap-1.5 rounded-2xl border bg-white p-5 text-left shadow-[0_10px_30px_rgba(11,25,44,0.06)] transition-colors sm:px-6 ${
                    on ? "border-2 border-brand bg-cream" : "border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <Icon className="mb-1.5 size-6 text-brand-dark" strokeWidth={2} aria-hidden="true" />
                  <b className="text-base text-navy">{c.title}</b>
                  <span className="text-sm leading-snug text-slate-600">{c.text}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-6 px-4 py-14 sm:px-8 sm:py-16">
        <div className="mx-auto flex max-w-[862px] flex-col gap-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 id="faq-heading" className="m-0 font-display text-[28px] font-bold sm:text-[32px]">
              {heading}
            </h2>
            {(topic || needle) && (
              <button
                type="button"
                onClick={() => {
                  setTopic("");
                  setQuery("");
                }}
                className="cursor-pointer text-[15px] font-semibold text-navy underline hover:text-brand-dark"
              >
                Show popular questions
              </button>
            )}
          </div>
          {list.length ? (
            <ul className="m-0 flex list-none flex-col gap-3.5 p-0">
              {list.map((item, k) => (
                <FaqItem key={item.q} id={`faq-${k}`} item={item} open={open === item.q} onToggle={() => setOpen((o) => (o === item.q ? null : item.q))} />
              ))}
            </ul>
          ) : (
            <p className="m-0 rounded-2xl border border-slate-200 px-6 py-8 text-center text-[17px] text-slate-600">
              No answers match “{query.trim()}”. Try another word, or contact support below.
            </p>
          )}
        </div>
      </section>

      <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-6 px-4 pb-16 sm:px-8">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-6 rounded-3xl bg-slate-100 p-6 sm:p-12">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="flex flex-col gap-2">
              <h2 id="contact-heading" className="m-0 font-display text-[28px] font-bold sm:text-[32px]">
                Still need help?
              </h2>
              <p className="m-0 text-[17px] text-slate-600">Chat on WhatsApp, call us, or raise a ticket from your booking.</p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <button type="button" aria-expanded={contactOpen} onClick={() => setContactOpen((o) => !o)} className={btnPrimary}>
                Contact support
              </button>
              <SmartLink href={`${ROUTES.login}?next=${encodeURIComponent(ROUTES.help)}`} className={btnSecondary}>
                Report a problem
              </SmartLink>
            </div>
          </div>
          {contactOpen && (
            <ul className="animate-fade-up m-0 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-3">
              {[
                { icon: MessageCircle, label: "WhatsApp", value: "+91 90000 00000" },
                { icon: Phone, label: "Call us · 9am – 7pm", value: "1800 000 0000" },
                { icon: Mail, label: "Email", value: "support@carnex.example" },
              ].map(({ icon: Icon, label, value }) => (
                <li key={label} className="flex items-center gap-3 rounded-2xl bg-white px-5 py-4">
                  <span className="flex size-10 flex-none items-center justify-center rounded-xl bg-peach">
                    <Icon className="size-5 text-brand-dark" aria-hidden="true" />
                  </span>
                  <span className="flex flex-col text-sm">
                    <span className="text-slate-600">{label}</span>
                    <b className="text-[15px]">{value}</b>
                  </span>
                </li>
              ))}
              <li className="text-xs text-slate-500 sm:col-span-3">Sample contact details for this preview.</li>
            </ul>
          )}
        </div>
        <p className="mx-auto mt-6 max-w-[1360px] text-center text-sm text-slate-600">
          <SmartLink href={ROUTES.home} className="font-semibold text-navy underline">
            Back to home
          </SmartLink>{" "}
          ·{" "}
          <SmartLink href={ROUTES.browse} className="font-semibold text-navy underline">
            Browse cars
          </SmartLink>{" "}
          ·{" "}
          <SmartLink href={ROUTES.howItWorks} className="font-semibold text-navy underline">
            How it works
          </SmartLink>{" "}
          ·{" "}
          <SmartLink href={ROUTES.dealerLogin} className="font-semibold text-navy underline">
            Dealer log in
          </SmartLink>
        </p>
      </section>
    </main>
  );
}
