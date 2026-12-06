/*
 * Small shared building blocks for the After Login pages.
 *
 * Why: the design repeats the same pieces on many screens (page titles,
 * coloured status pills, "← Back" links, progress bars, buttons). Keeping them
 * here means every page looks the same and a style fix happens in one place.
 *
 * Everything in this file is a plain (server-friendly) component. Interactive
 * pieces live in their own "use client" files (e.g. PreviewToggle.jsx).
 */

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

/* ---------- Button styles (Tailwind class strings) ---------- */

const btnBase =
  "inline-flex cursor-pointer items-center justify-center gap-2 rounded-[10px] px-5 text-[15px] no-underline transition-colors disabled:cursor-not-allowed disabled:opacity-60";

export const btn = {
  // Orange — the main action on a screen ("See offers", "Continue booking").
  primary: `${btnBase} min-h-12 bg-brand font-bold text-navy hover:bg-[#ff6a1f] hover:text-navy`,
  // Solid navy — secondary strong action ("View booking", "Track booking").
  navy: `${btnBase} min-h-12 bg-navy font-semibold text-white hover:bg-navy-raised hover:text-white`,
  // Navy outline ("Allocation letter", "Rate dealer").
  outline: `${btnBase} min-h-12 border border-navy bg-white font-semibold text-navy hover:bg-slate-50 hover:text-navy`,
  // Light grey outline ("Discard", "View car").
  ghost: `${btnBase} min-h-12 border border-slate-300 bg-white font-semibold text-navy hover:border-navy hover:text-navy`,
};

/* ---------- Page wrappers ---------- */

/*
 * PageShell — the coloured background + centred column for one page.
 *   bg:    "slate" (#F1F5F9) or "white" — each design screen uses one of these.
 *   width: the max width of the content column in px (design uses 860–1280).
 *   gap:   space between the page's sections in px.
 */
export function PageShell({ bg = "slate", width = 1280, gap = 16, className = "", children }) {
  return (
    <div className={`flex-1 ${bg === "white" ? "bg-white" : "bg-slate-100"}`}>
      <main className={`mx-auto flex w-full flex-col px-4 py-6 sm:px-8 sm:py-8 ${className}`} style={{ maxWidth: width, gap }}>
        {children}
      </main>
    </div>
  );
}

/* Big page heading with an optional line of text under it and an action on the right. */
export function PageTitle({ title, sub, action, size = 34 }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="flex min-w-0 flex-col gap-1.5">
        <h1 className="m-0 font-display font-bold leading-tight" style={{ fontSize: `clamp(26px, 6vw, ${size}px)` }}>
          {title}
        </h1>
        {sub && <p className="m-0 text-[15px] text-slate-600">{sub}</p>}
      </div>
      {action}
    </div>
  );
}

/* Section heading like "Pending bookings (1) — Waiting on the dealer…". */
export function SectionHeading({ title, count, note, className = "" }) {
  return (
    <div className={`mt-1.5 flex flex-wrap items-baseline gap-2.5 ${className}`}>
      <h2 className="m-0 font-display text-[22px] font-bold">
        {title} {count !== undefined && <span className="text-[15px] font-semibold text-slate-600">({count})</span>}
      </h2>
      {note && <span className="text-sm text-slate-600">{note}</span>}
    </div>
  );
}

/* "← Back to bookings" style link shown at the top of detail pages. */
export function BackLink({ href, children }) {
  return (
    <Link href={href} className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-navy no-underline hover:text-brand-dark">
      <ArrowLeft className="size-4" strokeWidth={2.4} aria-hidden="true" />
      {children}
    </Link>
  );
}

