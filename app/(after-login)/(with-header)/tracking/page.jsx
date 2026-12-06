/*
 * Booking tracker (design screen C5) — reached from "Track booking" on
 * My bookings, after payment, and from notifications.
 */

import { PageShell } from "@/app/components/after-login/ui";
import { BookingTracker } from "@/app/components/after-login/tracking/BookingTracker";

export const metadata = { title: "Track booking" };

export default function TrackingPage() {
  return (
    <PageShell bg="slate" gap={24}>
      <BookingTracker />
    </PageShell>
  );
}
