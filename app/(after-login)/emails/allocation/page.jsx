/*
 * Email preview: "Your car is allocated" — sent when the dealer issues the
 * allocation letter. Linked from the Allocation letter page.
 * Lives outside (with-header) because emails don't show the site header.
 */

import Link from "next/link";
import { CarArt } from "@/app/components/CarArt";
import { EmailFrame, EmailRows } from "@/app/components/after-login/emails/EmailFrame";
import { AL } from "@/app/data/after-login/routes";
import { USER } from "@/app/data/after-login/user";
import { ALLOCATION, ALLOCATION_ANGLES } from "@/app/data/after-login/allocation";

export const metadata = { title: "Email · Car allocated" };

export default function AllocationEmailPage() {
  return (
    <EmailFrame
      label="ALLOCATION LETTER"
      meta={[
        ["From", "CARNEX <bookings@carnex.in>"],
        ["To", USER.email],
        ["Subject", "Your Creta is allocated · VIN ending 4F21 · BK-10392"],
      ]}
      footer="You’re receiving this because you booked a car on CARNEX. Need help? Reply to this email or visit Help on carnex.in."
    >
      <h1 className="m-0 font-display text-[26px] font-bold">Your car is allocated, {USER.firstName}</h1>
      <p className="m-0 text-[15px] leading-relaxed text-slate-700">
        Your dealer has reserved this exact car for booking <b>{ALLOCATION.booking}</b>. Here it is, photographed at the dealer yard from 5 angles.
      </p>
      <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
        {ALLOCATION_ANGLES.map((a) => (
          <div key={a.view}>
            <div className="overflow-hidden rounded-lg bg-slate-100 px-0.5 pt-1">
              <CarArt shape="suv" view={a.view} color={ALLOCATION.carColor} bg="#F1F5F9" />
            </div>
            <div className="pt-1 text-center text-[11px] text-slate-600">{a.label}</div>
          </div>
        ))}
      </div>
      <EmailRows
        rows={[
          ["Car", "Hyundai Creta SX(O) 1.5 Turbo DCT"],
          ["Colour", "Atlas White"],
          ["VIN / chassis no.", "MALC381CLPM104F21"],
          ["Engine no.", "G4LH PM 734911"],
          ["Expected delivery", "2 Dec 2026"],
          ["Letter no.", "AL-10392 · issued 15 Nov, 10:42 AM"],
        ]}
      />
      <Link
        href={AL.allocationLetter}
        className="flex min-h-12 items-center self-start rounded-[10px] bg-brand px-6 text-[15px] font-bold text-navy no-underline hover:bg-[#ff6a1f] hover:text-navy"
      >
        View allocation letter on CARNEX
      </Link>
      <p className="m-0 text-[13px] leading-normal text-slate-600">
        The full letter, with the dealer’s digital signature, is also on your CARNEX dashboard under Bookings. At delivery, check the VIN and engine number on the car match
        this letter.
      </p>
    </EmailFrame>
  );
}
