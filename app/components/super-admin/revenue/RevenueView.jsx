"use client";

/*
 * "Revenue & fee ledger".
 *
 *   - Month picker + "Export for accounts".
 *   - Summary tiles, revenue streams.
 *   - Fee ledger by dealer: "Remind dealer" sends a (mock) reminder,
 *     "Open" shows that dealer's fee summary in a dialog. Pagination.
 *
 * The "[₹]" amounts are placeholders in the design itself — the real values
 * will come from the accounts API (see app/data/super-admin/revenue.js).
 */

import Link from "next/link";
import { useState } from "react";
import { useToast } from "@/app/components/AppProviders";
import { AdminModal, CloseButton } from "@/app/components/admin/Drawer";
import { FEE_LEDGER, FEE_LEDGER_TOTAL, REVENUE_FOOTNOTE, REVENUE_MONTHS, REVENUE_STREAMS, REVENUE_TILES, SUPER } from "@/app/data/super-admin";
import { Pagination, SaHeading, SaMain, sbtn, sselect } from "../ui";

const PENDING_TONE = {
  due: { bg: "#FEF2F2", fg: "#B91C1C" },
  ok: { bg: "#DBEAFE", fg: "#1E3A8A" },
};

export function RevenueView() {
  const toast = useToast();
  const [month, setMonth] = useState(REVENUE_MONTHS[0]);
  const [reminded, setReminded] = useState({}); // dealer id → true once reminded
  const [open, setOpen] = useState(null); // ledger row shown in the dialog
  const monthName = month.split(" ")[0];

  return (
    <SaMain gap={20}>
      <SaHeading
        title="Revenue & fee ledger"
        sub="Dealers pay a platform fee after each delivery; it counts once admin verifies the invoice and handover photo"
        subSize="text-[13px]"
      >
        <div className="flex flex-wrap gap-2">
          <select aria-label="Month" value={month} onChange={(e) => setMonth(e.target.value)} className={`${sselect} !font-medium`}>
            {REVENUE_MONTHS.map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => toast(`${month} fee ledger exported for accounts (CSV + GST summary).`)}
            className={`${sbtn.smGhost} min-h-10 px-3.5`}
          >
            Export for accounts
          </button>
        </div>
      </SaHeading>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] gap-3">
        {REVENUE_TILES.map((t) => (
          <div
            key={t.label}
            className={`flex flex-col gap-1 rounded-[14px] px-5 py-[18px] ${t.tone === "navy" ? "bg-navy text-white" : "bg-white"} ${
              t.tone === "alert" ? "border-2 border-red-200" : ""
            }`}
          >
            <span className={`text-[13px] ${t.tone === "navy" ? "font-semibold text-slate-400" : t.tone === "alert" ? "font-bold text-red-700" : "font-semibold text-slate-600"}`}>
              {t.label}
            </span>
            <b className={`font-display ${t.tone === "navy" ? "text-[30px]" : "text-[26px]"}`}>{t.value}</b>
            <span className={`text-[13px] ${t.tone === "navy" ? "text-slate-300" : "text-slate-600"}`}>{t.note}</span>
          </div>
        ))}
      </div>

      <section aria-label="Revenue streams" className="flex flex-col gap-3 rounded-[14px] bg-white p-4 sm:p-[22px]">
        <h2 className="m-0 text-lg font-bold">Revenue streams</h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-3">
          {REVENUE_STREAMS.map((s) => (
            <div key={s.title} className={`flex flex-col gap-1.5 rounded-xl p-4 ${s.live ? "border-2 border-navy" : "border border-slate-200"}`}>
              <span
                className="self-start rounded-[5px] px-2 py-[3px] text-[11px] font-bold"
                style={s.live ? { background: "#DBEAFE", color: "#1E3A8A" } : { background: "#E2E8F0", color: "#334155" }}
              >
                {s.tag}
              </span>
              <b>{s.title}</b>
              <span className="text-[13px] text-slate-600">{s.note}</span>
            </div>
          ))}
        </div>
      </section>

      <section aria-label="Fee ledger by dealer" className="rounded-[14px] bg-white">
        <h2 className="m-0 px-4 pb-3 pt-5 text-lg font-bold sm:px-6">Fee ledger by dealer · {monthName}</h2>
        <div className="relative overflow-x-auto">
          <table className="w-full min-w-[860px] border-collapse text-sm">
            <thead>
              <tr className="bg-navy text-left text-white">
                <th scope="col" className="px-6 py-3 font-semibold">
                  Dealer
                </th>
                <th scope="col" className="p-3 text-right font-semibold">
                  Cars
                </th>
                <th scope="col" className="p-3 text-right font-semibold">
                  Fees
                </th>
                <th scope="col" className="p-3 text-right font-semibold">
                  GST
                </th>
                <th scope="col" className="p-3 font-semibold">
                  Disputed
                </th>
                <th scope="col" className="p-3 font-semibold">
                  Pending fees
                </th>
                <th scope="col" className="px-6 py-3 font-semibold">
                  <span className="sr-only">Action</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {FEE_LEDGER.map((r, i) => (
                <tr key={r.id} className={`border-t border-slate-200 ${i % 2 ? "bg-slate-50" : ""}`}>
                  <td className="px-6 py-3.5 font-semibold">{r.dealer}</td>
                  <td className="px-3 py-3.5 text-right">{r.cars}</td>
                  <td className="px-3 py-3.5 text-right">{r.fees}</td>
                  <td className="px-3 py-3.5 text-right">{r.gst}</td>
                  <td className="px-3 py-3.5">{r.disputed}</td>
                  <td className="px-3 py-3.5">
                    <span className="rounded-md px-2 py-1 text-xs font-bold" style={{ background: PENDING_TONE[r.pendingTone].bg, color: PENDING_TONE[r.pendingTone].fg }}>
                      {r.pending}
                    </span>
                  </td>
                  <td className="px-6 py-3.5">
                    {r.action === "remind" ? (
                      reminded[r.id] ? (
                        <span className="text-[13px] font-semibold text-blue-900">✓ Reminder sent</span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setReminded((m) => ({ ...m, [r.id]: true }));
                            toast(`Reminder sent to ${r.dealer}: pay the platform fee to close the booking.`);
                          }}
                          className="cursor-pointer border-0 bg-transparent p-0 text-sm font-semibold text-navy underline hover:text-brand-dark"
                        >
                          Remind dealer
                        </button>
                      )
                    ) : (
                      <button
                        type="button"
                        onClick={() => setOpen(r)}
                        className="cursor-pointer border-0 bg-transparent p-0 text-sm font-semibold text-navy underline hover:text-brand-dark"
                      >
                        Open
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Pagination total={FEE_LEDGER_TOTAL} noun="dealers" perPage={10} perPageOptions={[10, 25, 50]} className="mx-4 mt-1 pb-4 sm:mx-6" />
      </section>

      <p className="m-0 text-[13px] text-slate-600">{REVENUE_FOOTNOTE}</p>

      {open && <LedgerDialog row={open} month={month} onClose={() => setOpen(null)} />}
    </SaMain>
  );
}

/* Fee summary of one dealer (opened from "Open" in the ledger). */
function LedgerDialog({ row, month, onClose }) {
  const facts = [
    ["Cars delivered", row.cars],
    ["Fees", row.fees],
    ["GST", row.gst],
    ["Disputed", row.disputed],
    ["Pending fees", row.pending],
  ];
  return (
    <AdminModal label={`${row.dealer} fee ledger`} width={520} onClose={onClose}>
      <header className="flex items-center gap-3 bg-navy px-5 py-4 text-white">
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <b className="font-display text-xl">{row.dealer}</b>
          <span className="text-[13px] text-slate-300">Fee ledger · {month}</span>
        </div>
        <CloseButton onClick={onClose} />
      </header>
      <dl className="m-0 grid grid-cols-[1fr_auto] gap-x-4 gap-y-2.5 overflow-y-auto px-5 py-5 text-sm">
        {facts.map(([dt, dd]) => (
          <div key={dt} className="contents">
            <dt className="text-slate-600">{dt}</dt>
            <dd className="m-0 text-right font-semibold">{dd}</dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-wrap justify-end gap-2 border-t border-slate-200 px-5 py-4">
        <Link href={SUPER.adminDealers} className={`${sbtn.ghost} min-h-10 px-4`}>
          Open in dealer directory
        </Link>
        <button type="button" onClick={onClose} className={`${sbtn.primary} min-h-10 px-4`}>
          Done
        </button>
      </div>
    </AdminModal>
  );
}
