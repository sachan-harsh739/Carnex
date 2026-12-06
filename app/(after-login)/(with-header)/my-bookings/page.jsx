/*
 * My bookings — confirmed bookings (dealer confirmed stock, payment verified)
 * and delivered ones. Each card links to the next useful page:
 *   confirmed → Allocation letter / Track booking, delivered → Rate dealer.
 *
 * Server component: nothing on this page changes after it loads.
 */

import Link from "next/link";
import { PageShell, PageTitle, RequestCard, SectionHeading, btn } from "@/app/components/after-login/ui";
import { AL } from "@/app/data/after-login/routes";
import { CONFIRMED_BOOKINGS, DELIVERED_BOOKINGS } from "@/app/data/after-login/bookings";

export const metadata = { title: "My bookings" };

export default function MyBookingsPage() {
  return (
    <PageShell bg="white">
      <PageTitle
        title="My bookings"
        sub={
          <>
            Confirmed bookings — the dealer has confirmed stock and your booking amount is verified. Unfinished ones are in{" "}
            <Link href={AL.myRequests} className="font-semibold">
              My requests
            </Link>
            .
          </>
        }
      />

      <SectionHeading title="Confirmed" count={CONFIRMED_BOOKINGS.length} note="On the way to you" />
      {CONFIRMED_BOOKINGS.map((b) => (
        <RequestCard
          key={b.id}
          pill={b.pill}
          pillTone="blue"
          title={b.title}
          meta={b.meta}
          progress={b.progress}
          stats={b.stats}
          statSize={20}
          variant={b.highlight ? "strong" : "plain"}
          actions={
            <>
              <Link href={AL.allocationLetter} className={`${btn.outline} px-4`}>
                Allocation letter
              </Link>
              <Link href={AL.tracking} className={btn.navy}>
                Track booking
              </Link>
            </>
          }
        />
      ))}

      <SectionHeading title="Delivered" count={DELIVERED_BOOKINGS.length} className="mt-2.5" />
      {DELIVERED_BOOKINGS.map((b) => (
        <RequestCard
          key={b.id}
          pill={b.pill}
          pillTone="grey"
          title={b.title}
          meta={b.meta}
          progress={b.progress}
          stats={b.stats}
          statSize={20}
          actions={
            <Link href={AL.rateDealer} className={btn.outline}>
              Rate dealer
            </Link>
          }
        />
      ))}
    </PageShell>
  );
}
