"use client";

/*
 * DealerDocsDrawer — "Verify documents" panel on the Dealer directory.
 *
 * Shows the five uploaded documents of a new dealer. Click a file to open a
 * preview + "Match with application" checks inline, then Verify or Reject.
 * When all five are verified, "✓ Verify dealer" unlocks.
 */

import { useState } from "react";
import { PersonIcon, abtn } from "@/app/components/admin/ui";
import { AdminDrawer, DrawerHeader } from "@/app/components/admin/Drawer";
import { buildDocRows, docSummary, matchChecks } from "./docs";

export function DealerDocsDrawer({ dealer: d, addrSub, docs, approved, asked, onDoc, onApprove, onAsk, onClose }) {
  const [prev, setPrev] = useState(null); // which document preview is open

  const rows = buildDocRows(d, docs, approved);
  const { done, left, anyBad } = docSummary(rows, docs);
  const stLabel = approved ? "Verified" : asked ? "Changes requested" : "Pending verification";
  const note = approved
    ? "Verified. The dealer’s waiting page now unlocks the dashboard; they start as “New on CARNEX”."
    : anyBad
      ? "Some documents are rejected or missing — the dealer sees “Re-upload needed” on their waiting page."
      : "Verify all 5 documents to unlock this dealer’s dashboard.";

  return (
    <AdminDrawer label={`${d.name} documents`} onClose={onClose}>
      <DrawerHeader
        avatar={<PersonIcon size={28} color="#FF8A4C" />}
        title={d.name}
        lines={[`${d.legal} · ${d.brand} · applied ${d.applied}`, d.addr]}
        right={
          <span
            className="hidden rounded-full px-2.5 py-[5px] text-xs font-bold sm:inline"
            style={{ background: approved ? "#DBEAFE" : "#FFF7ED", color: approved ? "#1E3A8A" : "#9A3412" }}
          >
            {stLabel}
          </span>
        }
        onClose={onClose}
      />

      <div className="grid grid-cols-1 gap-2.5 border-b border-slate-200 px-4 py-3.5 sm:grid-cols-3 sm:px-[22px]">
        {[
          { l: "GSTIN", v: d.gstin },
          { l: "OWNER", v: d.owner },
          { l: "SERVICE AREA", v: addrSub || d.area },
        ].map((k) => (
          <div key={k.l} className="flex min-w-0 flex-col gap-0.5 rounded-[10px] bg-slate-50 px-3 py-2.5">
            <span className="text-[11px] font-bold tracking-[1px] text-slate-600">{k.l}</span>
            <b className="break-words text-sm">{k.v}</b>
          </div>
        ))}
      </div>

      <div className="flex flex-1 flex-col gap-2.5 overflow-y-auto px-4 py-3.5 sm:px-[22px]">
        <div className="flex items-baseline justify-between">
          <h2 className="m-0 text-[17px] font-bold">Uploaded documents</h2>
          <span className="text-[13px] text-slate-600">{done} of 5 verified</span>
        </div>
        {rows.map((x) => {
          const open = prev === x.k && !x.missing;
          const toggle = () => setPrev((p) => (p === x.k ? null : x.k));
          return (
            <div key={x.k} className="flex flex-col gap-2.5 rounded-xl border px-3.5 py-3" style={{ borderColor: x.bd, background: x.bg }}>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={toggle}
                  aria-label={`Preview ${x.label}`}
                  className="h-[50px] w-10 flex-none cursor-pointer rounded-md border border-slate-300 bg-white text-[9px] font-bold text-red-700"
                >
                  {x.ext}
                </button>
                <div className="flex min-w-0 flex-[1_1_200px] flex-col gap-0.5">
                  <b className="text-sm">{x.label}</b>
                  <button type="button" onClick={toggle} className="cursor-pointer self-start border-0 bg-transparent p-0 text-[13px] font-semibold text-navy underline">
                    {x.missing ? "No file uploaded yet" : `${x.file} · preview`}
                  </button>
                </div>
                <span className="rounded-full px-2.5 py-1 text-xs font-bold" style={{ background: x.sBg, color: x.sFg }}>
                  {x.status}
                </span>
                {x.canAct && (
                  <span className="flex gap-1.5">
                    <button type="button" onClick={() => onDoc(x.k, "ok")} className={`${abtn.navy} min-h-9 rounded-lg px-3 !text-[13px] !font-semibold`}>
                      Verify
                    </button>
                    <button type="button" onClick={() => onDoc(x.k, "rejected")} className={`${abtn.danger} min-h-9 rounded-lg px-2.5 !text-[13px]`}>
                      Reject
                    </button>
                  </span>
                )}
              </div>
              {open && (
                <div className="flex flex-wrap gap-3.5 rounded-[10px] bg-slate-100 p-3">
                  <div className="flex min-w-0 flex-[1_1_260px] flex-col gap-2 bg-white px-[18px] py-4 font-serif shadow-[0_2px_8px_rgba(0,0,0,0.08)]">
                    <b className="text-center text-[13px] tracking-[1px]">{x.title}</b>
                    <span className="h-px bg-slate-300" />
                    {x.lines.map(([k, v]) => (
                      <div key={k} className="flex justify-between gap-2.5 text-xs">
                        <span className="text-slate-600">{k}</span>
                        <b className="text-right">{v}</b>
                      </div>
                    ))}
                  </div>
                  <div className="flex min-w-0 flex-[1_1_200px] flex-col gap-1.5">
                    <b className="text-[13px]">Match with application</b>
                    {matchChecks(d, x, true).map((m) => (
                      <span key={m.t} className="rounded-md px-2 py-1.5 text-xs font-semibold" style={{ background: m.c[0], color: m.c[1] }}>
                        {m.t}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-slate-200 px-4 pb-[18px] pt-3.5 sm:px-[22px]">
        <span className="flex-[1_1_280px] text-[13px] text-slate-600">{note}</span>
        {left === 0 && !approved && (
          <button type="button" onClick={onApprove} className={`${abtn.primary} min-h-[46px] px-5`}>
            ✓ Verify dealer
          </button>
        )}
        {left > 0 && !approved && (
          <span className="flex flex-wrap gap-2">
            <button type="button" onClick={onAsk} className={`${abtn.ghost} min-h-[46px] px-3.5`}>
              Request changes
            </button>
            <span className="inline-flex min-h-[46px] items-center rounded-[10px] bg-slate-200 px-4 text-sm font-bold text-slate-500">Verify dealer ({left} left)</span>
          </span>
        )}
        {approved && <span className="rounded-[10px] bg-blue-100 px-3.5 py-2.5 text-sm font-bold text-blue-900">✓ Verified · dealer dashboard unlocked</span>}
      </div>
    </AdminDrawer>
  );
}
