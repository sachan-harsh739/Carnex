/*
 * Revenue & fee ledger mock data.
 * Later: GET /api/super-admin/revenue?month=2026-11
 *
 * Note: the design itself shows "[₹]" where rupee amounts will go (the
 * amounts come from the accounts system). We keep those placeholders as-is
 * so the screen matches the design; the API will fill real numbers.
 */

export const REVENUE_MONTHS = ["November 2026", "October 2026"];

/** Summary tiles. tone: "navy" (dark tile) | "alert" (red border) | undefined. @type {import("./types").RevenueTile[]} */
export const REVENUE_TILES = [
  { label: "Cars delivered & verified", value: "31", note: "this month", tone: "navy" },
  { label: "Fees accrued", value: "[₹]", note: "+ 18% GST" },
  { label: "Fees paid by dealers", value: "[₹]", note: "29 of 31 delivered cars" },
  { label: "Fees pending", value: "[₹]", note: "2 cars · close-out on hold", tone: "alert" },
  { label: "Booking amounts held now", value: "[₹]", note: "in 24h refund window · Razorpay" },
];

/* "Revenue streams" cards. live = the dark-bordered card. */
export const REVENUE_STREAMS = [
  { tag: "LIVE", title: "Dealer platform fee", note: "Per delivered car · ₹3,000 / ₹4,000 / ₹5,000 + GST", live: true },
  { tag: "PHASE 2", title: "Loan referrals", note: "Needs agreements with lenders under RBI digital lending rules" },
  { tag: "PHASE 2", title: "Insurance referrals", note: "Via IRDAI-registered partner" },
  { tag: "LATER", title: "Dealer tools subscription", note: "Analytics only — never buys ranking" },
];

/** Fee ledger rows. pendingTone: "due" (red) | "ok" (blue). action: "remind" | "open". @type {import("./types").LedgerRow[]} */
export const FEE_LEDGER = [
  { id: "hindon", dealer: "Hindon Motor", cars: 3, fees: "[₹]", gst: "[₹]", disputed: "—", pending: "1 car · fee due", pendingTone: "due", action: "remind" },
  { id: "sahil", dealer: "Sahil Autoplaza", cars: 8, fees: "[₹]", gst: "[₹]", disputed: "1 line", pending: "None", pendingTone: "ok", action: "open" },
  { id: "grace", dealer: "Grace Autoworld", cars: 6, fees: "[₹]", gst: "[₹]", disputed: "—", pending: "None", pendingTone: "ok", action: "open" },
  { id: "krishna", dealer: "Krishna Auto Station", cars: 0, fees: "—", gst: "—", disputed: "—", pending: "2 cars · no new offers", pendingTone: "due", action: "open" },
];
export const FEE_LEDGER_TOTAL = 42; // dealers in the ledger (for pagination)

export const REVENUE_FOOTNOTE =
  "Fee amounts are set in Platform rules & settings and need a second Super Admin to change. Waiving a fee or closing a booking without the fee also needs a second approver.";