/* "Offers › Booking › Payment" breadcrumb. The last item is the current page; items without `href` show as plain text. */
export function Breadcrumb({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-slate-600">
      <ol className="m-0 flex list-none flex-wrap items-center gap-1.5 p-0">
        {items.map((it, i) => {
          const last = i === items.length - 1;
          return (
            <li key={it.label} className="flex items-center gap-1.5">
              {last ? (
                <span aria-current="page" className="font-semibold text-navy">
                  {it.label}
                </span>
              ) : !it.href ? (
                <>
                  <span>{it.label}</span>
                  <span aria-hidden="true">{it.sep || "›"}</span>
                </>
              ) : (
                <>
                  <Link href={it.href} className="text-slate-600 underline-offset-2 hover:text-brand-dark hover:underline">
                    {it.label}
                  </Link>
                  <span aria-hidden="true">{it.sep || "›"}</span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/* ---------- Status pills ---------- */

/* Colour sets used by the design's rounded status labels. */
const PILL_TONES = {
  blue: "bg-blue-100 text-blue-900", // in progress / confirmed
  grey: "border border-slate-300 bg-slate-100 text-slate-700", // draft / done
  peach: "bg-peach text-rust", // needs attention
  green: "bg-green-100 text-green-800", // success
  red: "bg-red-100 text-red-800", // problem
  navy: "bg-navy text-white",
};

export function StatusPill({ tone = "blue", children, className = "" }) {
  return (
    <span className={`inline-flex items-center self-start rounded-full px-2.5 py-1 text-xs font-bold ${PILL_TONES[tone]} ${className}`}>{children}</span>
  );
}

/* ---------- Data bits ---------- */

/* Thin progress bar ("Step 5 of 8"). `label` is read out by screen readers. */
export function ProgressBar({ value, label, color = "bg-navy", track = "bg-slate-200" }) {
  return (
    <div role="img" aria-label={label} className={`h-2 overflow-hidden rounded-full ${track}`}>
      <div className={`h-full rounded-full ${color}`} style={{ width: `${value}%` }} />
    </div>
  );
}

/* Small label + big number pair ("DELIVERY / 2 Dec 2026"). */
export function Stat({ label, value, size = 22 }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-xs font-bold text-slate-600">{label}</span>
      <b className="font-display" style={{ fontSize: size }}>
        {value}
      </b>
    </div>
  );
}

/*
 * RequestCard — the wide white card used by "My requests" and "My bookings".
 * It has three columns that wrap on small screens: info, stats, buttons.
 */
export function RequestCard({ pill, pillTone, title, meta, progress, stats, statSize, actions, variant = "plain" }) {
  const border = {
    plain: "border border-slate-200",
    dashed: "border border-dashed border-slate-300",
    strong: "border-2 border-navy",
  }[variant];
  return (
    <article className={`flex flex-wrap items-center gap-5 rounded-2xl bg-white p-5 sm:p-6 ${border}`}>
      <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-1.5">
        <StatusPill tone={pillTone}>{pill}</StatusPill>
        <h3 className="m-0 text-xl font-bold">{title}</h3>
        <span className="text-sm text-slate-600">{meta}</span>
        {progress && (
          <div className="mt-1.5 flex flex-col gap-1.5">
            <span className="text-[13px] font-semibold text-slate-700">{progress.label}</span>
            <ProgressBar value={progress.value} label={progress.label} />
          </div>
        )}
      </div>
      <div className="flex flex-[1_1_260px] flex-wrap gap-6">
        {stats.map((s) => (
          <Stat key={s.label} label={s.label} value={s.value} size={statSize} />
        ))}
      </div>
      <div className="flex flex-wrap gap-2">{actions}</div>
    </article>
  );
}

/* White rounded box used for most content sections. */
export function Panel({ as: Tag = "section", className = "", children, ...rest }) {
  return (
    <Tag className={`rounded-2xl bg-white p-5 sm:p-6 ${className}`} {...rest}>
      {children}
    </Tag>
  );
}

/* Rupee formatting helper: 2271800 → "₹22,71,800" (Indian digit grouping). */
export function inr(n) {
  return "₹" + Math.round(n).toLocaleString("en-IN");
}
