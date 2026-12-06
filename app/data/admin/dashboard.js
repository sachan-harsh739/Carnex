/*
 * Mock data for the Admin Dashboard (A1).
 * Later: GET /admin/dashboard?period=month returns the same shapes.
 */

import { ADMIN } from "./routes";

export const DASHBOARD_GREETING = "Good morning, Kunal · Sunday, 22 Nov 2026 · Noida · updated 12:20 PM";

/** Period switch (Today / This week / This month). */
export const PERIODS = [
  { id: "today", label: "Today" },
  { id: "week", label: "This week" },
  { id: "month", label: "This month" },
];

/** @type {Record<string, import("./types").PeriodStats>} */
export const PERIOD_STATS = {
  today: { cap: "TODAY · 22 NOV", gmv: "₹45.4 L", gmvNote: "2 cars delivered today", chosen: 11, booked: 3, del: 2, fees: "₹11,800", save: "₹9,200", ot: "100%" },
  week: { cap: "THIS WEEK · 16 – 22 NOV", gmv: "₹4.31 Cr", gmvNote: "28 cars delivered", chosen: 64, booked: 34, del: 28, fees: "₹1.51 L", save: "₹10,100", ot: "93%" },
  month: { cap: "THIS MONTH · NOVEMBER 2026 (SO FAR)", gmv: "₹14.2 Cr", gmvNote: "96 cars · Oct ₹19.8 Cr", chosen: 210, booked: 118, del: 96, fees: "₹5.12 L", save: "₹10,650", ot: "92%" },
};

/** Labels + notes for the six white performance tiles (values come from PERIOD_STATS). */
export const PERF_TILES = [
  { key: "chosen", label: "Offers chosen", note: "Buyers picked a dealer offer" },
  { key: "booked", label: "Bookings paid", note: "Booking amount received" },
  { key: "del", label: "Cars delivered", note: "Handed over" },
  { key: "fees", label: "Platform fees earned", note: "Incl. GST · verified close-outs" },
  { key: "save", label: "Median buyer saving", note: "vs median offer" },
  { key: "ot", label: "On-time delivery", note: "Delivered by promised date" },
];

/** @type {import("./types").NowCard[]} */
export const NOW_CARDS = [
  { label: "Stock checks near deadline", value: "1", note: "1h left · Grace Autoworld", href: ADMIN.requests, border: "#FF5500", noteFg: "#C24100" },
  { label: "Allocation letters due", value: "1", note: "Hindon Motor · 14h", href: ADMIN.bookings, border: "#E2E8F0", noteFg: "#475569" },
  { label: "Close-outs to verify", value: "2", note: "Fee + invoice + photo", href: ADMIN.bookings, border: "#E2E8F0", noteFg: "#475569" },
  { label: "Refunds overdue", value: "1", note: "₹21,000 · 2 days late", href: ADMIN.bookings, border: "#B91C1C", noteFg: "#B91C1C" },
  { label: "Dealers to verify", value: "2", note: "Documents uploaded", href: ADMIN.verify, border: "#FF5500", noteFg: "#C24100" },
  { label: "Offers held for review", value: "2", note: "November offers", href: ADMIN.dealers, border: "#E2E8F0", noteFg: "#475569" },
  { label: "Breach reports", value: "2", note: "SLA 22h", href: ADMIN.tickets, border: "#E2E8F0", noteFg: "#475569" },
];

/** Offers chosen per day — last 14 days, 9 Nov → 22 Nov (today). */
export const OFFERS_PER_DAY = { firstDay: 9, max: 16, values: [9, 12, 7, 10, 14, 11, 8, 13, 15, 9, 10, 12, 8, 11] };

/** Colours per queue tone: [background, border, dot, due text]. */
export const QUEUE_TONES = {
  red: ["#FEF2F2", "#FECACA", "#B91C1C", "#991B1B"],
  orange: ["#FFF7ED", "#FED7AA", "#FF5500", "#C24100"],
  grey: ["#F8FAFC", "#E2E8F0", "#2563EB", "#334155"],
};

