/*
 * Email preview: payment invoice — sent right after the booking amount is
 * paid. Linked from "Download invoice" on the Payment success screen.
 */

import Link from "next/link";
import { DemoButton } from "@/app/components/after-login/DemoButton";
import { EmailFrame, EmailRows } from "@/app/components/after-login/emails/EmailFrame";
import { AL } from "@/app/data/after-login/routes";
import { USER } from "@/app/data/after-login/user";

export const metadata = { title: "Email · Payment invoice" };

const INVOICE_INFO = [
  { label: "INVOICE NO.", value: "CNX-INV-2026-001842" },
  { label: "DATE & TIME", value: "14 Nov 2026, 11:40 AM" },
  { label: "BILLED TO", value: USER.shortName, sub: `${USER.email} · ${USER.city} ${USER.pincode}` },
  { label: "ISSUED BY", value: "[CARNEX legal entity name]", sub: "PAN [—] · GSTIN [add once registered]" },
];

export default function InvoiceEmailPage() {
  return (
    <EmailFrame
      label="PAYMENT INVOICE"
      meta={[
        ["From", "CARNEX <payments@carnex.in>"],
        ["To", USER.email],
        ["Subject", "Payment received · ₹25,000 · Invoice CNX-INV-2026-001842"],
        ["Attachment", "CNX-INV-2026-001842.pdf"],
      ]}
      footer={
        <>
          <b className="text-navy">This is a computer-generated invoice and does not require a signature.</b>
          <br />
          Questions about this payment? Reply to this email or visit Help on carnex.in.
        </>
      }
    >
      <div className="flex flex-col gap-1.5">
        <span className="self-start rounded-full bg-blue-100 px-2.5 py-1 text-xs font-bold text-blue-900">✓ PAYMENT SUCCESSFUL</span>
        <h1 className="m-0 font-display text-[28px] font-bold">₹25,000 received</h1>
        <span className="text-sm text-slate-600">Thanks, {USER.firstName}. Your booking amount for the Hyundai Creta is paid.</span>
      </div>

      <div className="grid gap-3.5 rounded-xl bg-slate-100 px-[18px] py-4 text-[13px] sm:grid-cols-2">
        {INVOICE_INFO.map((i) => (
          <div key={i.label} className="flex min-w-0 flex-col gap-0.5">
            <span className="text-[11px] font-bold tracking-[1px] text-slate-600">{i.label}</span>
            <b className="break-words">{i.value}</b>
            {i.sub && <span className="break-words text-slate-600">{i.sub}</span>}
          </div>
        ))}
      </div>

      <table className="w-full border-collapse">
        <thead>
          <tr className="text-left text-[11px] tracking-[1px] text-slate-600">
            <th scope="col" className="border-b border-slate-200 py-2">DESCRIPTION</th>
            <th scope="col" className="border-b border-slate-200 py-2 text-right">AMOUNT</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="py-3 pr-3 text-sm">
              <b>Booking advance</b>
              <br />
              <span className="text-xs text-slate-600">
                Hyundai Creta SX(O) 1.5 Turbo DCT · Atlas White · BK-10392
                <br />
                Offer from HiXXXXXR · adjusted against your final car invoice
              </span>
            </td>
            <td className="py-3 text-right align-top text-sm font-semibold">₹25,000.00</td>
          </tr>
          <tr className="border-t-2 border-navy">
            <td className="py-3 font-bold">Total paid</td>
            <td className="py-3 text-right font-display text-xl font-bold">₹25,000.00</td>
          </tr>
        </tbody>
      </table>
      <span className="text-xs text-slate-600">
        Amount in words: Rupees Twenty-Five Thousand only. GST on the car is charged by the dealership on its tax invoice at delivery.
      </span>

      <EmailRows
        pad="py-[9px]"
        rows={[
          ["Payment method", "UPI via Razorpay"],
          ["Razorpay payment ID", "pay_PK7x2LmQ9a"],
          ["Status", "Paid"],
          ["Balance at delivery", "₹22,46,800"],
          ["Free cancellation till", "15 Nov 2026, 11:40 AM", true],
        ]}
      />

      <div className="flex flex-wrap gap-2.5">
        <DemoButton
          message="The invoice PDF needs the backend — preview only."
          className="flex min-h-[46px] cursor-pointer items-center rounded-[10px] border-0 bg-brand px-5 text-[15px] font-bold text-navy hover:bg-[#ff6a1f]"
        >
          Download invoice (PDF)
        </DemoButton>
        <Link
          href={AL.tracking}
          className="flex min-h-[46px] items-center rounded-[10px] border border-navy px-5 text-[15px] font-semibold text-navy no-underline hover:bg-slate-50 hover:text-navy"
        >
          Track booking
        </Link>
      </div>
      <p className="m-0 text-[13px] leading-normal text-slate-600">Next: your dealer sends the allocation letter with photos of your car within 24 hours.</p>
    </EmailFrame>
  );
}
