"use client";

/*
 * "Platform rules & settings".
 *
 * Every setting is editable. Edits are kept in a draft (state) until:
 *   - "Discard" → back to the saved values,
 *   - "Submit for approval" → sent to a second Super Admin (mock: a toast).
 *
 * Special blocks:
 *   - Booking payment mode: picking the other mode creates a pending switch
 *     ("Simulate 2nd approval" makes it live, "Cancel" drops it). The rows
 *     under it change with the live mode.
 *   - Ranking weights: the Total line adds them up live (must be 100%).
 *
 * The cards themselves are described in app/data/super-admin/rules.js.
 */

import Link from "next/link";
import { useState } from "react";
import { useToast } from "@/app/components/AppProviders";
import { PAYMENT_LIVE, PAYMENT_MODES, PRICE_ROUND_APPROVAL, RULE_DEFAULTS, RULE_SECTIONS, RULE_WEIGHTS, SUPER } from "@/app/data/super-admin";
import { useSuperAdmin } from "../SuperAdminContext";
import { NumBox, SaHeading, SaMain, SettingChip, SettingRow, TickBox, sbtn } from "../ui";

const selectClass =
  "h-10 min-w-0 max-w-full cursor-pointer rounded-lg border border-slate-300 bg-white px-2.5 text-sm font-semibold text-navy outline-none focus:border-navy";

export function RulesView() {
  const toast = useToast();
  const { decisions } = useSuperAdmin();
  const [saved, setSaved] = useState(RULE_DEFAULTS);
  const [draft, setDraft] = useState(RULE_DEFAULTS);
  const [live, setLive] = useState(PAYMENT_LIVE); // payment mode in use now
  const [pending, setPending] = useState(null); // mode waiting for 2nd approval

  const set = (k) => (v) => setDraft((d) => ({ ...d, [k]: v }));
  const changed = Object.keys(draft).filter((k) => draft[k] !== saved[k]);
  const weightTotal = RULE_WEIGHTS.reduce((a, w) => a + (Number(draft[w.k]) || 0), 0);
  const roundDecision = decisions[PRICE_ROUND_APPROVAL];

  function submit() {
    if (!changed.length) {
      toast("No changes to submit yet — edit a setting first.");
      return;
    }
    if (weightTotal !== 100) {
      toast(`Ranking weights add up to ${weightTotal}% — they must add up to 100%.`);
      return;
    }
    setSaved(draft); // the draft becomes the "requested" state
    toast(`${changed.length} change${changed.length > 1 ? "s" : ""} sent to Ritu Sharma (Super admin) for approval.`);
  }

  /* Draw one row of a card. */
  function renderRow(row, i) {
    if (row.when && row.when !== live) return null;
    switch (row.type) {
      case "num":
        return (
          <SettingRow key={row.k} label={row.label}>
            {row.prefix}
            <NumBox value={draft[row.k]} onChange={set(row.k)} w={row.w} label={row.label} />
            {row.unit}
          </SettingRow>
        );
      case "range":
        return (
          <SettingRow key={row.from} label={row.label}>
            <span className="flex items-center gap-1.5">
              ₹<NumBox value={draft[row.from]} onChange={set(row.from)} w={90} label={`${row.label} from`} />
              to ₹<NumBox value={draft[row.to]} onChange={set(row.to)} w={90} label={`${row.label} to`} />
            </span>
          </SettingRow>
        );
      case "select":
        if (row.stacked) {
          return (
            <label key={row.k} className="flex flex-col gap-1.5 text-sm font-semibold">
              {row.label}
              <select value={draft[row.k]} onChange={(e) => set(row.k)(e.target.value)} className={`${selectClass} !font-medium`}>
                {row.options.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </label>
          );
        }
        return (
          <SettingRow key={row.k} label={row.label}>
            <select aria-label={row.label} value={draft[row.k]} onChange={(e) => set(row.k)(e.target.value)} className={selectClass}>
              {row.options.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </SettingRow>
        );
      case "check":
        return (
          <SettingRow key={row.k} label={row.label}>
            <TickBox checked={draft[row.k]} onChange={set(row.k)} label={row.label} />
          </SettingRow>
        );
      case "chip":
        return (
          <SettingRow key={row.label} label={row.label}>
            <SettingChip bg={row.bg} fg={row.fg}>
              {row.text}
            </SettingChip>
          </SettingRow>
        );
      case "note":
        return (
          <span key={i} className="text-[13px] leading-normal text-slate-600">
            {row.text}
          </span>
        );
      case "weights":
        return (
          <div key="weights" className="flex flex-col gap-3.5">
            {RULE_WEIGHTS.map((w) => (
              <SettingRow key={w.k} label={w.label}>
                <NumBox value={draft[w.k]} onChange={set(w.k)} label={`${w.label} weight`} />%
              </SettingRow>
            ))}
            <div className="flex justify-between border-t border-slate-200 pt-2 text-sm font-bold">
              <span>Total</span>
              <span role="status" style={{ color: weightTotal === 100 ? "#1E3A8A" : "#B91C1C" }}>
                {weightTotal}% {weightTotal === 100 ? "✓" : "· must be 100%"}
              </span>
            </div>
          </div>
        );
      case "payment":
        return <PaymentMode key="payment" live={live} pending={pending} setPending={setPending} setLive={setLive} />;
      default:
        return null;
    }
  }

  return (
    <SaMain gap={20}>
      <SaHeading
        title="Platform rules & settings"
        sub="Changes apply from the next price round or to new bookings only, and need a second super admin’s approval."
      >
        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => {
              setDraft(saved);
              toast(changed.length ? "Unsaved changes discarded." : "Nothing to discard.");
            }}
            className={`${sbtn.ghost} min-h-11 px-[18px]`}
          >
            Discard
          </button>
          <button type="button" onClick={submit} className={`${sbtn.primary} min-h-11 px-[18px]`}>
            Submit for approval
          </button>
        </div>
      </SaHeading>

      {/* Pending price-round change (linked to the same approval as the Dashboard/Audit). */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-xl border border-orange-200 bg-cream px-[18px] py-3.5 text-sm">
        {!roundDecision ? (
          <span>
            <b>Pending change by Ritu:</b> price round 7 → 5 days for Noida · awaiting your approval
          </span>
        ) : (
          <span>
            <b>Change by Ritu {roundDecision === "approved" ? "approved" : "rejected"}:</b> price round 7 → 5 days for Noida ·{" "}
            {roundDecision === "approved" ? "goes live from the January round" : "requester notified"}
          </span>
        )}
        <Link href={SUPER.audit} className="font-semibold text-navy hover:text-brand-dark">
          Review
        </Link>
      </div>

      {changed.length > 0 && (
        <span role="status" className="-mt-2 text-[13px] font-semibold text-brand-dark">
          {changed.length} unsaved change{changed.length > 1 ? "s" : ""} · press “Submit for approval” to send them.
        </span>
      )}

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(340px,100%),1fr))] gap-[18px]">
        {RULE_SECTIONS.map((s) => (
          <section key={s.title} aria-label={s.title} className="flex min-w-0 flex-col gap-3.5 rounded-[14px] bg-white p-4 sm:p-[22px]">
            <h2 className="m-0 text-[17px] font-bold">{s.title}</h2>
            {s.rows.map(renderRow)}
          </section>
        ))}
      </div>
    </SaMain>
  );
}

