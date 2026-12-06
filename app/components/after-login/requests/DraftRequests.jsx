"use client";

/*
 * DraftRequests — the "Draft bookings" list on My requests.
 *
 * Client component because "Discard" removes a draft from the list.
 * State: `drafts` starts as the sample data; discarding filters one out.
 * API-ready: later, "Discard" would call DELETE /api/requests/:id first.
 */

import Link from "next/link";
import { useState } from "react";
import { RequestCard, SectionHeading, btn } from "../ui";
import { AL } from "@/app/data/after-login/routes";
import { DRAFT_REQUESTS } from "@/app/data/after-login/bookings";

/* Turn the data's `action.to` name into a real page address. */
function actionHref(action) {
  return action.to === "quotes" ? AL.quotes(action.car) : AL.booking;
}

export function DraftRequests() {
  const [drafts, setDrafts] = useState(DRAFT_REQUESTS);

  return (
    <>
      <SectionHeading title="Draft bookings" count={drafts.length} note="Pick up where you left off — offers stay fixed till 30 Nov" />
      {drafts.length === 0 && (
        <p className="m-0 rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-600">
          No drafts. <Link href={AL.home} className="font-semibold">Find a car</Link> to start a new booking.
        </p>
      )}
      {drafts.map((d) => (
        <RequestCard
          key={d.id}
          pill={d.pill}
          pillTone="grey"
          title={d.title}
          meta={d.meta}
          stats={d.stats}
          variant="dashed"
          actions={
            <>
              <Link href={actionHref(d.action)} className={btn.primary}>
                {d.action.label}
              </Link>
              <button type="button" onClick={() => setDrafts((cur) => cur.filter((x) => x.id !== d.id))} className={`${btn.ghost} px-4`}>
                Discard
              </button>
            </>
          }
        />
      ))}
    </>
  );
}
