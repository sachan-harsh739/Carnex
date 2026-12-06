/*
 * Audit log mock data.
 * Later: GET /api/super-admin/audit?filter=all|offers|overrides|settings&page=1&perPage=25
 */

/* Filter options. `match` decides which sample rows each filter keeps. */
export const AUDIT_FILTERS = [
  { id: "all", label: "All actions" },
  { id: "offers", label: "Offer views", match: ["offer."] },
  { id: "overrides", label: "Overrides", match: ["round.", "booking."] },
  { id: "settings", label: "Settings", match: ["settings.", "consent."] },
];

/** @type {import("./types").AuditEntry[]} */
export const AUDIT_LOG = [
  { t: "18 Nov 20:02", actor: "Kunal · Ops", action: "offer.viewed", entity: "OF-DEC-B-0412", detail: "Held-offer review, IP 103.x.x.12" },
  { t: "18 Nov 19:41", actor: "System", action: "round.closed", entity: "Dec 2026 · Noida", detail: "11 dealers · 64 variants priced · ranking v2 snapshot" },
  { t: "18 Nov 16:12", actor: "Ritu · Super", action: "settings.change_requested", entity: "Noida rules", detail: "stock_check_hours 24 → 18" },
  { t: "18 Nov 11:30", actor: "Hindon Motor", action: "booking.confirmed", entity: "BK-10392", detail: "Confirmed in 9h 04m" },
  { t: "17 Nov 18:55", actor: "Rohit Khanna · Customer", action: "consent.granted", entity: "SHARE_WITH_DEALERS", detail: "Notice v3" },
];
export const AUDIT_TOTAL = 2418; // all entries (for pagination)
