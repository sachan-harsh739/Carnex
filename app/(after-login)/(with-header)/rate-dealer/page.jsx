/*
 * Rate your dealer — opened from a delivered booking on My bookings.
 */

import { BackLink, PageShell, PageTitle } from "@/app/components/after-login/ui";
import { RateDealerForm } from "@/app/components/after-login/rate/RateDealerForm";
import { AL } from "@/app/data/after-login/routes";

export const metadata = { title: "Rate your dealer" };

export default function RateDealerPage() {
  return (
    <PageShell bg="white" width={1100} gap={20}>
      <div className="flex flex-col gap-1.5">
        <BackLink href={AL.myBookings}>Back to bookings</BackLink>
        <PageTitle title="Rate your dealer" size={32} sub="Your rating helps other buyers choose — and it counts in which dealers CARNEX recommends." />
      </div>
      <RateDealerForm />
    </PageShell>
  );
}
