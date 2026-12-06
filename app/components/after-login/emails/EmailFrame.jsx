/*
 * EmailFrame — the grey "inbox" look shared by the email previews:
 * a From / To / Subject card, then the white email with a navy CARNEX
 * header and a grey footer.
 *
 * These pages show what CARNEX's automatic emails look like. In production
 * the same content would be sent as an HTML email by the backend.
 */

import Link from "next/link";
import { Wordmark } from "@/app/components/Logo";
import { AL } from "@/app/data/after-login/routes";

export function EmailFrame({ meta, label, footer, children }) {
  return (
    <div className="min-h-screen bg-slate-200 text-navy">
      <div className="mx-auto flex w-full max-w-[720px] flex-col gap-3.5 p-3 sm:p-6">
        <Link href={AL.myBookings} className="self-start text-sm font-semibold text-slate-700 no-underline hover:text-brand-dark">
          ← Back to CARNEX · My bookings
        </Link>
        <div className="flex flex-col gap-1 break-words rounded-xl bg-white px-[18px] py-3.5 text-[13px] text-slate-600">
          {meta.map(([k, v]) => (
            <span key={k}>
              <b className="text-navy">{k}:</b> {v}
            </span>
          ))}
        </div>
        <div className="overflow-hidden rounded-xl bg-white">
          <div className="flex items-center justify-between gap-3 bg-navy px-5 py-[22px] sm:px-7">
            <Wordmark className="text-2xl tracking-[1px]" />
            <span className="text-xs tracking-[1px] text-slate-300">{label}</span>
          </div>
          <div className="flex flex-col gap-[18px] p-5 sm:p-7">{children}</div>
          <div className="bg-slate-100 px-5 py-4 text-xs leading-normal text-slate-600 sm:px-7">{footer}</div>
        </div>
      </div>
    </div>
  );
}

/* Two-column label / value table used inside the emails. */
export function EmailRows({ rows, pad = "py-2" }) {
  return (
    <table role="presentation" className="w-full border-collapse border-t border-slate-200 text-sm">
      <tbody>
        {rows.map(([k, v, bold]) => (
          <tr key={k}>
            <td className={`${pad} pr-3 text-slate-600`}>{k}</td>
            <td className={`${pad} text-right ${bold ? "font-bold" : "font-semibold"}`}>{v}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
