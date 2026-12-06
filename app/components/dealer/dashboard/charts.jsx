/*
 * Dashboard charts, drawn with plain HTML/CSS bars and one SVG donut.
 * No chart library is needed — the design uses simple bars.
 *
 * Every chart has:
 *   - a hover / keyboard-focus tooltip on each bar (like the design),
 *   - a "View as table" fold-out so the numbers can be read without the chart.
 */

import Link from "next/link";
import { DEALER } from "@/app/data/dealer/routes";

/* Small dark tooltip shown when its parent `.group` is hovered or focused. */
function Tip({ children, align = "center" }) {
  const pos = align === "right" ? "right-0" : "left-1/2 -translate-x-1/2";
  return (
    <span
      className={`pointer-events-none absolute bottom-[calc(100%+6px)] z-[5] hidden whitespace-nowrap rounded-lg bg-navy px-2.5 py-1.5 text-xs font-semibold text-white group-hover:block group-focus:block group-focus-within:block ${pos}`}
    >
      {children}
    </span>
  );
}

/* Faint horizontal grid lines every `step` px behind the bars. */
const grid = (step) => ({ background: `linear-gradient(#EEF2F6 1px, transparent 1px) 0 0 / 100% ${step}px` });

/* ---------- Buyer requests per day (14 bars) ---------- */

