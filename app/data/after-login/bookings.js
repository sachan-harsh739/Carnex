/*
 * Sample data for "My requests" (unfinished bookings) and "My bookings"
 * (confirmed + delivered). Copied from the design.
 *
 * API-ready: these arrays match what GET /api/requests and GET /api/bookings
 * could return later. The pages just map over them.
 *
 * `action` names (e.g. "booking") are turned into real links by the page,
 * using the AL routes — so the data stays free of URLs.
 */

export const PENDING_REQUESTS = [
  {
    id: "CX-24822",
    pill: "PAYMENT UNDER REVIEW",
    title: "Hyundai Venue SX 1.0 Turbo DCT · Abyss Black",
    meta: "CX-24822 · offer from GrXXXXXD · ₹25,000 paid via Razorpay · held by CARNEX for 24 hours",
    stats: [
      { label: "RELEASED TO DEALER IN", value: "6h 10m" },
      { label: "FREE CANCEL TILL", value: "23 Nov, 9:40 AM" },
    ],
  },
];

export const DRAFT_REQUESTS = [
  {
    id: "draft-exter",
    pill: "OFFER CHOSEN · NOT SENT",
    title: "Hyundai Exter SX(O) AMT · Ranger Khaki",
    meta: "Saved 21 Nov · offer from SaXXXXXA · ₹9,42,600 on-road · send it to the dealer to check stock",
    stats: [
      { label: "OFFER VALID", value: "Till 30 Nov" },
      { label: "SPECIAL OFFER", value: "Free accessories kit" },
    ],
    action: { label: "Continue booking", to: "booking" },
  },
  {
    id: "draft-verna",
    pill: "CAR CHOSEN · NO OFFER YET",
    title: "Hyundai Verna SX(O) 1.5 Turbo DCT",
    meta: "Saved 14 Nov · 5 dealer offers ready, from ₹16,92,300",
    stats: [
      { label: "OFFERS READY", value: "5" },
      { label: "RECOMMENDED", value: "3" },
    ],
    action: { label: "See offers", to: "quotes", car: "verna" },
  },
];

export const CONFIRMED_BOOKINGS = [
  {
    id: "BK-10392",
    pill: "CONFIRMED · DOCUMENTS",
    title: "Hyundai Creta SX(O) 1.5 Turbo DCT · Atlas White",
    meta: "BK-10392 · [Dealership name] · ₹22,71,800 on-road · dealer details unlocked",
    progress: { value: 62, label: "Step 5 of 8 · Next: upload address proof" },
    stats: [
      { label: "DELIVERY", value: "2 Dec 2026" },
      { label: "BOOKING PAID", value: "₹25,000" },
    ],
    highlight: true, // the booking that needs action gets a strong navy border
  },
  {
    id: "BK-10388",
    pill: "CONFIRMED · CAR ALLOCATED",
    title: "Maruti Suzuki Brezza ZXi+ AT · Sizzling Red",
    meta: "BK-10388 · [Dealership name] · ₹14,62,300 on-road · dealer details unlocked",
    progress: { value: 50, label: "Step 4 of 8 · VIN ending 8K30 reserved for you" },
    stats: [
      { label: "DELIVERY", value: "5 Dec 2026" },
      { label: "BOOKING PAID", value: "₹21,000" },
    ],
  },
];

export const DELIVERED_BOOKINGS = [
  {
    id: "BK-10286",
    pill: "DELIVERED",
    title: "Hyundai i20 Asta(O) 1.2 IVT · Fiery Red",
    meta: "BK-10286 · [Dealership name] · ₹10,48,700 on-road · invoice matched your offer · booking closed · dealer chat closed (read-only)",
    progress: { value: 100, label: "Delivered on 14 Nov 2026" },
    stats: [
      { label: "YOU SAVED", value: "₹18,400" },
      { label: "RATING", value: "Not rated yet" },
    ],
  },
];
