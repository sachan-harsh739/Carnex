/*
 * Charts on the Admin Dashboard, drawn with plain HTML/SVG (no chart library):
 *   OffersPerDayChart — 14 bars, last one (today) orange, "View as table".
 *   BuyerFunnel       — horizontal bars, each step vs the previous one.
 *   DeliveriesChart   — 6 monthly bars with the value on top.
 *   Donut             — ring chart with a legend.
 *
 * Tooltips: every bar/row has a dark "Tip" that shows on hover AND on
 * keyboard focus (tabIndex=0), like the design.
 */

/* Dark tooltip shown above a bar on hover/focus (parent needs `group relative`). */
function Tip({ children }) {
  return (
    <span className="pointer-events-none absolute bottom-[calc(100%+6px)] left-1/2 z-[5] hidden -translate-x-1/2 whitespace-nowrap rounded-lg bg-navy px-2.5 py-1.5 text-xs font-semibold text-white group-hover:block group-focus:block group-focus-within:block">
      {children}
    </span>
  );
}

/* White section box with a title + grey subtitle. */
export function ChartCard({ title, sub, label, right, className = "", padding = "px-[22px] py-5", children }) {
  return (
    <section aria-label={label || title} className={`flex min-w-0 flex-col gap-3 rounded-[14px] bg-white ${padding} ${className}`}>
      <div className="flex flex-wrap justify-between gap-2.5">
        <div className="flex flex-col gap-0.5">
          <h2 className="m-0 text-[17px] font-bold">{title}</h2>
          {sub && <span className="text-[13px] text-slate-600">{sub}</span>}
        </div>
        {right}
      </div>
      {children}
    </section>
  );
}

/* ---------- Offers chosen per day ---------- */

