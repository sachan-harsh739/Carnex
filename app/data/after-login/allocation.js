/*
 * Allocation letter data for booking BK-10392 (used by the Allocation letter
 * page and the allocation email preview).
 * API-ready: GET /api/bookings/BK-10392/allocation-letter.
 */

export const ALLOCATION = {
  id: "AL-10392",
  booking: "BK-10392",
  issued: "Issued 15 Nov 2026, 10:42 AM",
  sentWithin: "Sent within 23h 02m of payment",
  carColor: "#F8FAFC", // Atlas White — colour used for the 5 angle drawings
  fields: [
    { label: "MODEL & VARIANT", value: "Hyundai Creta SX(O) 1.5 Turbo DCT" },
    { label: "COLOUR", value: "Atlas White" },
    { label: "VIN / CHASSIS NO.", value: "MALC381CLPM104F21" },
    { label: "ENGINE NO.", value: "G4LH PM 734911" },
    { label: "MANUFACTURED", value: "October 2026" },
    { label: "EXPECTED DELIVERY", value: "2 Dec 2026" },
    { label: "ISSUED BY", value: "[Dealership name]" },
    { label: "ON-ROAD PRICE (LOCKED)", value: "₹22,71,800" },
  ],
  tiles: [
    { label: "BOOKING AMOUNT PAID", value: "₹25,000 · 14 Nov" },
    { label: "BALANCE AT DELIVERY", value: "₹22,46,800" },
    { label: "SENT TO", value: "Dashboard · rohit.k@email.com" },
  ],
};

/* The 5 photo angles every allocation letter must include. */
export const ALLOCATION_ANGLES = [
  { view: "front", label: "Front" },
  { view: "front34", label: "Front 3/4" },
  { view: "left", label: "Side" },
  { view: "rear34", label: "Rear 3/4" },
  { view: "rear", label: "Rear" },
];
