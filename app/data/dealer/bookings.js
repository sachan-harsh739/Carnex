/*
 * Mock data for Buyer bookings (D1): stock checks, the 9-step booking
 * tracker, allocation letters and buyer chats.
 *
 * API-ready:
 *   STOCK_CHECKS     → GET  /api/dealer/stock-checks
 *   TRACKED_BOOKINGS → GET  /api/dealer/bookings
 *   CHAT_MESSAGES    → GET  /api/dealer/chats/:id/messages
 *   confirm / decline → POST /api/dealer/stock-checks/:id/{confirm|decline}
 *   allocation letter → POST /api/dealer/bookings/:id/allocation-letter
 *   pay platform fee  → (Razorpay checkout — not built yet)
 */

/** @type {Record<string, import("./types").StockCheck>} */
export const STOCK_CHECKS = {
  p1: { id: "p1", car: "Creta SX(O) 1.5 Turbo DCT · Abyss Black", shape: "suv", color: "#0F172A", buyer: "Buyer A•••• M.", req: "CX-24851", price: "₹22,71,800", book: 25000, at: "22 Nov, 1:05 AM", due: "23 NOV, 1:05 AM", left: "19H 40M", del: "6 Dec", vins: ["VIN …7C02 · Bay A · 7", "VIN …7C19 · in transit"] },
  p2: { id: "p2", car: "Creta E 1.5 MT · Titan Grey", shape: "suv", color: "#64748B", buyer: "Buyer N•••• G.", req: "CX-24856", price: "₹12,58,400", book: 25000, at: "22 Nov, 3:10 AM", due: "23 NOV, 3:10 AM", left: "21H 45M", del: "1 Dec", vins: ["VIN …2K88 · Bay B · 2"] },
};

/* Stock checks waiting when the page opens (ids from STOCK_CHECKS). */
export const INITIAL_PENDING = ["p1", "p2"];

/** @type {import("./types").TrackedBooking[]} */
export const TRACKED_BOOKINGS = [
  { id: "t0", car: "Creta SX(O) 1.5 Turbo DCT · Atlas White", shape: "suv", color: "#F8FAFC", buyer: "Rohit K.", bk: "BK-10392", price: "₹22,71,800", book: 25000, stage: 4, del: "2 Dec", seg: "suv" },
  { id: "t6", car: "Creta S(O) 1.5 IVT · Fiery Red", shape: "suv", color: "#B91C1C", buyer: "Buyer M•••• T.", bk: "BK-10418", price: "₹17,74,800", book: 25000, stage: 2, del: "9 Dec", seg: "suv" },
  { id: "t1", car: "Venue S(O) 1.2 MT · Abyss Black", shape: "suv", color: "#0F172A", buyer: "Buyer P•••• S.", bk: "CX-24840", price: "₹11,34,500", book: 21000, stage: 1, del: "8 Dec", seg: "suv" },
  { id: "t2", car: "i20 Asta(O) IVT · Fiery Red", shape: "hatch", color: "#B91C1C", buyer: "Kavita R.", bk: "BK-10350", price: "₹10,48,700", book: 20000, stage: 6, del: "14 Nov", seg: "hatch" },
  { id: "t3", car: "Creta S(O) 1.5 IVT · Ranger Khaki", shape: "suv", color: "#7C7A5A", buyer: "Mohit G.", bk: "BK-10322", price: "₹16,92,300", book: 25000, stage: 7, del: "9 Nov", seg: "suv", inv: true, photo: false, rejected: "Handover photo is blurry and the customer’s face isn’t visible. Please upload a clear photo with the customer and the car." },
  { id: "t4", car: "Venue SX 1.0 Turbo DCT · Typhoon Silver", shape: "suv", color: "#CBD5E1", buyer: "Sneha T.", bk: "BK-10307", price: "₹13,41,900", book: 21000, stage: 8, del: "4 Nov", seg: "suv", inv: true, photo: true },
  { id: "t5", car: "Aura SX 1.2 MT · Polar White", shape: "sedan", color: "#F8FAFC", buyer: "Deepak J.", bk: "BK-10291", price: "₹8,61,200", book: 15000, stage: 9, del: "1 Nov", seg: "sedan", inv: true, photo: true, closedOn: "3 Nov" },
];

