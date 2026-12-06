"use client";

/*
 * "Approvals & audit log".
 *
 *   - Waiting for your approval: Approve / Reject each change (shared with
 *     the Dashboard and the sidebar count). A decided row shows the result.
 *   - Link card to the Permissions page.
 *   - Audit log table with an action filter, "Export CSV" and pagination.
 *
 * Frontend only: the table shows the mock sample; later the filter and page
 * become query parameters of GET /api/super-admin/audit.
 */

import Link from "next/link";
import { useState } from "react";
import { useToast } from "@/app/components/AppProviders";
import { APPROVAL_DONE, AUDIT_FILTERS, AUDIT_LOG, AUDIT_TOTAL, SUPER } from "@/app/data/super-admin";
import { useSuperAdmin } from "../SuperAdminContext";
import { Pagination, SaHeading, SaMain, sbtn, sselect } from "../ui";

export function AuditView() {
  const toast = useToast();
  const { approvals, decisions, decide, pendingCount } = useSuperAdmin();
  const [filter, setFilter] = useState("all");

  const f = AUDIT_FILTERS.find((x) => x.id === filter);
  const rows = f.match ? AUDIT_LOG.filter((r) => f.match.some((m) => r.action.startsWith(m))) : AUDIT_LOG;

  return (
    <SaMain gap={20}>
      <SaHeading title="Approvals & audit log" />

      <section aria-label="Waiting for your approval" className="flex flex-col gap-3 rounded-[14px] bg-white p-4 sm:p-[22px]">
        <h2 className="m-0 text-lg font-bold">Waiting for your approval ({pendingCount})</h2>
        {approvals.map((a) => {
          const d = decisions[a.id];
          return (
            <div key={a.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 px-4 py-3.5">
              <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-0.5">
                <b>{a.auditTitle}</b>
                <span className="text-[13px] text-slate-600">{a.auditBy}</span>
              </div>
              {!d ? (
                <div className="flex gap-2">
                  <button type="button" onClick={() => decide(a.id, "approved")} className={`${sbtn.smPrimary} min-h-10 px-4`}>
                    Approve
                  </button>
                  <button type="button" onClick={() => decide(a.id, "rejected")} className={`${sbtn.smGhost} min-h-10 px-4`}>
                    Reject
                  </button>
                </div>
              ) : (
                <span role="status" className="text-[13px] font-bold" style={{ color: APPROVAL_DONE[d].fgLight }}>
                  {APPROVAL_DONE[d].label}
                </span>
              )}
            </div>
          );
        })}
        {pendingCount === 0 && <span className="text-[13px] text-slate-600">Nothing else is waiting for you. New requests show up here.</span>}
      </section>

      <Link
        href={SUPER.permissions}
        className="flex flex-wrap items-center justify-between gap-3 rounded-[14px] bg-white px-4 py-4 text-navy no-underline hover:text-navy sm:px-[22px] [&:hover_.go]:text-brand-dark"
      >
        <span className="flex flex-col gap-0.5">
          <b className="text-base">Roles &amp; permissions moved</b>
          <span className="text-[13px] text-slate-600">Edit who can see and do what on the new Permissions page.</span>
        </span>
        <span className="go font-bold">Open Permissions →</span>
      </Link>

      <section aria-label="Audit log" className="rounded-[14px] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-2.5 px-4 pb-3 pt-5 sm:px-6">
          <h2 className="m-0 text-lg font-bold">Audit log</h2>
          <div className="flex flex-wrap gap-2">
            <select aria-label="Filter by action" value={filter} onChange={(e) => setFilter(e.target.value)} className={`${sselect} !font-medium`}>
              {AUDIT_FILTERS.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.label}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => toast("Audit log export started — the CSV will be emailed to you. This export is itself logged.")}
              className={`${sbtn.smGhost} min-h-10 px-3.5`}
            >
              Export CSV
            </button>
          </div>
        </div>
        <div className="relative overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-sm">
            <thead>
              <tr className="bg-slate-100 text-left">
                <th scope="col" className="px-6 py-3">
                  Time
                </th>
                <th scope="col" className="p-3">
                  Actor
                </th>
                <th scope="col" className="p-3">
                  Action
                </th>
                <th scope="col" className="p-3">
                  Entity
                </th>
                <th scope="col" className="px-6 py-3">
                  Detail
                </th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {rows.map((r) => (
                <tr key={r.t + r.action} className="border-t border-slate-200">
                  <td className="px-6 py-3 text-slate-600">{r.t}</td>
                  <td className="p-3">{r.actor}</td>
                  <td className="p-3">{r.action}</td>
                  <td className="p-3">{r.entity}</td>
                  <td className="px-6 py-3 text-slate-600">{r.detail}</td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr className="border-t border-slate-200">
                  <td colSpan={5} className="px-6 py-5 text-slate-600">
                    No entries for this filter on this page.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <Pagination total={AUDIT_TOTAL} noun="audit entries" perPage={25} perPageOptions={[10, 25, 50]} className="mx-4 mt-1 pb-4 sm:mx-6" />
      </section>
    </SaMain>
  );
}
