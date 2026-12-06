/*
 * Allocation letter — the dealer's letter confirming which exact car (VIN,
 * engine number, 5 photos) is reserved for booking BK-10392.
 * Opened from My bookings, the tracker, and notifications.
 */

import { BackLink, PageShell, PageTitle } from "@/app/components/after-login/ui";
import { AllocationLetterView } from "@/app/components/after-login/allocation/AllocationLetterView";
import { AL } from "@/app/data/after-login/routes";

export const metadata = { title: "Allocation letter" };

export default function AllocationLetterPage() {
  return (
    <PageShell bg="white" width={1100} gap={20}>
      <div className="flex flex-col gap-1.5">
        <BackLink href={AL.myBookings}>Back to bookings</BackLink>
        <PageTitle title="Allocation letter" size={32} sub="Your dealer sends this within 24 hours of your booking payment — on your dashboard and by email." />
      </div>
      <AllocationLetterView />
    </PageShell>
  );
}
