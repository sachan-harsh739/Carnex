"use client";

/*
 * PreviewToggle — the "PREVIEW STATE  [Option A] [Option B]" pill buttons.
 *
 * The design uses these to show the same page in different moments of the
 * booking (e.g. "waiting for dealer" vs "stock confirmed"). In the real app
 * the state would come from the booking data (API); for now the buyer can
 * flip between them to see every version of the screen.
 *
 *   label:    small caps text on the left
 *   options:  [{ id, label }]
 *   value:    the selected id
 *   onChange: called with the new id
 */

export function PreviewToggle({ label = "PREVIEW STATE", options, value, onChange }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap items-center gap-2.5 text-[13px] text-slate-600">
      <span className="font-bold tracking-[1px]">{label}</span>
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          onClick={() => onChange(o.id)}
          aria-pressed={value === o.id}
          className={`min-h-9 cursor-pointer rounded-full border border-navy px-3.5 text-[13px] font-semibold transition-colors ${
            value === o.id ? "bg-navy text-white" : "bg-white text-navy hover:bg-slate-50"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
