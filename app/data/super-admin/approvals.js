/*
 * Changes waiting for a second Super Admin's sign-off.
 *
 * The same list feeds three places:
 *   - the navy "NEEDS YOUR SIGN-OFF" box on the Dashboard (short texts),
 *   - "Waiting for your approval" on the Audit page (long texts),
 *   - the orange count next to "Approvals & audit log" in the sidebar.
 *
 * Later: GET /api/super-admin/approvals and
 *        POST /api/super-admin/approvals/:id { verdict: "approved" | "rejected" }
 */

/** @type {import("./types").Approval[]} */
export const APPROVALS = [
  {
    id: "s1",
    kind: "RULE CHANGE · NOIDA",
    title: "Stock-check deadline 24h → 18h",
    by: "Requested by Ritu · 18 Nov · “most dealers reply within 3h”",
    auditTitle: "Change stock-check deadline 24h → 18h · Noida",
    auditBy: "Requested by Ritu (Super admin) · 18 Nov, 4:12 PM · “Most dealers reply within 3 hours”",
  },
  {
    id: "s2",
    kind: "BREACH WAIVER",
    title: "Waive breach on BK-10301 · Sahil Autoplaza",
    by: "Requested by Kunal · dealer refunded ₹12,000 accessory charge",
    auditTitle: "Waive breach on BK-10301 · Sahil Autoplaza",
    auditBy: "Requested by Kunal (Ops admin) · dealer refunded ₹12,000 accessory charge",
  },
  {
    id: "s3",
    kind: "RULE CHANGE · NOIDA",
    title: "Price round 7 → 5 days",
    by: "Requested by Ritu · applies from the January round",
    auditTitle: "Change price round 7 → 5 days · Noida",
    auditBy: "Requested by Ritu (Super admin) · 21 Nov, 6:05 PM · applies from the January round",
  },
];

/* The id of the price-round request (the Rules page shows a banner for it). */
export const PRICE_ROUND_APPROVAL = "s3";

/* Text + colour shown after deciding. `fg` = on navy, `fgLight` = on white. */
export const APPROVAL_DONE = {
  approved: { label: "✓ Approved · goes live next round", fg: "#93C5FD", fgLight: "#1E3A8A" },
  rejected: { label: "✕ Rejected · requester notified", fg: "#FCA5A5", fgLight: "#B91C1C" },
};