/** @type {import("./types").QueueItem[]} */
export const ACTION_QUEUE = [
  { title: "Refund overdue · BK-10288", note: "Sahil Autoplaza → buyer ₹21,000", due: "2d late", href: ADMIN.bookings, tone: "red" },
  { title: "Stock check · CX-24849", note: "Venue S(O) · Grace Autoworld hasn’t replied", due: "1h left", href: ADMIN.requests, tone: "orange" },
  { title: "Verify 2 new dealers", note: "Modern Motors · Skyway Motors", due: "24–48h", href: ADMIN.verify, tone: "orange" },
  { title: "Allocation letter · BK-10418", note: "Hindon Motor · Manish Tyagi paid ₹25,000", due: "14h", href: ADMIN.bookings, tone: "grey" },
  { title: "Offer held · Venue SX Turbo", note: "Sahil Autoplaza · 3.4% above reference", due: "30 Nov", href: ADMIN.dealers, tone: "grey" },
  { title: "Close-out · BK-10307", note: "Fee ₹5,900 paid · invoice + photo uploaded", due: "24h", href: ADMIN.bookings, tone: "grey" },
  { title: "Breach report · BK-10301", note: "“Forced ₹12,000 accessory kit”", due: "22h", href: ADMIN.tickets, tone: "grey" },
];

/** Buyer funnel — last 30 days (sample). */
export const FUNNEL = [
  { label: "Car pages viewed", v: 1000 },
  { label: "Offers page opened", v: 820 },
  { label: "Offer chosen · stock check", v: 210 },
  { label: "Booking paid", v: 170 },
  { label: "Dealer confirmed", v: 158 },
  { label: "Delivered", v: 140 },
];

/** Cars delivered per month — the last one is "this month so far". */
export const MONTHLY_DELIVERIES = {
  max: 160,
  months: [
    { lab: "Jun", full: "June", v: 58, val: "₹8.6 Cr" },
    { lab: "Jul", full: "July", v: 84, val: "₹12.4 Cr" },
    { lab: "Aug", full: "August", v: 121, val: "₹17.9 Cr" },
    { lab: "Sep", full: "September", v: 102, val: "₹15.1 Cr" },
    { lab: "Oct", full: "October", v: 134, val: "₹19.8 Cr" },
    { lab: "Nov", full: "November (so far)", v: 96, val: "₹14.2 Cr" },
  ],
};

/** The two donut charts. */
export const DONUTS = [
  {
    title: "Deliveries by model",
    sub: "November · all dealers",
    items: [
      { label: "Creta", v: 41, c: "#2563EB" },
      { label: "Venue", v: 22, c: "#FF5500" },
      { label: "i20", v: 15, c: "#0891B2" },
      { label: "Others", v: 18, c: "#CBD5E1" },
    ],
  },
  {
    title: "Deliveries by dealer",
    sub: "November · top dealers",
    items: [
      { label: "Hindon Motor", v: 34, c: "#2563EB" },
      { label: "Sahil Autoplaza", v: 25, c: "#FF5500" },
      { label: "Grace Autoworld", v: 19, c: "#0891B2" },
      { label: "Others", v: 18, c: "#CBD5E1" },
    ],
  },
];

/** "Dealer performance · this month" table. ot = on-time %. */
export const DEALER_PERFORMANCE = [
  { name: "Hindon Motor", addr: "Sector 63, Noida", chosen: 58, booked: 41, del: 34, reply: "2h 05m", ot: 96, rating: "4.7" },
  { name: "Sahil Autoplaza", addr: "Sector 18, Noida", chosen: 47, booked: 30, del: 25, reply: "3h 40m", ot: 91, rating: "4.3" },
  { name: "Grace Autoworld", addr: "Sector 104, Noida", chosen: 39, booked: 24, del: 19, reply: "1h 50m", ot: 94, rating: "4.5" },
  { name: "Sahil Autoplaza · Sector 62", addr: "Sector 62, Noida", chosen: 18, booked: 9, del: 7, reply: "4h 10m", ot: 94, rating: "4.4" },
  { name: "Krishna Auto Station", addr: "Raj Nagar Ext., Ghaziabad", chosen: 6, booked: 2, del: 1, reply: "11h 20m", ot: 70, rating: "4.1" },
];
