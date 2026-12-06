/*
 * My requests (design screen C1) — bookings the buyer started but hasn't finished.
 *   • Pending bookings: paid, waiting for CARNEX / the dealer.
 *   • Draft bookings: saved halfway; the buyer can continue or discard.
 *
 * Server component: the page itself has no state. Only the "Discard" buttons
 * are interactive, so they live in a tiny client component (DraftActions).
 */

import Link from "next/link";
import { Plus } from "lucide-react";
import { PageShell, PageTitle, RequestCard, SectionHeading, btn } from "@/app/components/after-login/ui";
import { DraftRequests } from "@/app/components/after-login/requests/DraftRequests";
import { AL } from "@/app/data/after-login/routes";
import { PENDING_REQUESTS } from "@/app/data/after-login/bookings";

export const metadata = { title: "My requests" };

export default function MyRequestsPage() {
  return (
    <PageShell bg="slate">
      <PageTitle
        title="My requests"
        sub={
          <>
            Bookings you’ve started but not finished. Confirmed bookings move to{" "}
            <Link href={AL.myBookings} className="font-semibold">
              Bookings
            </Link>
            .
          </>
        }
        action={
          <Link href={AL.home} className={`${btn.primary} min-h-[52px] px-6 text-base`}>
            <Plus className="size-[18px]" strokeWidth={2.6} aria-hidden="true" />
            Find a car
          </Link>
        }
      />

      <SectionHeading title="Pending bookings" count={PENDING_REQUESTS.length} note="Waiting on the dealer — you don’t need to do anything yet" />
      {PENDING_REQUESTS.map((r) => (
        <RequestCard
          key={r.id}
          pill={r.pill}
          pillTone="blue"
          title={r.title}
          meta={r.meta}
          stats={r.stats}
          variant="plain"
          actions={
            <Link href={AL.booking} className={btn.navy}>
              View booking
            </Link>
          }
        />
      ))}

      {/* Drafts can be discarded, so this part needs client-side state. */}
      <DraftRequests />
    </PageShell>
  );
}
