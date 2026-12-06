/*
 * Book with dealer (design screen C4) — reached by "Choose this offer" on the
 * dealer offers page, or "Continue booking" on My requests.
 */

import { PageShell } from "@/app/components/after-login/ui";
import { BookingFlow } from "@/app/components/after-login/booking/BookingFlow";

export const metadata = { title: "Book your car" };

export default function BookingPage() {
  return (
    <PageShell bg="slate" gap={24}>
      <BookingFlow />
    </PageShell>
  );
}
