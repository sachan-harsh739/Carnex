/*
 * Mock data for the Dealer Dashboard (D).
 *
 * API-ready: each export maps to one future endpoint, e.g.
 *   PERIOD_STATS     → GET /api/dealer/stats?period=today|week|month
 *   RIGHT_NOW        → GET /api/dealer/actions
 *   REQUESTS_PER_DAY → GET /api/dealer/requests/daily?days=14
 * The dashboard components only read these shapes, so swapping the source
 * later won't change any UI code.
 */

import { DEALER } from "./routes";

export const DASHBOARD_GREETING = "Good morning, Vikram · Sunday, 22 Nov 2026 · updated 6:10 AM";

/* The Today / This week / This month switch. */
export const PERIODS = [
  { id: "today", label: "Today" },
  { id: "week", label: "This week" },
  { id: "month", label: "This month" },
];

/* Numbers for each period (the "Performance" row). */
export const PERIOD_STATS = {
  today: { cap: "TODAY · 22 NOV", sales: "₹0", salesNote: "No deliveries yet today", req: 5, reqNote: "2 more than yesterday", conf: 1, del: 0, closed: 0, fees: "₹0", conv: "20%" },
  week: { cap: "THIS WEEK · 16 – 22 NOV", sales: "₹43.4 L", salesNote: "3 cars delivered", req: 34, reqNote: "vs 29 last week", conf: 4, del: 3, closed: 3, fees: "₹22,420", conv: "12%" },
  month: { cap: "THIS MONTH · NOVEMBER 2026 (SO FAR)", sales: "₹92.8 L", salesNote: "7 cars delivered · Oct ₹1.41 Cr", req: 64, reqNote: "vs 71 in October", conf: 11, del: 7, closed: 4, fees: "₹33,040", conv: "17%" },
};

/*
 * "RIGHT NOW · NEEDS ACTION" cards.
 * highlight = orange border; noteTone picks the colour of the small note.
 */
export const RIGHT_NOW = [
  { label: "Stock checks waiting", value: "2", note: "First one due in 19h", href: DEALER.bookings, highlight: true, noteTone: "brand" },
  { label: "Awaiting buyer payment", value: "1", note: "Stock confirmed", href: DEALER.bookings, highlight: false, noteTone: "muted" },
  { label: "Deliveries pending", value: "4", note: "Next: 2 Dec · Creta", href: DEALER.bookings, highlight: false, noteTone: "muted" },
  { label: "Platform fees pending", value: "₹3,540", note: "1 delivered car", href: DEALER.bookings, highlight: true, noteTone: "brand" },
  { label: "Close-outs in review", value: "2", note: "1 re-upload asked", href: DEALER.fees, highlight: false, noteTone: "red" },
];

/* Buyer requests per day for the last 14 days (9 Nov → 22 Nov, the last one is today). */
export const REQUESTS_PER_DAY = { firstDay: 9, values: [3, 4, 2, 5, 6, 4, 3, 5, 7, 4, 3, 6, 4, 5] };

/* "Where your bookings are" — open bookings per stage. */
export const PIPELINE = [
  { label: "Stock check", value: 2 },
  { label: "Awaiting payment", value: 1 },
  { label: "Allocation letter", value: 1 },
  { label: "Delivery scheduled", value: 0 },
  { label: "Docs & RTO", value: 0 },
  { label: "Platform fee due", value: 1 },
  { label: "Invoice & photo", value: 1 },
  { label: "Admin review", value: 1 },
];

/* Cars delivered per month (the last one is the current month so far). */
export const MONTHLY_SALES = [
  { short: "Jun", full: "June", cars: 6, value: "₹86.7 L" },
  { short: "Jul", full: "July", cars: 9, value: "₹1.70 Cr" },
  { short: "Aug", full: "August", cars: 12, value: "₹1.17 Cr" },
  { short: "Sep", full: "September", cars: 8, value: "₹88.7 L" },
  { short: "Oct", full: "October", cars: 10, value: "₹1.41 Cr" },
  { short: "Nov", full: "November (so far)", cars: 7, value: "₹92.8 L" },
];

/* The two donut charts. Up to 4 slices each. */
export const SALES_DONUTS = [
  {
    title: "Sales by model",
    sub: "November · cars delivered",
    slices: [
      { label: "Creta", value: 2, color: "#2563EB" },
      { label: "Venue", value: 1, color: "#FF5500" },
      { label: "Exter", value: 1, color: "#0891B2" },
      { label: "Others (Aura, i20, Verna)", value: 3, color: "#CBD5E1" },
    ],
  },
  {
    title: "Sales by body type",
    sub: "November · cars delivered",
    slices: [
      { label: "SUV", value: 4, color: "#2563EB" },
      { label: "Sedan", value: 2, color: "#FF5500" },
      { label: "Hatchback", value: 1, color: "#0891B2" },
    ],
  },
];

/*
 * "To do today" list.
 * tone: "urgent" (orange), "problem" (red) or "info" (grey/blue).
 */
export const TODO = [
  { title: "Confirm stock · Creta SX(O) Turbo DCT", note: "Buyer A•••• M. · CX-24851", due: "Due in 19h", href: DEALER.bookings, tone: "urgent" },
  { title: "Send allocation letter · Creta S(O) 1.5 IVT", note: "BK-10418 · Buyer M•••• T. paid ₹25,000", due: "Due in 14h", href: DEALER.bookings, tone: "urgent" },
  { title: "Pay platform fee · i20 Asta(O) IVT", note: "BK-10350 · ₹3,540 via Razorpay", due: "Delivered 14 Nov", href: DEALER.bookings, tone: "urgent" },
  { title: "Re-upload handover photo · Creta S(O)", note: "BK-10322 · admin asked for a clearer photo", due: "Asked 21 Nov", href: DEALER.bookings, tone: "problem" },
  { title: "December price round opens", note: "Set your December prices 24–30 Nov", due: "Opens in 2 days", href: DEALER.priceRound, tone: "info" },
];

/* Buyer ratings box. breakdown = [stars, number of reviews]. */
export const RATINGS = {
  average: "4.6",
  summary: "38 reviews · reliability 96%",
  breakdown: [
    [5, 26],
    [4, 8],
    [3, 2],
    [2, 1],
    [1, 1],
  ],
};
