"use client";

/*
 * Super Admin Dashboard — "Platform overview".
 *
 *   - "This month" / "Last month" toggle → KPIs, fee chart highlight and
 *     "Fees by segment" all switch period.
 *   - Navy "NEEDS YOUR SIGN-OFF" box: Approve / Reject each change. The
 *     decision is shared with the Audit page and the sidebar count.
 *   - Fee revenue bars, segment bars, Cities, Trust & policy, Team, and the
 *     latest audit lines — each box links to the page that manages it.
 *
 * Nothing is saved yet: decisions live in SuperAdminContext.
 */

import Link from "next/link";
import { useState } from "react";
import {
  APPROVAL_DONE,
  DASH_ACTIVITY,
  DASH_CITIES,
  DASH_KPIS,
  DASH_PERIODS,
  DASH_SUB,
  DASH_TEAM,
  DASH_TEAM_NOTE,
  DASH_TRUST,
  FEE_BARS,
  FEE_SEGMENTS,
  SUPER,
} from "@/app/data/super-admin";
import { useSuperAdmin } from "../SuperAdminContext";
import { SaCard, SaHeading, SaMain } from "../ui";

export function SuperDashboardView() {
  const [per, setPer] = useState("month");
  const thisMonth = per === "month";

  return (
    <SaMain gap={20}>
      <SaHeading title="Platform overview" sub={DASH_SUB}>
        <div role="group" aria-label="Period" className="flex gap-1 rounded-[10px] bg-white p-1">
          {DASH_PERIODS.map((p) => {
            const on = per === p.id;
            return (
              <button
                key={p.id}
                type="button"
                aria-pressed={on}
                onClick={() => setPer(p.id)}
                className={`min-h-[38px] cursor-pointer rounded-lg border-0 px-3.5 text-sm font-semibold transition-colors ${
                  on ? "bg-navy text-white" : "bg-transparent text-navy hover:bg-slate-100"
                }`}
              >
                {p.label}
              </button>
            );
          })}
        </div>
      </SaHeading>

      <SignOffBox />

      {/* KPI tiles */}
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(170px,100%),1fr))] gap-3">
        {DASH_KPIS[per].map((k) => (
          <div key={k.l} className="flex flex-col gap-1 rounded-[14px] bg-white px-[18px] py-4">
            <span className="text-[13px] font-semibold text-slate-600">{k.l}</span>
            <b className="font-display text-[26px]">{k.v}</b>
            <span className="text-xs font-semibold" style={{ color: k.nFg }}>
              {k.n}
            </span>
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
        <FeeRevenue thisMonth={thisMonth} />
        <FeesBySegment per={per} />
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <SaCard title="Cities" href={SUPER.cities} linkText="Manage →">
          {DASH_CITIES.map((c) => (
            <div key={c.name} className="flex flex-col gap-1.5 rounded-[10px] border border-l-4 border-slate-200 px-3 py-2.5" style={{ borderLeftColor: c.edge }}>
              <div className="flex items-center justify-between gap-2">
                <b className="text-sm">{c.name}</b>
                <span className="rounded-full px-2 py-[3px] text-[11px] font-bold" style={{ background: c.bg, color: c.fg }}>
                  {c.status}
                </span>
              </div>
              <span className="text-xs text-slate-600">{c.note}</span>
              <span aria-hidden="true" className="flex h-1.5 rounded-md bg-slate-100">
                <span className="rounded-md" style={{ width: c.w, background: c.edge }} />
              </span>
            </div>
          ))}
        </SaCard>

        <SaCard title="Trust & policy · 7 days" label="Trust and policy" href={SUPER.policies} linkText="Policies →">
          {DASH_TRUST.map((t) => (
            <Link
              key={t.l}
              href={t.href}
              className="flex items-center justify-between gap-2.5 border-b border-slate-100 py-[9px] text-navy no-underline hover:text-navy [&:hover_.lab]:text-brand-dark"
            >
              <span className="flex min-w-0 flex-col gap-px">
                <span className="lab text-[13px] font-semibold">{t.l}</span>
                <span className="text-[11px] text-slate-500">{t.n}</span>
              </span>
              <b className="text-base" style={{ color: t.fg }}>
                {t.v}
              </b>
            </Link>
          ))}
        </SaCard>

        <SaCard title="Team & access" label="Team and access" href={SUPER.permissions} linkText="Permissions →" className="md:col-span-2 xl:col-span-1">
          {DASH_TEAM.map((m) => (
            <div key={m.name} className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="flex size-8 flex-none items-center justify-center rounded-full text-[13px] font-bold"
                style={{ background: m.bg, color: m.fg }}
              >
                {m.i}
              </span>
              <span className="flex min-w-0 flex-1 flex-col">
                <b className="text-[13px]">{m.name}</b>
                <span className="text-[11px] text-slate-500">{m.role}</span>
              </span>
              <span className="text-[11px] text-slate-500">{m.seen}</span>
            </div>
          ))}
          <span className="mt-auto text-xs text-slate-600">{DASH_TEAM_NOTE}</span>
        </SaCard>
      </div>

      <SaCard title="Recent activity" href={SUPER.audit} linkText="Full audit log →" gap="gap-1.5">
        {DASH_ACTIVITY.map((a) => (
          <div
            key={a.t + a.act}
            className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center gap-x-3 gap-y-1 border-t border-slate-100 py-2.5 text-[13px] sm:grid-cols-[110px_170px_1fr]"
          >
            <span className="tabular-nums text-slate-500">{a.t}</span>
            <span className="font-semibold">{a.who}</span>
            <span className="col-span-2 min-w-0 break-words sm:col-span-1">
              <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">{a.act}</code> {a.d}
            </span>
          </div>
        ))}
      </SaCard>
    </SaMain>
  );
}

/* ---------- Needs your sign-off ---------- */

function SignOffBox() {
  const { approvals, decisions, decide, pendingCount } = useSuperAdmin();
  return (
    <section aria-label="Needs your sign-off" className="flex flex-col gap-3 rounded-2xl bg-navy px-4 py-[18px] text-white sm:px-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <b className="text-[13px] tracking-[1px] text-brand-soft">NEEDS YOUR SIGN-OFF · {pendingCount}</b>
        <Link href={SUPER.audit} className="text-[13px] font-semibold text-white underline hover:text-brand-soft">
          All approvals →
        </Link>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-2.5">
        {approvals.map((s) => {
          const d = decisions[s.id];
          return (
            <div key={s.id} className="flex flex-col gap-2 rounded-xl bg-navy-line p-3.5">
              <span className="text-[11px] font-bold tracking-[0.5px] text-slate-300">{s.kind}</span>
              <b className="text-[15px] leading-[1.35]">{s.title}</b>
              <span className="text-xs text-slate-300">{s.by}</span>
              {!d ? (
                <div className="mt-0.5 flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => decide(s.id, "approved")}
                    className="min-h-9 cursor-pointer rounded-lg border-0 bg-brand px-3.5 text-[13px] font-bold text-navy hover:bg-[#ff6a1f]"
                  >
                    Approve
                  </button>
                  <button
                    type="button"
                    onClick={() => decide(s.id, "rejected")}
                    className="min-h-9 cursor-pointer rounded-lg border border-slate-600 bg-transparent px-3.5 text-[13px] font-semibold text-white hover:border-white"
                  >
                    Reject
                  </button>
                </div>
              ) : (
                <span role="status" className="text-[13px] font-bold" style={{ color: APPROVAL_DONE[d].fg }}>
                  {APPROVAL_DONE[d].label}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ---------- Platform fee revenue (6 bars) ---------- */

function FeeRevenue({ thisMonth }) {
  const last = FEE_BARS.months.length - 1;
  const bars = FEE_BARS.months.map((m, i) => {
    const cur = i === last;
    // Orange = the selected period: current month, or the month before it.
    const sel = thisMonth ? cur : i === last - 1;
    return {
      ...m,
      label: m.lab + (cur ? " (so far)" : ""),
      val: `₹${m.v} L`,
      h: Math.round((m.v / FEE_BARS.max) * 160) + "px",
      c: sel ? "#FF5500" : "#2563EB",
      tip: `${m.lab} 2026 · ₹${m.v} L platform fees`,
    };
  });

  return (
    <SaCard
      title="Platform fee revenue"
      sub="Verified close-outs · last 6 months · incl. GST"
      href={SUPER.revenue}
      linkText="Fee ledger →"
      gap="gap-3.5"
    >
      <div className="flex h-[200px] items-end gap-2 border-b border-slate-300 px-1 sm:gap-3.5">
        {bars.map((b) => (
          <div key={b.lab} title={b.tip} aria-label={b.tip} role="img" className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1.5">
            <span className="whitespace-nowrap text-[10px] font-bold sm:text-xs">{b.val}</span>
            <span className="block w-full max-w-11 rounded-t" style={{ height: b.h, background: b.c }} />
          </div>
        ))}
      </div>
      <div aria-hidden="true" className="flex gap-2 px-1 sm:gap-3.5">
        {bars.map((b) => (
          <span key={b.lab} className="min-w-0 flex-1 text-center text-[11px] font-semibold text-slate-600 sm:text-xs">
            {b.label}
          </span>
        ))}
      </div>
      <span className="text-xs text-slate-600">
        Fees are counted once an admin verifies the invoice and handover photo. Orange bar = {thisMonth ? "this month (so far)." : "last month."}
      </span>
    </SaCard>
  );
}

/* ---------- Fees by segment ---------- */

function FeesBySegment({ per }) {
  const rows = FEE_SEGMENTS[per];
  const total = rows.reduce((a, g) => a + g.fee * g.cars, 0);
  const cars = rows.reduce((a, g) => a + g.cars, 0);
  const sub = per === "month" ? `November so far · ${cars} cars` : `October · ${cars} cars`;

  return (
    <SaCard title="Fees by segment" sub={sub} gap="gap-3.5">
      {rows.map((g) => {
        const v = g.fee * g.cars;
        return (
          <div key={g.l} className="flex flex-col gap-1.5">
            <div className="flex justify-between gap-2 text-[13px]">
              <span className="font-semibold">
                {g.l} <span className="font-medium text-slate-600">· ₹{g.fee.toLocaleString("en-IN")} per car</span>
              </span>
              <b>₹{(v / 100000).toFixed(2)} L</b>
            </div>
            <span aria-hidden="true" className="flex h-2.5 rounded-md bg-slate-100">
              <span className="rounded-md bg-[#2563EB]" style={{ width: Math.round((v / total) * 100) + "%" }} />
            </span>
            <span className="text-xs text-slate-600">{g.cars} cars</span>
          </div>
        );
      })}
      <Link href={SUPER.rules} className="mt-auto text-[13px] font-semibold text-navy hover:text-brand-dark">
        Change fee schedule →
      </Link>
    </SaCard>
  );
}
