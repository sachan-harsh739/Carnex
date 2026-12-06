/*
 * Small shared building blocks for the Dealer pages.
 *
 * Why: every dealer screen repeats the same pieces — the page heading, white
 * stat tiles, rounded cards, coloured pills and buttons. Keeping them here
 * means all dealer pages look identical and a style fix happens once.
 *
 * Everything here is a plain (server-friendly) component. Interactive pieces
 * live in "use client" files next to the page that needs them.
 */

/* ---------- Buttons (Tailwind class strings) ---------- */

const base =
  "inline-flex cursor-pointer items-center justify-center gap-2 rounded-[10px] text-sm no-underline transition-colors disabled:cursor-not-allowed";

export const dbtn = {
  // Orange — the main action ("Save offers", "Confirm in stock").
  primary: `${base} border-0 bg-brand font-bold text-navy hover:bg-[#ff6a1f] hover:text-navy`,
  // Solid navy ("Add", "Submit for admin verification").
  navy: `${base} border-0 bg-navy font-semibold text-white hover:bg-navy-raised hover:text-white`,
  // Navy outline ("Offers & extras", "Pause", "Edit").
  outline: `${base} border border-navy bg-white font-semibold text-navy hover:bg-slate-50 hover:text-navy`,
  // Light grey outline ("Not available", "Message buyer").
  ghost: `${base} border border-slate-300 bg-white font-semibold text-navy hover:border-navy hover:text-navy`,
  // Dashed "Prototype preview" switch.
  preview: `${base} border border-dashed border-slate-400 bg-transparent text-xs font-semibold text-slate-600 hover:border-navy hover:text-navy`,
};

/* Input style shared by the forms (white box, slate border). */
export const dinput =
  "h-[42px] w-full rounded-[10px] border border-slate-300 bg-white px-2.5 text-sm font-semibold text-navy outline-none focus:border-navy disabled:bg-slate-50 disabled:text-slate-500";

/* Small uppercase label above an input ("ON-ROAD OFFER (₹)"). */
export const dlabel = "flex flex-col gap-1 text-xs font-bold text-slate-600";

/* Screen-reader-only text (the design uses visually hidden labels in places). */
export const srOnly = "sr-only";

/* ---------- Layout ---------- */

/*
 * DealerMain — the content column next to the sidebar.
 * gap: space between sections in px (the design uses 18–22 depending on the page).
 */
export function DealerMain({ gap = 20, children, className = "" }) {
  return (
    <main className={`flex w-full max-w-[1180px] min-w-0 flex-col px-4 py-6 sm:px-8 sm:py-7 ${className}`} style={{ gap }}>
      {children}
    </main>
  );
}

/* Page heading: big title + a grey line under it, with optional content on the right. */
export function DealerHeading({ title, sub, children }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3.5">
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

/*
 * StatTile — the small "label / big number / note" boxes.
 *   variant: "white" | "navy" (dark, orange number) | "warn" (peach border, rust label)
 *            | "accent" (orange border)
 */
export function StatTile({ label, value, note, variant = "white", size = 28, className = "" }) {
  const box = {
    white: "bg-white",
    navy: "bg-navy text-white",
    warn: "border-2 border-orange-200 bg-white",
    accent: "border-2 border-brand bg-white",
  }[variant];
  const labelClass = variant === "navy" ? "font-semibold text-slate-300" : variant === "warn" ? "font-bold text-rust" : "font-semibold text-slate-600";
  return (
    <div className={`flex flex-col gap-1 rounded-[14px] px-[18px] py-4 ${box} ${className}`}>
      <span className={`text-[13px] ${labelClass}`}>{label}</span>
      <b className={`font-display leading-tight ${variant === "navy" ? "text-brand-soft" : ""}`} style={{ fontSize: size }}>
        {value}
      </b>
      {note && <span className={`text-xs ${variant === "navy" ? "text-slate-300" : "text-slate-600"}`}>{note}</span>}
    </div>
  );
}

/* Rule / info card: bold title + grey text (used in rows of three). */
export function InfoCard({ title, children }) {
  return (
    <div className="flex flex-col gap-1 rounded-[14px] bg-white px-[18px] py-4 text-[13px] leading-normal text-slate-600">
      <b className="text-sm text-navy">{title}</b>
      {children}
    </div>
  );
}

/* Rounded pill with custom colours (the design picks exact colours per state). */
export function Pill({ bg, fg, border, children, className = "" }) {
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-bold ${className}`}
      style={{ background: bg, color: fg, border: border ? `1px solid ${border}` : undefined }}
    >
      {children}
    </span>
  );
}

/* Grey box behind a car illustration (fixed width, CarArt keeps a 2:1 ratio). */
export function CarThumb({ width = 112, children }) {
  return (
    <span className="block flex-none overflow-hidden rounded-[10px] bg-slate-100 px-0.5 pt-1" style={{ width }}>
      {children}
    </span>
  );
}

/* Rupee formatting: 2271800 → "₹22,71,800" (Indian digit grouping). */
export function inr(n) {
  return "₹" + Math.round(Number(n) || 0).toLocaleString("en-IN");
}
