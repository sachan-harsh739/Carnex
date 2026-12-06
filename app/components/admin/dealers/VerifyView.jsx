"use client";

/*
 * Dealer verification (A2) — /admin/dealers/verify.
 *
 *   Left:  "Waiting for verification" list (pick a dealer).
 *   Right: application facts, automatic checks, the five uploaded documents
 *          (Verify / Reject / Undo, or open a full preview), staff accounts,
 *          and the approve bar ("✓ Verify dealer" unlocks when all 5 are verified).
 *   Modal: document preview with "Match with application" checks.
 */

import Link from "next/link";
import { useState } from "react";
import { useToast } from "@/app/components/AppProviders";
import { AdminMain, PersonIcon, abtn } from "@/app/components/admin/ui";
import { AdminModal, CloseButton } from "@/app/components/admin/Drawer";
import { ADMIN, AUTO_CHECKS, PENDING_DEALERS } from "@/app/data/admin";
import { buildDocRows, docSummary, matchChecks } from "./docs";

export function VerifyView() {
  const toast = useToast();
  const [cur, setCur] = useState(PENDING_DEALERS[0].id);
  const [view, setView] = useState(null); // document key open in the preview modal
  const [docs, setDocs] = useState(() => Object.fromEntries(PENDING_DEALERS.map((p) => [p.id, { ...p.docs }])));
  const [approved, setApproved] = useState({});
  const [changes, setChanges] = useState({});

  const d = PENDING_DEALERS.find((p) => p.id === cur);
  const isApproved = !!approved[cur];
  const rows = buildDocRows(d, docs[cur], false).map((r) => (isApproved ? { ...r, canAct: false, canUndo: false } : r));
  const { done, left, anyBad } = docSummary(rows, docs[cur]);
  const setDoc = (k, v) => setDocs((s) => ({ ...s, [cur]: { ...s[cur], [k]: v } }));
  const vdoc = rows.find((r) => r.k === view);

  const list = PENDING_DEALERS.map((p) => {
    const n = Object.values(docs[p.id]).filter((v) => v === "ok").length;
    const ap = !!approved[p.id];
    return {
      ...p,
      note: ap ? "✓ Verified" : changes[p.id] ? "Changes requested" : `${n} of 5 docs verified`,
      noteFg: ap ? "#1E3A8A" : changes[p.id] ? "#991B1B" : "#475569",
    };
  });
  const pendingCount = list.filter((l) => l.note !== "✓ Verified").length;

  const stLabel = isApproved ? "Verified" : changes[cur] ? "Changes requested" : "Pending verification";
  const apBd = left === 0 && !isApproved ? "#FF5500" : isApproved ? "#BFDBFE" : "#E2E8F0";
  const apNote = isApproved
    ? "This dealer is verified. It starts as “New on CARNEX” with limits for its first 5 bookings."
    : anyBad
      ? "Some documents are rejected or missing — the dealer has been asked to re-upload. Verify all 5 to approve."
      : "Verify all 5 documents to approve. Approval lets this showroom list offers in the next monthly price round.";

  const facts = [
    { l: "LEGAL NAME", v: d.legal },
    { l: "GSTIN · PAN", v: `${d.gstin} · ${d.pan}` },
    { l: "OWNER", v: d.owner },
    { l: "DEALER GROUP", v: d.group },
    { l: "SERVICE AREA", v: d.area },
    { l: "BRAND", v: d.brand },
  ];

  return (
    <AdminMain gap={20} className="!flex-row flex-wrap items-start">
      {/* Pending list */}
      <section aria-label="Pending dealers" className="flex w-full flex-col gap-2 rounded-[14px] bg-white p-4 md:w-auto md:flex-[1_1_260px]">
        <h2 className="m-0 mb-1 text-[15px] font-bold">Waiting for verification ({pendingCount})</h2>
        {list.map((l) => {
          const on = l.id === cur;
          return (
            <button
              key={l.id}
              type="button"
              aria-current={on}
              onClick={() => {
                setCur(l.id);
                setView(null);
              }}
              className="flex cursor-pointer items-center gap-2.5 rounded-[10px] border px-3.5 py-3 text-left text-navy hover:border-slate-400"
              style={{ borderColor: on ? "#0B192C" : "#E2E8F0", background: on ? "#F1F5F9" : "#FFFFFF" }}
            >
              <span aria-hidden="true" className="flex size-9 flex-none items-center justify-center rounded-full bg-slate-200">
                <PersonIcon size={20} />
              </span>
              <span className="flex flex-col gap-0.5">
                <b className="text-sm">{l.name}</b>
                <span className="text-xs font-semibold" style={{ color: l.noteFg }}>
                  {l.note}
                </span>
              </span>
            </button>
          );
        })}
        <Link href={ADMIN.dealers} className="mt-1.5 text-[13px] font-semibold text-navy hover:text-brand-dark">
          ← All dealers
        </Link>
      </section>

      <div className="flex min-w-0 flex-[999_1_640px] flex-col gap-4">
        {/* Application summary */}
        <section className="flex flex-col gap-3.5 rounded-[14px] bg-white px-4 py-5 sm:px-[22px]">
          <div className="flex flex-wrap items-start justify-between gap-2.5">
            <div className="flex min-w-0 flex-col gap-1">
              <h1 className="m-0 font-display text-[26px] font-bold leading-tight">{d.name}</h1>
              <span className="text-sm text-slate-600">
                {d.kind} · applied {d.applied}
              </span>
              <span className="text-[13px] text-slate-600">{d.addr}</span>
            </div>
            <span className="rounded-full px-3 py-1.5 text-xs font-bold" style={{ background: isApproved ? "#DBEAFE" : "#FFF7ED", color: isApproved ? "#1E3A8A" : "#9A3412" }}>
              {stLabel}
            </span>
          </div>
          <dl className="m-0 grid grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] gap-3">
            {facts.map((f) => (
              <div key={f.l} className="flex min-w-0 flex-col gap-[3px]">
                <dt className="text-[11px] font-bold tracking-[1px] text-slate-600">{f.l}</dt>
                <dd className="m-0 break-words text-sm font-semibold">{f.v}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap gap-2">
            {AUTO_CHECKS.map((t) => (
              <span key={t} className="rounded-lg bg-blue-100 px-2.5 py-1.5 text-xs font-semibold text-blue-900">
                {t}
              </span>
            ))}
          </div>
        </section>

        {/* Documents */}
        <section className="flex flex-col gap-3 rounded-[14px] bg-white px-4 py-5 sm:px-[22px]">
          <div className="flex items-baseline justify-between gap-2.5">
            <h2 className="m-0 text-lg font-bold">Uploaded documents</h2>
            <span className="text-[13px] text-slate-600">
              {done} of {rows.length} verified
            </span>
          </div>
          {rows.map((x) => {
            const open = () => !x.missing && setView(x.k);
            return (
              <div key={x.k} className="flex flex-wrap items-center gap-3 rounded-xl border px-3.5 py-3" style={{ borderColor: x.bd, background: x.bg }}>
                <button
                  type="button"
                  onClick={open}
                  aria-label={`Open ${x.label}`}
                  className="flex h-[54px] w-11 flex-none cursor-pointer items-center justify-center rounded-md border border-slate-300 bg-white text-[10px] font-bold text-red-700"
                >
                  PDF
                </button>
                <div className="flex min-w-0 flex-[1_1_220px] flex-col gap-0.5">
                  <b className="text-sm">{x.label}</b>
                  <button type="button" onClick={open} className="cursor-pointer self-start border-0 bg-transparent p-0 text-[13px] font-semibold text-navy underline">
                    {x.missing ? "No file yet" : x.file}
                  </button>
                  <span className="text-xs text-slate-600">{x.check}</span>
                </div>
                <span className="rounded-full px-2.5 py-1 text-xs font-bold" style={{ background: x.sBg, color: x.sFg }}>
                  {x.status}
                </span>
                {x.canAct && (
                  <span className="flex gap-1.5">
                    <button type="button" onClick={() => setDoc(x.k, "ok")} className={`${abtn.navy} min-h-[38px] rounded-lg px-3.5 !text-[13px] !font-semibold`}>
                      Verify
                    </button>
                    <button type="button" onClick={() => setDoc(x.k, "rejected")} className={`${abtn.danger} min-h-[38px] rounded-lg px-3 !text-[13px]`}>
                      Reject
                    </button>
                  </span>
                )}
                {x.canUndo && (
                  <button
                    type="button"
                    onClick={() => setDoc(x.k, "review")}
                    className="min-h-[34px] cursor-pointer rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-semibold text-slate-600 hover:border-navy"
                  >
                    Undo
                  </button>
                )}
              </div>
            );
          })}
        </section>

        {/* Staff */}
        <section className="flex flex-col gap-2.5 rounded-[14px] bg-white px-4 py-[18px] sm:px-[22px]">
          <h2 className="m-0 text-[17px] font-bold">Staff accounts ({d.staff.length})</h2>
          <div className="flex flex-wrap gap-2">
            {d.staff.map((t) => (
              <span key={t} className="rounded-lg bg-slate-100 px-2.5 py-1.5 text-[13px]">
                {t}
              </span>
            ))}
          </div>
          <span className="text-xs text-slate-600">Staff phone numbers are blocked from creating customer accounts, so rivals can’t see each other’s offers.</span>
        </section>

        {/* Approve bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[14px] border-2 bg-white px-4 py-4 sm:px-[22px]" style={{ borderColor: apBd }}>
          <span className="flex-[1_1_320px] text-[13px] text-slate-600">{apNote}</span>
          {left === 0 && !isApproved && (
            <button
              type="button"
              onClick={() => {
                setApproved((s) => ({ ...s, [cur]: true }));
                toast(`${d.name} verified by Kunal.`);
              }}
              className={`${abtn.primary} min-h-[46px] px-5`}
            >
              ✓ Verify dealer
            </button>
          )}
          {left > 0 && !isApproved && (
            <span className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setChanges((s) => ({ ...s, [cur]: true }));
                  toast(`Changes requested from ${d.name}.`);
                }}
                className={`${abtn.ghost} min-h-[46px] px-4`}
              >
                Request changes
              </button>
              <span className="inline-flex min-h-[46px] items-center rounded-[10px] bg-slate-200 px-4 text-sm font-bold text-slate-500">
                Verify dealer ({left} doc left)
              </span>
            </span>
          )}
          {isApproved && (
            <span className="rounded-[10px] bg-blue-100 px-3.5 py-2.5 text-sm font-bold text-blue-900">✓ Verified by Kunal · can list offers in the next price round</span>
          )}
        </div>
      </div>

      {vdoc && (
        <AdminModal label={vdoc.label} onClose={() => setView(null)}>
          <header className="flex items-center gap-3 border-b border-slate-200 px-5 py-4">
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
              <b className="text-base">{vdoc.label}</b>
              <span className="text-xs text-slate-600">
                {vdoc.file} · uploaded {d.applied}
              </span>
            </div>
            <CloseButton dark={false} onClick={() => setView(null)} />
          </header>
          <div className="flex flex-1 flex-wrap overflow-auto">
            <div className="flex min-w-0 flex-[3_1_420px] justify-center bg-slate-200 p-5">
              <div className="flex w-full max-w-[420px] flex-col gap-3 bg-white px-[30px] py-7 font-serif shadow-[0_4px_16px_rgba(0,0,0,0.12)]">
                <b className="text-center text-base tracking-[1px]">{vdoc.title}</b>
                <span className="h-px bg-slate-300" />
                {vdoc.lines.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-2.5 text-[13px]">
                    <span className="text-slate-600">{k}</span>
                    <b className="text-right">{v}</b>
                  </div>
                ))}
                <span className="mt-2.5 self-end text-[11px] italic text-slate-400">Preview of uploaded file</span>
              </div>
            </div>
            <div className="flex min-w-0 flex-[2_1_260px] flex-col gap-2.5 px-5 py-[18px]">
              <b className="text-sm">Match with application</b>
              {matchChecks(d, vdoc).map((m) => (
                <div key={m.t} className="rounded-lg px-2.5 py-2 text-[13px] font-semibold" style={{ background: m.c[0], color: m.c[1] }}>
                  {m.t}
                </div>
              ))}
              {vdoc.canAct ? (
                <div className="mt-auto flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setDoc(vdoc.k, "ok");
                      setView(null);
                    }}
                    className={`${abtn.navy} min-h-11 flex-1`}
                  >
                    Verify document
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDoc(vdoc.k, "rejected");
                      setView(null);
                    }}
                    className={`${abtn.danger} min-h-11 px-3.5`}
                  >
                    Reject
                  </button>
                </div>
              ) : (
                <span className="mt-auto pt-2 text-[13px] font-bold" style={{ color: vdoc.sFg }}>
                  {vdoc.status}
                </span>
              )}
            </div>
          </div>
        </AdminModal>
      )}
    </AdminMain>
  );
}
