/*
 * Mock data for "Bookings, payments & refunds" (A5).
 * Later: GET /admin/bookings, /admin/close-outs, /admin/refunds.
 */

/** Pipeline tiles across the top. `count: "closeOut"` / `"closed"` are worked out live. */
export const BOOKING_PIPELINE = [
  { label: "STOCK CHECK", count: 4, note: "dealer confirms within 24h", edge: "#CBD5E1" },
  { label: "AWAITING PAYMENT", count: 3, note: "stock confirmed", edge: "#CBD5E1" },
  { label: "IN 24H HOLD", count: 1, note: "CARNEX holds · refundable", edge: "#FF5500" },
  { label: "ALLOCATION → DELIVERY", count: 4, note: "letter, docs, handover", edge: "#1E3A8A" },
  { label: "CLOSE-OUT CHECK", count: "closeOut", note: "fee + invoice + photo", edge: "#0B192C" },
  { label: "CLOSED", count: "closed", note: "this month", edge: "#1E3A8A" },
  { label: "REFUND DUE", count: 2, note: "1 overdue", edge: "#B91C1C", noteFg: "#B91C1C" },
];

/** Bookings already closed this month before today's checks. */
export const CLOSED_THIS_MONTH = 9;

/** @type {import("./types").CloseOut[]} */
export const CLOSE_OUTS = [
  {
    id: "BK-10307", car: "Venue SX 1.0 Turbo DCT", buyer: "Sneha Tandon", dealer: "Hyundai dealer · Noida Sec 63", del: "4 Nov", sub: "21 Nov, 7:40 PM",
    fee: "₹5,900", feeRef: "pay_10307QX", inv: "INV-10307.pdf", invAmt: "₹13,41,900", quote: "₹13,41,900", photo: "handover-10307.jpg",
    checks: [
      { t: "✓ Fee received", ok: true },
      { t: "✓ Invoice = offer", ok: true },
      { t: "✓ VIN matches allocation letter", ok: true },
      { t: "✓ Buyer name matches", ok: true },
    ],
  },
  {
    id: "BK-10298", car: "Creta SX 1.5 IVT", buyer: "Rahul Verma", dealer: "Hyundai dealer · Noida Sec 18", del: "2 Nov", sub: "20 Nov, 11:15 AM",
    fee: "₹5,900", feeRef: "pay_10298QX", inv: "INV-10298.pdf", invAmt: "₹18,22,400", quote: "₹18,07,400", photo: "handover-10298.jpg",
    checks: [
      { t: "✓ Fee received", ok: true },
      { t: "✗ Invoice ₹15,000 above offer", ok: false },
      { t: "✓ VIN matches allocation letter", ok: true },
      { t: "✓ Buyer name matches", ok: true },
    ],
  },
];

/** Reasons the admin can pick before "Ask dealer to re-upload". */
export const REUPLOAD_REASONS = [
  "Photo unclear / customer not visible",
  "Invoice amount doesn’t match offer",
  "VIN on invoice doesn’t match allocation letter",
  "Wrong buyer name on invoice",
];

/**
 * Refund tracker rows.
 * actions: buttons shown on the right ({label, style: "navy"|"ghost"}).
 */
export const REFUNDS = [
  {
    id: "BK-10402", reason: "Buyer cancelled within 24h", amount: 25000, dealer: "Grace Autoworld", due: "26 Nov", late: false,
    razorpay: "rfnd_Q8x… · processing", razorpayBold: true,
    actions: [{ label: "Track refund", style: "ghost" }],
  },
  {
    id: "BK-10288", reason: "Dealer couldn’t deliver after release", amount: 21000, dealer: "Sahil Autoplaza", due: "16 Nov · 2 days late", late: true,
    razorpay: "Dealer to return · then refund", razorpayBold: false,
    actions: [
      { label: "Escalate", style: "navy" },
      { label: "Offset vs fees", style: "ghost" },
    ],
  },
];
export const REFUNDS_TOTAL = 18;

/** Options in the "All bookings" filter. */
export const BOOKING_FILTERS = ["All states", "Stock check", "Awaiting payment", "In 24h hold", "In progress", "Close-out check", "Closed", "Cancelled"];

/** State pill colours: [background, text]. */
export const BOOKING_STATE_TONES = {
  grey: ["#E2E8F0", "#334155"],
  peach: ["#FFF7ED", "#9A3412"],
  red: ["#FEF2F2", "#991B1B"],
  blue: ["#DBEAFE", "#1E3A8A"],
};

/** @type {import("./types").BookingRow[]} */
export const BOOKINGS = [
  { id: "CX-24840", idNote: "request · booking ID after payment", buyer: "Priya Saxena", dealer: "Hindon Motor", car: "Venue S(O) 1.2 MT", book: 21000, payment: "Not paid yet", state: "Stock confirmed · awaiting payment", stateTone: "grey", filter: "Awaiting payment", delivery: "8 Dec" },
  { id: "BK-10392", buyer: "Rohit Khanna", dealer: "Hindon Motor", car: "Creta SX(O) Turbo DCT", book: 25000, payment: "Razorpay · released to dealer", state: "Documents & KYC · address proof pending", stateTone: "peach", filter: "In progress", delivery: "2 Dec" },
  { id: "BK-10418", buyer: "Manish Tyagi", dealer: "Hindon Motor", car: "Creta S(O) 1.5 IVT", book: 25000, payment: "Razorpay · in 24h hold", state: "Allocation letter due · 14h", stateTone: "peach", filter: "In 24h hold", delivery: "9 Dec" },
  { id: "BK-10377", buyer: "Arjun Pillai", dealer: "Hindon Motor", car: "Venue SX Turbo", book: 21000, payment: "Razorpay · released", state: "Registration · 9 days late", stateTone: "red", filter: "In progress", delivery: "16 Nov → ?" },
  { id: "BK-10350", buyer: "Kavita Rastogi", dealer: "Hindon Motor", car: "i20 Asta(O) IVT", book: 20000, payment: "Razorpay · released", state: "Delivered · platform fee due", stateTone: "peach", filter: "In progress", delivery: "14 Nov" },
  { id: "BK-10307", buyer: "Sneha Tandon", dealer: "Hindon Motor", car: "Venue SX 1.0 Turbo DCT", book: 21000, payment: "Razorpay · released", state: "Close-out check", stateTone: "blue", filter: "Close-out check", delivery: "4 Nov" },
];
export const BOOKINGS_TOTAL = 312;