export function OffersPerDayChart({ data }) {
  const { firstDay, max, values } = data;
  const total = values.reduce((a, v) => a + v, 0);
  const avg = (total / values.length).toFixed(1);
  const days = values.map((v, i) => {
    const day = firstDay + i;
    const today = i === values.length - 1;
    return {
      v,
      h: (v / max) * 100 + "%",
      c: today ? "#FF5500" : "#2563EB",
      lab: today ? "Today" : String(day),
      tip: `${day} Nov · ${v} offers chosen${today ? " so far" : ""}`,
      aria: `${day} November, ${v} offers chosen`,
    };
  });

  return (
    <ChartCard
      title="Offers chosen per day"
      sub="Last 14 days · all dealers"
      label="Bookings per day"
      padding="px-[18px] py-4"
      className="flex-[3_1_460px] !gap-2.5"
      right={
        <b className="text-sm">
          {total} total · avg {avg}/day
        </b>
      }
    >
      <div className="flex gap-2">
        <div aria-hidden="true" className="flex h-[120px] w-[18px] flex-none flex-col justify-between text-right text-[11px] text-slate-500">
          <span>{max}</span>
          <span>{max / 2}</span>
          <span>0</span>
        </div>
        <div className="flex h-[120px] min-w-0 flex-1 items-end gap-1 border-b border-slate-300 bg-[linear-gradient(#EEF2F6_1px,transparent_1px)] bg-[length:100%_60px] px-0.5 sm:gap-1.5">
          {days.map((d) => (
            <div key={d.lab} tabIndex={0} aria-label={d.aria} className="group relative flex h-full flex-1 items-end justify-center outline-none">
              <span className="block w-full max-w-[26px] rounded-t" style={{ height: d.h, background: d.c }} />
              <Tip>{d.tip}</Tip>
            </div>
          ))}
        </div>
      </div>
      <div aria-hidden="true" className="flex gap-1 pl-[26px] text-[10px] text-slate-500 sm:gap-1.5 sm:pl-7 sm:text-[11px]">
        {days.map((d) => (
          <span key={d.lab} className="flex-1 text-center">
            {d.lab}
          </span>
        ))}
      </div>
      <details className="text-xs">
        <summary className="cursor-pointer font-semibold">View as table</summary>
        <div className="mt-2 overflow-x-auto">
          <table className="border-collapse text-xs">
            <tbody>
              <tr>
                <th scope="row" className="py-[3px] pr-2.5 text-left">
                  Day
                </th>
                {days.map((d) => (
                  <td key={d.lab} className="px-[5px] py-[3px]">
                    {d.lab}
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row" className="py-[3px] pr-2.5 text-left">
                  Offers chosen
                </th>
                {days.map((d) => (
                  <td key={d.lab} className="px-[5px] py-[3px] font-semibold">
                    {d.v}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </details>
    </ChartCard>
  );
}

/* ---------- Buyer funnel ---------- */

export function BuyerFunnel({ steps }) {
  const top = steps[0].v;
  return (
    <ChartCard title="Buyer funnel" sub="Last 30 days · sample" label="Funnel" className="flex-[1_1_420px]">
      {steps.map((s, i) => {
        const v = s.v.toLocaleString("en-IN");
        const tip = `${s.label} · ${v}${i ? ` (${Math.round((s.v / steps[i - 1].v) * 100)}% of previous)` : ""}`;
        return (
          <div
            key={s.label}
            tabIndex={0}
            className="group relative grid grid-cols-[minmax(0,130px)_1fr_44px] items-center gap-2.5 text-[13px] outline-none sm:grid-cols-[170px_1fr_52px]"
          >
            <span className="text-slate-700">{s.label}</span>
            <span className="block h-3.5 overflow-hidden rounded bg-slate-100">
              <span className="block h-full rounded-r bg-[#2563EB]" style={{ width: (s.v / top) * 100 + "%" }} />
            </span>
            <b className="text-right">{v}</b>
            <Tip>{tip}</Tip>
          </div>
        );
      })}
      <span className="rounded-lg bg-cream px-2.5 py-2 text-xs text-rust">
        Biggest drop: buyers who open offers but don’t choose one (820 → 210). Try a wishlist price-drop alert.
      </span>
    </ChartCard>
  );
}

/* ---------- Cars delivered per month ---------- */

export function DeliveriesChart({ data }) {
  const { max, months } = data;
  return (
    <ChartCard
      title="Cars delivered per month"
      sub="All dealers · last 6 months"
      label="Monthly bookings"
      className="flex-[1_1_420px]"
      right={
        <span className="flex items-center gap-3 text-xs text-slate-600">
          <span className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-[3px] bg-[#2563EB]" />
            Completed
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-[3px] bg-brand" />
            This month so far
          </span>
        </span>
      }
    >
      <div className="flex gap-2">
        <div aria-hidden="true" className="flex h-[150px] w-6 flex-none flex-col justify-between text-right text-[11px] text-slate-500">
          <span>{max}</span>
          <span>{max / 2}</span>
          <span>0</span>
        </div>
        <div className="flex h-[150px] min-w-0 flex-1 items-end gap-2 border-b border-slate-300 bg-[linear-gradient(#EEF2F6_1px,transparent_1px)] bg-[length:100%_75px] px-1.5 sm:gap-3.5">
          {months.map((m, i) => {
            const cur = i === months.length - 1;
            return (
              <div
                key={m.lab}
                tabIndex={0}
                aria-label={`${m.full}, ${m.v} cars, ${m.val}`}
                className="group relative flex h-full flex-1 flex-col items-center justify-end gap-1 outline-none"
              >
                <b className="text-xs">{m.v}</b>
                <span className="block w-full max-w-10 rounded-t" style={{ height: (m.v / max) * 100 + "%", background: cur ? "#FF5500" : "#2563EB" }} />
                <Tip>{`${m.full} · ${m.v} cars · ${m.val}`}</Tip>
              </div>
            );
          })}
        </div>
      </div>
      <div aria-hidden="true" className="flex gap-2 pl-[38px] pr-1.5 text-xs text-slate-600 sm:gap-3.5">
        {months.map((m) => (
          <span key={m.lab} className="flex-1 text-center">
            {m.lab}
          </span>
        ))}
      </div>
    </ChartCard>
  );
}

/* ---------- Donut ---------- */

const R = 56;
const CIRC = 2 * Math.PI * R;

export function Donut({ title, sub, items }) {
  const total = items.reduce((a, x) => a + x.v, 0);
  let acc = 0;
  // Each slice is a dashed circle stroke; a 2px gap separates the slices.
  const segs = items.map((x) => {
    const len = (x.v / total) * CIRC;
    const dl = Math.max(len - 2, 0);
    const s = { ...x, pct: Math.round((x.v / total) * 100) + "%", dash: `${dl.toFixed(2)} ${(CIRC - dl).toFixed(2)}`, off: (-acc).toFixed(2) };
    acc += len;
    return s;
  });
  const aria = `${title}: ${segs.map((s) => `${s.label} ${s.v}`).join(", ")}`;

  return (
    <ChartCard title={title} sub={sub} className="min-w-0 flex-[1_1_300px]">
      <div className="flex flex-wrap items-center gap-5">
        <div className="relative size-[150px] flex-none">
          <svg width="150" height="150" viewBox="0 0 160 160" role="img" aria-label={aria}>
            <g transform="rotate(-90 80 80)">
              <circle cx="80" cy="80" r={R} fill="none" stroke="#F1F5F9" strokeWidth="22" />
              {segs.map((s) => (
                <circle key={s.label} cx="80" cy="80" r={R} fill="none" stroke={s.c} strokeWidth="22" strokeDasharray={s.dash} strokeDashoffset={s.off}>
                  <title>{`${s.label}: ${s.v}`}</title>
                </circle>
              ))}
            </g>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <b className="font-display text-[26px]">{total}</b>
            <span className="text-xs text-slate-600">cars</span>
          </div>
        </div>
        <ul className="m-0 flex min-w-0 flex-[1_1_160px] list-none flex-col gap-1.5 p-0 text-[13px]">
          {segs.map((s) => (
            <li key={s.label} className="flex items-center gap-2">
              <span className="size-2.5 flex-none rounded-[3px]" style={{ background: s.c }} />
              <span className="flex-1 text-slate-700">{s.label}</span>
              <b>{s.v}</b>
              <span className="w-[38px] text-right text-slate-600">{s.pct}</span>
            </li>
          ))}
        </ul>
      </div>
    </ChartCard>
  );
}
