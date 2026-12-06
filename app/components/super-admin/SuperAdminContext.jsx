"use client";

/*
 * SuperAdminContext — small shared state for the whole /super-admin section.
 *
 * Why: the same approvals appear on the Dashboard, on the Audit page and as
 * the orange count in the sidebar. Approving on one page must update the
 * others, so the decisions live here (above all pages, inside the layout).
 * The "City" picker in the top bar is shared the same way.
 *
 * Frontend only: nothing is saved. Later, `decide()` becomes
 *   POST /api/super-admin/approvals/:id  { verdict }
 * and the initial list comes from GET /api/super-admin/approvals.
 */

import { createContext, useContext, useMemo, useState } from "react";
import { APPROVALS } from "@/app/data/super-admin/approvals";
import { CITY_OPTIONS } from "@/app/data/super-admin/user";

const Ctx = createContext(null);

export function SuperAdminProvider({ children }) {
  // { [approvalId]: "approved" | "rejected" } — missing = still waiting.
  const [decisions, setDecisions] = useState({});
  const [city, setCity] = useState(CITY_OPTIONS[0]);

  const value = useMemo(
    () => ({
      approvals: APPROVALS,
      decisions,
      pendingCount: APPROVALS.filter((a) => !decisions[a.id]).length,
      decide: (id, verdict) => setDecisions((d) => ({ ...d, [id]: verdict })),
      city,
      setCity,
    }),
    [decisions, city]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

/* Read the shared Super Admin state from any page inside /super-admin. */
export function useSuperAdmin() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useSuperAdmin must be used inside <SuperAdminProvider>");
  return v;
}
