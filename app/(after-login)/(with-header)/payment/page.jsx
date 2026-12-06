/*
 * Payment (design screen C4b) — price breakdown, coupons and the pay button.
 * Reached from "Continue to payment →" on the Booking page.
 *
 * `searchParams` is a Promise in this Next.js version, so we await it to
 * read ?mode=direct|hold and hand it to the client component.
 */

import { PageShell } from "@/app/components/after-login/ui";
import { PaymentReview } from "@/app/components/after-login/booking/PaymentReview";
import { safeMode } from "@/app/data/after-login/booking";

export const metadata = { title: "Review & pay" };

export default async function PaymentPage({ searchParams }) {
  const { mode } = await searchParams;
  return (
    <PageShell bg="white" width={1180} gap={20}>
      <PaymentReview initialMode={safeMode(mode)} />
    </PageShell>
  );
}