/* Booking payment mode — two radio cards + the pending-switch box. */
function PaymentMode({ live, pending, setPending, setLive }) {
  const sel = pending || live;
  return (
    <fieldset className="m-0 flex flex-col gap-2.5 border-0 p-0">
      <legend className="mb-2 text-sm font-bold">
        Booking payment mode <span className="font-medium text-slate-600">· Super admin only</span>
      </legend>
      <div role="radiogroup" aria-label="Booking payment mode" className="grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-2.5">
        {Object.entries(PAYMENT_MODES).map(([k, m]) => {
          const on = sel === k;
          const isLive = live === k;
          const tag = isLive ? { bg: "#DBEAFE", fg: "#1E3A8A" } : k === "hold" ? { bg: "#FFF7ED", fg: "#9A3412" } : { bg: "#F1F5F9", fg: "#334155" };
          return (
            <button
              key={k}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => setPending(k === live ? null : k)}
              className={`flex cursor-pointer flex-col gap-1.5 rounded-xl border-2 px-4 py-3.5 text-left text-[13px] font-medium leading-[1.45] text-slate-600 ${
                on ? "border-navy bg-slate-100" : "border-slate-200 bg-white hover:border-slate-300"
              }`}
            >
              <span className="flex items-center justify-between gap-2">
                <b className="text-[15px] text-navy">{m.t}</b>
                <span className="rounded-full px-2 py-0.5 text-[11px] font-bold" style={{ background: tag.bg, color: tag.fg }}>
                  {isLive ? "LIVE" : m.tag}
                </span>
              </span>
              {m.d}
            </button>
          );
        })}
      </div>
      {pending && (
        <div role="status" className="flex flex-wrap items-center justify-between gap-2.5 rounded-[10px] border border-orange-200 bg-cream px-3 py-2.5 text-[13px] text-rust">
          <span>
            Switching to <b>{PAYMENT_MODES[pending].t}</b> needs a second super admin’s approval. Applies to new bookings only — existing bookings keep their
            mode.
          </span>
          <span className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setLive(pending);
                setPending(null);
              }}
              className="min-h-[34px] cursor-pointer rounded-lg border-0 bg-navy px-3 text-[13px] font-bold text-white hover:bg-navy-raised"
            >
              Simulate 2nd approval
            </button>
            <button
              type="button"
              onClick={() => setPending(null)}
              className="min-h-[34px] cursor-pointer rounded-lg border border-brand-dark bg-white px-3 text-[13px] font-semibold text-brand-dark hover:bg-orange-50"
            >
              Cancel
            </button>
          </span>
        </div>
      )}
      <span className="text-[13px] text-slate-600">
        Live now: <b className="text-navy">{PAYMENT_MODES[live].t}</b>
      </span>
    </fieldset>
  );
}
