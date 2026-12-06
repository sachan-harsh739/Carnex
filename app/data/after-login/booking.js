/*
 * Data for the booking flow: Book with dealer (C4) → Payment (C4b) → Tracking (C5).
 *
 * PAYMENT MODES: CARNEX can run in two ways (chosen by the Super Admin):
 *   "direct" – the buyer pays the dealership directly (trial mode)
 *   "hold"   – CARNEX holds the booking amount for 24 hours, then releases it
 * The screens show different wording for each mode, so all texts live here.
 *
 * API-ready: the booking (GET /api/bookings/:id) would include the mode,
 * the offer lines and the stock-check state used by these pages.
 */

export const BOOKING_AMOUNT = 25000;
export const DEALER_MASK = "HiXXXXXR"; // dealer name stays hidden until 24h after payment

export const PAYMENT_MODE_OPTIONS = [
  { id: "direct", label: "Direct to dealer (trial)" },
  { id: "hold", label: "CARNEX holds 24h" },
];

/* Read a ?mode= value safely (anything unknown falls back to "direct"). */
export function safeMode(value) {
  return value === "hold" ? "hold" : "direct";
}

export const MODE_TEXT = {
  direct: {
    // Booking page
    paidTo: "HiXXXXXR · dealership account",
    paidSub: "Verified by CARNEX · receipt from the dealership",
    rule1: "You pay the dealership directly. CARNEX never holds your money.",
    rule2: "Cancel within 24 hours of paying for a full refund from the dealership within 7 working days — we track it for you.",
    rule3: "After 24 hours, the cancellation terms in your offer apply.",
    // Payment page
    payNote: "Goes straight to the dealership’s verified account",
    how: "You’ll pay the dealership through its Razorpay secure checkout — choose UPI, card, net banking or wallet there. CARNEX never touches this money.",
    payPaidTo: "HiXXXXXR · dealership’s verified account",
    agree:
      "I understand my booking amount goes straight to the dealership. I can cancel within 24 hours of paying for a full refund from the dealer within 7 working days; after that the cancellation terms in the offer apply.",
    foot: "Secured by Razorpay · paid straight to the dealer",
    doneTitle: "₹25,000 paid to the dealer",
    doneText: "Razorpay ref pay_PK7x2LmQ9a · receipt from the dealership within 24 hours. Cancel before 15 Nov, 11:40 AM for a full refund from the dealer.",
  },
  hold: {
    paidTo: "CARNEX (held for 24 hours)",
    paidSub: "Released to HiXXXXXR after your 24-hour refund window",
    rule1: "You pay CARNEX. We hold your booking amount for 24 hours, then release it to the dealership.",
    rule2: "Cancel within 24 hours of paying for a full refund to your original payment method.",
    rule3: "After 24 hours the amount goes to the dealer and is non-refundable.",
    payNote: "Held by CARNEX for 24 hours, then sent to the dealer",
    how: "You’ll pay CARNEX through Razorpay’s secure checkout — choose UPI, card, net banking or wallet there. CARNEX never sees your card or bank details.",
    payPaidTo: "CARNEX · held for 24 hours",
    agree:
      "I understand CARNEX holds my booking amount for 24 hours. I can cancel for a full refund within 24 hours of paying; after that it’s released to the dealer and is non-refundable.",
    foot: "Secured by Razorpay · held by CARNEX for 24 hours",
    doneTitle: "₹25,000 paid · held by CARNEX",
    doneText: "Razorpay ref pay_PK7x2LmQ9a. Full refund if you cancel before 15 Nov, 11:40 AM; after that it’s released to the dealer and non-refundable.",
  },
};

/* "Your chosen offer" summary on the Booking page sidebar. */
export const OFFER_SUMMARY = {
  car: "Creta SX(O) 1.5 Turbo DCT · Atlas White",
  lines: [
    { label: "Ex-showroom", amount: "₹20,19,900" },
    { label: "Discounts & benefits", amount: "− ₹62,000" },
    { label: "RTO & road tax", amount: "₹2,24,600" },
    { label: "Insurance", amount: "₹79,800" },
    { label: "Accessories", amount: "₹9,500" },
  ],
  total: "₹22,71,800",
};

/* Price parts (in rupees) for the Payment page breakdown. */
export const PRICE = { ex: 2019900, disc: 42000, oem: 20000, rto: 224600, ins: 79800, acc: 9500 };
export const ON_ROAD = PRICE.ex - PRICE.disc - PRICE.oem + PRICE.rto + PRICE.ins + PRICE.acc; // ₹22,71,800

/* Coupons shown under "Available for you". `min` = minimum on-road price. */
export const COUPONS = [
  { code: "CARNEX5000", title: "₹5,000 off your on-road price", note: "CARNEX cashback · paid at delivery", value: 5000 },
  { code: "FIRSTCAR", title: "₹3,000 off accessories", note: "First car on CARNEX", value: 3000 },
  { code: "NOV2500", title: "₹2,500 off November bookings", note: "On-road above ₹15 L", value: 2500, min: 1500000 },
  { code: "DIWALI10", title: "₹10,000 off", note: "Expired on 5 Nov", value: 10000, expired: true },
];

/* ---------- Tracking (C5) ---------- */

/*
 * The 8 steps of booking BK-10392.
 * state: "done" (navy tick), "current" (orange dot), "todo" (empty circle).
 * `link: "allocation"` adds a "View allocation letter" link to that step.
 */
export const TRACKING_STEPS = [
  { title: "Offer chosen", text: "13 Nov · ₹22,71,800 on-road", state: "done" },
  { title: "Dealer confirmed stock", text: "13 Nov · Atlas White in stock, 2 Dec delivery · confirmed in 3 hours", state: "done" },
  { title: "Booking amount paid", text: "14 Nov · ₹25,000 via Razorpay · held by CARNEX, released to the dealer on 15 Nov", state: "done" },
  { title: "Car allocated", text: "15 Nov · Atlas White · VIN ending 4F21 · ", state: "done", link: "allocation" },
  { title: "Documents & KYC", text: "The dealer needs these for registration.", state: "current", docs: [{ t: "✓ Aadhaar" }, { t: "✓ PAN" }, { t: "Address proof pending", pending: true }] },
  { title: "Registration & number plate", text: "Updated by the dealer", state: "todo" },
  { title: "Home delivery", text: "Expected 2 Dec 2026", state: "todo" },
  {
    title: "Booking closed & rate dealer",
    text: "The dealer uploads your invoice and a handover photo; CARNEX checks them against your offer, then closes the booking",
    state: "todo",
  },
];

export const TRACKING_CHAT_SEED = [
  { me: false, text: "Your VIN is reserved. Allocation letter sent — please check your dashboard.", at: "15 Nov, 10:42 AM" },
  { me: true, text: "Thanks! Which documents should I keep ready for registration?", at: "15 Nov, 11:05 AM" },
  { me: false, text: "Aadhaar, PAN and address proof. Upload them in your booking page.", at: "15 Nov, 11:12 AM" },
];

export const DELIVERY_CHECKLIST = [
  "Variant and colour match your offer",
  "Invoice matches every offer line",
  "No new charges or forced accessories",
  "Insurance is your choice, not a condition",
  "Check odometer, paint and spare tyre",
];
