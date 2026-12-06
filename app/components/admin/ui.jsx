/*
 * Small shared building blocks for the Admin pages.
 *
 * Why: every admin screen repeats the same pieces — page heading, white
 * rounded cards, coloured pills, buttons and the search box. Keeping them
 * here means all admin pages look identical and a style fix happens once.
 *
 * These are plain components (no state), so they work in server and client
 * components alike.
 */

import { Search } from "lucide-react";

/* ---------- Buttons (Tailwind class strings) ---------- */

const base =
  "inline-flex cursor-pointer items-center justify-center gap-2 rounded-[10px] no-underline transition-colors disabled:cursor-not-allowed";

export const abtn = {
  // Orange — main action ("+ Add variant", "Send for approval", "✓ Verify dealer").
  primary: `${base} border-0 bg-brand text-sm font-bold text-navy hover:bg-[#ff6a1f] hover:text-navy`,
  // Solid navy ("Approve & close booking", "Verify").
  navy: `${base} border-0 bg-navy text-sm font-bold text-white hover:bg-navy-raised hover:text-white`,
  // White with a grey border ("Export report", "Save draft").
  ghost: `${base} border border-slate-300 bg-white text-sm font-semibold text-navy hover:border-navy hover:text-navy`,
  // White with a navy border ("Edit", "Change password").
  outline: `${base} border border-navy bg-white text-sm font-semibold text-navy hover:bg-slate-50 hover:text-navy`,
  // White with a red border ("Reject", "Ask dealer to re-upload").
  danger: `${base} border border-red-700 bg-white text-sm font-semibold text-red-700 hover:bg-red-50 hover:text-red-700`,
};

/* Select / input look used in the filter rows. */
export const aselect =
  "h-11 cursor-pointer rounded-[10px] border border-slate-300 bg-white px-2.5 text-sm font-semibold text-navy outline-none focus:border-navy";

/* ---------- Layout ---------- */

/*
 * AdminMain — the content column next to the sidebar.
 * gap: space between sections in px (the design uses 18–22 depending on the page).
 */
export function AdminMain({ gap = 20, children, className = "" }) {
  return (
    <main className={`flex w-full max-w-[1180px] min-w-0 flex-col px-4 py-6 sm:px-8 sm:py-7 ${className}`} style={{ gap }}>
      {children}
    </main>
  );
}

/* Page heading: big title + an optional grey line under it, with optional content on the right. */
export function AdminHeading({ title, sub, children }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div className="flex min-w-0 flex-col gap-1">
        <h1 className="m-0 font-display text-[26px] font-bold leading-tight sm:text-[30px]">{title}</h1>
        {sub && <span className="text-sm text-slate-600">{sub}</span>}
      </div>
      {children}
    </div>
  );
}

/* White rounded box (radius 14px) used for most sections. */
export function Card({ as: Tag = "section", className = "", children, ...rest }) {
  return (
    <Tag className={`rounded-[14px] bg-white ${className}`} {...rest}>
      {children}
    </Tag>
  );
}

/* Small coloured label. `round` = fully rounded pill, otherwise 6px corners. */
export function Pill({ bg, fg, round = true, className = "", children }) {
  return (
    <span
      className={`inline-flex items-center text-xs font-bold ${round ? "rounded-full px-2.5 py-1" : "rounded-md px-2 py-[3px]"} ${className}`}
      style={{ background: bg, color: fg }}
    >
      {children}
    </span>
  );
}

/* Search box with a magnifier (white with a border, as on the list pages). */
export function SearchBox({ label, placeholder, value, onChange, className = "" }) {
  return (
    <label className={`relative flex h-11 items-center gap-2 rounded-[10px] border border-slate-300 bg-white px-3 ${className}`}>
      <Search aria-hidden="true" className="size-4 flex-none text-slate-600" strokeWidth={2} />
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

/*
 * Segmented tabs (white or grey track, navy selected button).
 *   options: [{ id, label }]
 *   track: "white" | "grey"
 */
export function Segmented({ label, options, value, onChange, track = "white", size = "md", selectedStyle = "navy", className = "" }) {
  const h = size === "sm" ? "min-h-9 px-3.5 text-[13px]" : size === "lg" ? "min-h-10 px-3.5 text-sm" : "min-h-[38px] px-4 text-sm";
  return (
    <div
      role="tablist"
      aria-label={label}
      className={`flex max-w-full flex-wrap gap-1 rounded-[10px] p-1 ${track === "white" ? "bg-white" : "bg-slate-100"} ${className}`}
    >
      {options.map((o) => {
        const on = o.id === value;
        const selected = selectedStyle === "white" ? "bg-white text-navy shadow-sm" : "bg-navy text-white";
        return (
          <button
            key={o.id}
            type="button"
            role="tab"
            aria-selected={on}
            onClick={() => onChange(o.id)}
            className={`cursor-pointer rounded-lg border-0 font-semibold transition-colors ${h} ${on ? selected : "bg-transparent text-navy hover:bg-slate-200/60"}`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

/* On/off switch (the blue toggle used in the drawer and on My profile). */
export function Switch({ on, onToggle, label, w = 48, h = 28 }) {
  const knob = h - 6;
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={onToggle}
      className="relative flex-none cursor-pointer rounded-full border-0 p-0 transition-colors"
      style={{ width: w, height: h, background: on ? "#1E3A8A" : "#CBD5E1" }}
    >
      <span
        className="absolute top-[3px] rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.25)] transition-[left]"
        style={{ width: knob, height: knob, left: on ? w - knob - 3 : 3 }}
      />
    </button>
  );
}

/* Person silhouette used in dealer avatars. */
export function PersonIcon({ size = 24, color = "#334155" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" />
    </svg>
  );
}

/* Rupee formatting: 2271800 → "₹22,71,800" (Indian digit grouping). */
export function inr(n) {
  return "₹" + Math.round(Number(n) || 0).toLocaleString("en-IN");
}