/* Bookings closed earlier this month that aren't in the list above (added to "Closed this month"). */
export const EARLIER_CLOSED_THIS_MONTH = 3;

/* Platform fee per segment: [amount with GST, explanation]. */
export const PLATFORM_FEES = {
  suv: ["₹5,900", "₹5,000 + 18% GST · SUV segment"],
  sedan: ["₹4,720", "₹4,000 + 18% GST · Sedan segment"],
  hatch: ["₹3,540", "₹3,000 + 18% GST · Hatchback segment"],
};

/* The 9 tracker steps, in order. A booking's `stage` = index of its current step. */
export const BOOKING_STEPS = ["STOCK", "PAYMENT", "ALLOCATION LETTER", "DELIVERY DATE", "DOCS & RTO", "DELIVERED", "PLATFORM FEE", "INVOICE & PHOTO", "ADMIN VERIFIED"];

/* "Next: …" pill text for each stage. */
export const NEXT_ACTIONS = ["Waiting for payment", "Waiting for buyer payment", "Send allocation letter", "Confirm delivery date", "Docs & registration", "Mark delivered", "Pay platform fee", "Upload invoice & photo", "Admin verification"];

/* Chat history per booking / stock check id. */
/** @type {Record<string, import("./types").ChatMessage[]>} */
export const CHAT_MESSAGES = {
  p1: [
    { who: "buyer", text: "Hi, is Abyss Black available for delivery before 6 Dec?", at: "1:12 AM" },
    { who: "me", text: "Checking the yard now — will confirm stock within the hour.", at: "1:20 AM" },
    { who: "me", text: "For a better deal call me on 98765 43210 or visit our showroom at Sector 63 plot 14", at: "1:21 AM" },
    { who: "buyer", text: "Does the price include floor mats?", at: "1:25 AM" },
  ],
  p2: [{ who: "buyer", text: "Is Titan Grey in stock or in transit?", at: "3:14 AM" }],
  t1: [
    { who: "buyer", text: "Stock confirmed? I will pay the booking amount today.", at: "9:15 AM" },
    { who: "me", text: "Yes, VIN is reserved for you. You can pay on CARNEX now.", at: "9:22 AM" },
  ],
  t0: [
    { who: "buyer", text: "Can I come for the delivery on Saturday?", at: "Yesterday" },
    { who: "me", text: "Sure, call me on 98110 22334 and I will book a 11 AM slot.", at: "Yesterday" },
  ],
  t2: [{ who: "buyer", text: "Thanks, the car is lovely!", at: "14 Nov" }],
  t3: [{ who: "me", text: "RC will reach you by courier this week.", at: "12 Nov" }],
  t4: [{ who: "buyer", text: "Got the invoice copy, thanks.", at: "5 Nov" }],
  t5: [
    { who: "buyer", text: "All documents received. Thank you!", at: "2 Nov" },
    { who: "me", text: "Happy driving!", at: "2 Nov" },
  ],
};

/* Policy flags already logged against this dealer (out of 3). */
export const INITIAL_FLAGS = 1;

/* One-tap replies above the chat input. */
export const QUICK_REPLIES = ["In stock, VIN reserved", "Delivery date confirmed", "Allocation letter sent"];

/* The 5 photo angles needed for an allocation letter. */
export const ALLOCATION_ANGLES = [
  { key: "front", label: "Front" },
  { key: "front34", label: "Front 3/4" },
  { key: "left", label: "Side + VIN" },
  { key: "rear34", label: "Rear 3/4" },
  { key: "rear", label: "Rear" },
];

/* Photos already uploaded per booking when the page opens. */
export const INITIAL_PHOTOS = { t0: { front: true, front34: true } };

export const MANUFACTURED_OPTIONS = ["October 2026", "September 2026", "November 2026"];