export function RequestsChart({ firstDay, values }) {
  const total = values.reduce((a, b) => a + b, 0);
  const days = values.map((v, i) => {
    const day = firstDay + i;
    const today = i === values.length - 1;
    return {
      v,
      today,
      lab: today ? "Today" : String(day),
      tip: `${day} Nov · ${v} request${v === 1 ? "" : "s"}${today ? " so far" : ""}`,
      aria: `${day} November, ${v} requests`,
    };
  });

  return (
    <section aria-label="Requests per day" className="flex min-w-0 flex-[3_1_480px] flex-col gap-2.5 rounded-[14px] bg-white px-[18px] py-4">
      <div className="flex flex-wrap justify-between gap-2.5">
        <div className="flex flex-col gap-0.5">
          <h2 className="m-0 text-[17px] font-bold">Buyer requests per day</h2>
          <span className="text-[13px] text-slate-600">Last 14 days · buyers who chose one of your offers</span>
        </div>
        <b className="text-sm">
          {total} total · avg {(total / values.length).toFixed(1)}/day
        </b>
      </div>

      <div className="flex gap-2">
        <div aria-hidden="true" className="flex h-[110px] w-[18px] flex-col justify-between text-right text-[11px] text-slate-500">
          <span>8</span>
          <span>4</span>
          <span>0</span>
        </div>
        <div className="relative flex h-[110px] flex-1 items-end gap-1.5 border-b border-slate-300 px-0.5" style={grid(55)}>
          {days.map((d) => (
            <div key={d.lab} tabIndex={0} aria-label={d.aria} className="group relative flex h-full flex-1 items-end justify-center outline-offset-2">
              <span className={`block w-full max-w-[26px] rounded-t ${d.today ? "bg-brand" : "bg-blue-600"}`} style={{ height: `${(d.v / 8) * 100}%` }} />
              <Tip>{d.tip}</Tip>
            </div>
          ))}
        </div>
      </div>
      <div aria-hidden="true" className="flex gap-1.5 pl-7 text-[11px] text-slate-500">
        {days.map((d) => (
          <span key={d.lab} className="flex-1 text-center">
            {d.lab}
          </span>
        ))}
      </div>

      <details className="text-xs">
        <summary className="cursor-pointer font-semibold">View as table</summary>
        <div className="relative mt-2 overflow-x-auto">
          <table className="border-collapse text-[13px]">
            <tbody>
              <tr>
                <th scope="row" className="py-1 pr-2.5 text-left">
                  Day
                </th>
                {days.map((d) => (
                  <td key={d.lab} className="px-1.5 py-1">
                    {d.lab}
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row" className="py-1 pr-2.5 text-left">
                  Requests
                </th>
                {days.map((d) => (
                  <td key={d.lab} className="px-1.5 py-1 font-semibold">
                    {d.v}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </details>
    </section>
  );
}

/* ---------- Monthly sales (6 bars) ---------- */

export function MonthlySalesChart({ months }) {
  return (
    <section aria-label="Monthly sales" className="flex flex-[1_1_100%] flex-col gap-3.5 rounded-[14px] bg-white px-4 py-5 sm:px-[22px]">
      <div className="flex flex-wrap justify-between gap-2.5">
        <div className="flex flex-col gap-0.5">
          <h2 className="m-0 text-[17px] font-bold">Monthly sales</h2>
          <span className="text-[13px] text-slate-600">Cars delivered through CARNEX · last 6 months</span>
        </div>
        <span className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
          <span className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-[3px] bg-blue-600" />
            Completed month
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-[3px] bg-brand" />
            This month so far
          </span>
        </span>
      </div>

      <div className="flex gap-2">
        <div aria-hidden="true" className="flex h-[190px] w-[18px] flex-col justify-between text-right text-[11px] text-slate-500">
          <span>16</span>
          <span>8</span>
          <span>0</span>
        </div>
        <div className="flex h-[190px] flex-1 items-end gap-3 border-b border-slate-300 px-2 sm:gap-[18px]" style={grid(95)}>
          {months.map((m, i) => {
            const current = i === months.length - 1;
            return (
              <div
                key={m.short}
                tabIndex={0}
                aria-label={`${m.full}, ${m.cars} cars, ${m.value}`}
                className="group relative flex h-full flex-1 flex-col items-center justify-end gap-1"
              >
                <b className="text-xs">{m.cars}</b>
                <span className={`block w-full max-w-[44px] rounded-t ${current ? "bg-brand" : "bg-blue-600"}`} style={{ height: `${(m.cars / 16) * 100}%` }} />
                <Tip>
                  {m.full} · {m.cars} cars · {m.value}
                </Tip>
              </div>
            );
          })}
        </div>
      </div>
      <div aria-hidden="true" className="flex gap-3 pl-[34px] pr-2 text-xs text-slate-600 sm:gap-[18px]">
        {months.map((m) => (
          <span key={m.short} className="flex-1 text-center">
            {m.short}
          </span>
        ))}
      </div>

      <details className="text-[13px]">
        <summary className="cursor-pointer font-semibold">View as table</summary>
        <div className="relative mt-2 overflow-x-auto">
          <table className="border-collapse text-[13px]">
            <thead>
              <tr>
                <th scope="col" className="py-1 pr-3.5 text-left">
                  Month
                </th>
                <th scope="col" className="px-3.5 py-1 text-right">
                  Cars
                </th>
                <th scope="col" className="py-1 text-right">
                  Sales value
                </th>
              </tr>
            </thead>
            <tbody>
              {months.map((m) => (
                <tr key={m.short}>
                  <td className="py-1 pr-3.5">{m.full}</td>
                  <td className="px-3.5 py-1 text-right font-semibold">{m.cars}</td>
                  <td className="py-1 text-right">{m.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </section>
  );
}

/* ---------- Donut chart (up to 4 slices) ---------- */

const R = 56; // ring radius in the 160×160 SVG
const CIRC = 2 * Math.PI * R;

export function Donut({ title, sub, slices }) {
  const total = slices.reduce((a, s) => a + s.value, 0);
  // Each slice is a circle stroke: `dasharray` draws its length, `dashoffset` moves it past earlier slices.
  let acc = 0;
  const segs = slices.map((s) => {
    const len = (s.value / total) * CIRC;
    const drawn = Math.max(len - 2, 0); // 2px gap between slices
    const seg = {
      ...s,
      pct: Math.round((s.value / total) * 100) + "%",
      dash: `${drawn.toFixed(2)} ${(CIRC - drawn).toFixed(2)}`,
      off: (-acc).toFixed(2),
    };
    acc += len;
    return seg;
  });
  const aria = `${title}: ${segs.map((s) => `${s.label} ${s.value}`).join(", ")}`;

  return (
    <section aria-label={title} className="flex min-w-[min(260px,100%)] flex-[1_1_0] flex-col gap-3 rounded-[14px] bg-white px-4 py-5 sm:px-[22px]">
      <div className="flex flex-col gap-0.5">
        <h2 className="m-0 text-[17px] font-bold">{title}</h2>
        <span className="text-[13px] text-slate-600">{sub}</span>
      </div>
      <div className="flex flex-wrap items-center gap-5">
        <div className="relative size-40 flex-none">
          <svg width="160" height="160" viewBox="0 0 160 160" role="img" aria-label={aria}>
            <g transform="rotate(-90 80 80)">
              <circle cx="80" cy="80" r={R} fill="none" stroke="#F1F5F9" strokeWidth="22" />
              {segs.map((s) => (
                <circle key={s.label} cx="80" cy="80" r={R} fill="none" stroke={s.color} strokeWidth="22" strokeDasharray={s.dash} strokeDashoffset={s.off}>
                  <title>{`${s.label}: ${s.value} (${s.pct})`}</title>
                </circle>
              ))}
            </g>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <b className="font-display text-[28px]">{total}</b>
            <span className="text-xs text-slate-600">cars</span>
          </div>
        </div>
        <ul className="m-0 flex min-w-0 flex-[1_1_180px] list-none flex-col gap-1.5 p-0 text-[13px]">
          {segs.map((s) => (
            <li key={s.label} className="flex items-center gap-2">
              <span className="size-2.5 flex-none rounded-[3px]" style={{ background: s.color }} />
              <span className="flex-1 text-slate-700">{s.label}</span>
              <b>{s.value}</b>
              <span className="w-[38px] text-right text-slate-600">{s.pct}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Booking pipeline (horizontal bars) ---------- */

export function Pipeline({ stages }) {
  const max = Math.max(...stages.map((s) => s.value), 1);
  const total = stages.reduce((a, s) => a + s.value, 0);
  return (
    <section aria-label="Booking pipeline" className="flex min-w-0 flex-[1_1_340px] flex-col gap-3 rounded-[14px] bg-white px-4 py-5 sm:px-[22px]">
      <div className="flex flex-col gap-0.5">
        <h2 className="m-0 text-[17px] font-bold">Where your bookings are</h2>
        <span className="text-[13px] text-slate-600">{total} open bookings by stage</span>
      </div>
      {stages.map((s) => (
        <Link
          key={s.label}
          href={DEALER.bookings}
          className="group relative grid grid-cols-[minmax(0,132px)_1fr_22px] items-center gap-2.5 text-[13px] text-navy no-underline hover:text-navy"
        >
          <span className="text-slate-700">{s.label}</span>
          <span className="block h-3.5 overflow-hidden rounded bg-slate-100">
            <span className="block h-full rounded-r bg-blue-600" style={{ width: `${(s.value / max) * 100}%` }} />
          </span>
          <b className="text-right">{s.value}</b>
          <Tip align="right">
            {s.label} · {s.value} booking{s.value === 1 ? "" : "s"}
          </Tip>
        </Link>
      ))}
    </section>
  );
}

/* ---------- Buyer ratings ---------- */

export function Ratings({ average, summary, breakdown }) {
  const most = Math.max(...breakdown.map(([, n]) => n));
  return (
    <section aria-label="Ratings" className="flex min-w-0 flex-[1_1_300px] flex-col gap-3 rounded-[14px] bg-white px-4 py-5 sm:px-[22px]">
      <div className="flex items-baseline justify-between">
        <h2 className="m-0 text-[17px] font-bold">Buyer ratings</h2>
        <Link href={DEALER.showroom} className="text-[13px] font-semibold text-navy hover:text-brand-dark">
          All reviews
        </Link>
      </div>
      <div className="flex items-center gap-3">
        <b className="font-display text-[40px] leading-none">{average}</b>
        <span className="flex flex-col gap-0.5">
          <span aria-label={`${average} out of 5 stars`} className="text-lg tracking-[2px] text-star-edge">
            ★★★★★
          </span>
          <span className="text-xs text-slate-600">{summary}</span>
        </span>
      </div>
      {breakdown.map(([stars, n]) => (
        <div key={stars} className="grid grid-cols-[26px_1fr_26px] items-center gap-2 text-[13px]">
          <span>{stars}★</span>
          <span className="block h-2.5 overflow-hidden rounded bg-slate-100">
            <span className="block h-full rounded-r bg-star-edge" style={{ width: `${(n / most) * 100}%` }} />
          </span>
          <b className="text-right">{n}</b>
        </div>
      ))}
    </section>
  );
}
