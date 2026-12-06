/*
 * Small shared building blocks for the Super Admin pages.
 *
 * The Super Admin screens use the same look as the Admin screens (buttons,
 * page heading, pagination, switches), so we re-use those pieces from
 * app/components/admin and only add what is new here:
 *   SaMain       — the content column (max 1180px).
 *   SaHeading    — 30px page title + grey line + optional right side.
 *   SaCard       — white rounded box with an optional title/link row.
 *   Chip         — small coloured label.
 *   NumBox       — the right-aligned number input used on Rules / Policies.
 *   SettingRow   — "label …… [input] unit" line used in settings cards.
 *   sbtn         — button class strings (8px-radius variants from the design).
 *   sselect      — compact select look.
 */

import Link from "next/link";

export { abtn, Segmented, Switch } from "@/app/components/admin/ui";
export { Pagination } from "@/app/components/admin/Pagination";

const base =
  "inline-flex cursor-pointer items-center justify-center gap-2 no-underline transition-colors disabled:cursor-not-allowed disabled:opacity-60";

/* Button looks used by the Super Admin design (8–10px corners). */
export const sbtn = {
  primary: `${base} rounded-[10px] border-0 bg-brand text-sm font-bold text-navy hover:bg-[#ff6a1f] hover:text-navy`,
  ghost: `${base} rounded-[10px] border border-slate-300 bg-white text-sm font-semibold text-navy hover:border-navy hover:text-navy`,
  // Smaller 8px-radius versions (13px text) used in toolbars and rows.
  smPrimary: `${base} rounded-lg border-0 bg-brand text-[13px] font-bold text-navy hover:bg-[#ff6a1f] hover:text-navy`,
  smGhost: `${base} rounded-lg border border-slate-300 bg-white text-[13px] font-semibold text-navy hover:border-navy hover:text-navy`,
  smNavy: `${base} rounded-lg border-0 bg-navy text-[13px] font-semibold text-white hover:bg-navy-raised hover:text-white`,
};

/* Compact select (40px tall, 8px corners). */
export const sselect =
  "h-10 min-w-0 max-w-full cursor-pointer rounded-lg border border-slate-300 bg-white px-2.5 text-[13px] font-semibold text-navy outline-none focus:border-navy";

/* Content column next to the sidebar. gap = px between sections. */
export function SaMain({ gap = 20, children, className = "" }) {
  return (
    <main className={`flex w-full max-w-[1180px] min-w-0 flex-col px-4 py-6 sm:px-8 sm:py-7 ${className}`} style={{ gap }}>
      {children}
    </main>
  );
}

/* Page heading: big title + optional grey line, with optional content on the right. */
export function SaHeading({ title, sub, subSize = "text-sm", as: Tag = "h1", size = "text-[26px] sm:text-[30px]", children }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div className="flex min-w-0 flex-col gap-1">
        <Tag className={`m-0 font-display font-bold leading-tight ${size}`}>{title}</Tag>
        {sub && <span className={`${subSize} text-slate-600`}>{sub}</span>}
      </div>
      {children}
    </div>
  );
}

/*
 * White rounded section with a bold title and an optional link on the right
 * ("Fee ledger →"). Used by the Dashboard boxes.
 */
export function SaCard({ title, sub, href, linkText, label, className = "", gap = "gap-2.5", children }) {
  return (
    <section aria-label={label || title} className={`flex min-w-0 flex-col rounded-2xl bg-white px-4 py-[18px] sm:px-5 ${gap} ${className}`}>
      {(title || href) && (
        <div className="flex items-baseline justify-between gap-2.5">
          <div className="flex min-w-0 flex-col gap-0.5">
            <b className="text-base">{title}</b>
            {sub && <span className="text-xs text-slate-600">{sub}</span>}
          </div>
          {href && (
            <Link href={href} className="flex-none text-[13px] font-semibold text-navy hover:text-brand-dark">
              {linkText}
            </Link>
          )}
        </div>
      )}
      {children}
    </section>
  );
}

/* Small coloured label. round = pill, otherwise 6px corners. */
export function Chip({ bg, fg, round = false, className = "", children }) {
  return (
    <span
      className={`inline-flex items-center text-xs font-bold ${round ? "rounded-full px-2 py-[3px]" : "rounded-md px-2 py-1"} ${className}`}
      style={{ background: bg, color: fg }}
    >
      {children}
    </span>
  );
}

/* Right-aligned number box (80px by default, like the design). */
export function NumBox({ value, onChange, w = 80, label }) {
  return (
    <input
      type="number"
      inputMode="numeric"
      aria-label={label}
      value={value}
      onChange={(e) => onChange(e.target.value === "" ? "" : Number(e.target.value))}
      className="h-10 flex-none rounded-lg border border-slate-300 bg-white px-2.5 text-right text-sm font-semibold text-navy outline-none focus:border-navy"
      style={{ width: w }}
    />
  );
}

/* One "label …… control" line of a settings card. Wraps on small screens. */
export function SettingRow({ label, children, htmlFor }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 text-sm">
      {htmlFor ? (
        <label htmlFor={htmlFor} className="min-w-0 flex-[1_1_120px]">
          {label}
        </label>
      ) : (
        <span className="min-w-0 flex-[1_1_120px]">{label}</span>
      )}
      <span className="flex max-w-full flex-wrap items-center justify-end gap-2 sm:flex-none">{children}</span>
    </div>
  );
}

/* Settings chip ("Never · hidden from dealers"). */
export function SettingChip({ bg, fg, children }) {
  return (
    <span className="rounded-full px-2.5 py-1.5 text-[13px] font-bold" style={{ background: bg, color: fg }}>
      {children}
    </span>
  );
}

/* Plain search box (white, bordered, no icon) — Permissions "Name or email". */
export function SearchInput({ label, placeholder, value, onChange, className = "", h = "h-11", rounded = "rounded-[10px]" }) {
  return (
    <label className={`relative flex min-w-0 items-center gap-2 border border-slate-300 bg-white px-3 ${h} ${rounded} ${className}`}>
      <span className="sr-only">{label}</span>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="min-w-0 flex-1 border-0 bg-transparent text-sm font-medium text-navy outline-none"
      />
    </label>
  );
}

/* Tick box with the design's navy accent (20px). */
export function TickBox({ checked, onChange, label, size = 20 }) {
  return (
    <input
      type="checkbox"
      checked={checked}
      aria-label={label}
      onChange={(e) => onChange(e.target.checked)}
      className="flex-none cursor-pointer accent-navy"
      style={{ width: size, height: size }}
    />
  );
}
