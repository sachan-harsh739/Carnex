/*
 * Super Admin Dashboard ("Platform overview") mock data.
 * Later: GET /api/super-admin/overview?period=month|last
 */

import { SUPER } from "./routes";

export const DASH_SUB = "Good afternoon, Anitesh · Sunday, 22 Nov 2026 · all cities";

/* "This month" / "Last month" toggle. */
export const DASH_PERIODS = [
  { id: "month", label: "This month" },
  { id: "last", label: "Last month" },
];

/** KPI tiles per period. nFg = colour of the small note. @type {Record<string, import("./types").Kpi[]>} */
export const DASH_KPIS = {
  month: [
    { l: "Car sales through CARNEX", v: "₹14.2 Cr", n: "96 cars · Nov so far", nFg: "#475569" },
    { l: "Platform fees earned", v: "₹5.02 L", n: "Oct full month: ₹7.00 L", nFg: "#1E3A8A" },
    { l: "Fees pending", v: "₹9,440", n: "2 close-outs on hold", nFg: "#C24100" },
    { l: "Active dealers", v: "11", n: "+2 waiting for verification", nFg: "#475569" },
    { l: "Buyer savings", v: "₹38,600", n: "avg vs median offer", nFg: "#475569" },
  ],
  last: [
    { l: "Car sales through CARNEX", v: "₹19.8 Cr", n: "134 cars · October", nFg: "#475569" },
    { l: "Platform fees earned", v: "₹7.00 L", n: "▲ 32% vs September", nFg: "#1E3A8A" },
    { l: "Fees pending", v: "₹0", n: "all October close-outs paid", nFg: "#475569" },
    { l: "Active dealers", v: "10", n: "1 joined in October", nFg: "#475569" },
    { l: "Buyer savings", v: "₹36,900", n: "avg vs median offer", nFg: "#475569" },
  ],
};

/* Platform fee revenue, in lakh (L) per month. The last one is the current month. */
export const FEE_BARS = {
  max: 7,
  months: [
    { lab: "Jun", v: 1.1 },
    { lab: "Jul", v: 2.3 },
    { lab: "Aug", v: 3.6 },
    { lab: "Sep", v: 5.3 },
    { lab: "Oct", v: 7.0 },
    { lab: "Nov", v: 5.02 },
  ],
};

/* Fees by car segment: fee per car (₹) × cars delivered. */
export const FEE_SEGMENTS = {
  month: [
    { l: "SUV", fee: 5900, cars: 58 },
    { l: "Sedan", fee: 4720, cars: 21 },
    { l: "Hatchback", fee: 3540, cars: 17 },
  ],
  last: [
    { l: "SUV", fee: 5900, cars: 81 },
    { l: "Sedan", fee: 4720, cars: 29 },
    { l: "Hatchback", fee: 3540, cars: 24 },
  ],
};

/* City cards (edge = left border + progress colour, w = progress). */
export const DASH_CITIES = [
  { name: "Noida & Greater Noida", status: "LIVE", bg: "#DBEAFE", fg: "#1E3A8A", edge: "#2563EB", note: "11 dealers · 38 pincodes · Admin: Kunal", w: "100%" },
  { name: "Ghaziabad", status: "PREPARING", bg: "#FFF7ED", fg: "#9A3412", edge: "#FF5500", note: "Launch readiness 3 of 5 · needs 1 more showroom", w: "60%" },
  { name: "Gurugram", status: "DRAFT", bg: "#F1F5F9", fg: "#475569", edge: "#94A3B8", note: "0 of 5 · 212 buyers on waitlist", w: "4%" },
];

/* "Trust & policy · 7 days" rows — each one opens the page that handles it. */
export const DASH_TRUST = [
  { l: "Flagged chat messages", n: "phone numbers, addresses, cash deals", v: "14", fg: "#B91C1C", href: SUPER.policies },
  { l: "Dealer strikes issued", n: "Sahil Autoplaza 2 · Hindon Motor 1", v: "3", fg: "#C24100", href: SUPER.policies },
  { l: "Price breaches reported", n: "invoice above the booked offer", v: "2", fg: "#C24100", href: SUPER.adminTickets },
  { l: "Data rights requests due", n: "deletion, access, correction", v: "3", fg: "#0B192C", href: `${SUPER.policies}?tab=con` },
  { l: "Consent withdrawals", n: "WhatsApp 31 · marketing 18", v: "49", fg: "#0B192C", href: `${SUPER.policies}?tab=con` },
];

/* "Team & access" list. */
export const DASH_TEAM = [
  { i: "A", name: "Anitesh (you)", role: "Super admin", seen: "Now", bg: "#0B192C", fg: "#FFFFFF" },
  { i: "R", name: "Ritu Sharma", role: "Super admin", seen: "2h ago", bg: "#0B192C", fg: "#FFFFFF" },
  { i: "K", name: "Kunal Verma", role: "Ops admin · Noida", seen: "12 min ago", bg: "#DBEAFE", fg: "#1E3A8A" },
  { i: "S", name: "Sana Qureshi", role: "Support", seen: "5 min ago", bg: "#FFF7ED", fg: "#9A3412" },
  { i: "M", name: "Meera Iyer", role: "Finance", seen: "Yesterday", bg: "#F1F5F9", fg: "#334155" },
];
export const DASH_TEAM_NOTE = "12 CARNEX staff · 42 dealer owners · 96 dealer staff accounts";

/* "Recent activity" — the latest audit log lines. */
export const DASH_ACTIVITY = [
  { t: "22 Nov 12:20", who: "Kunal · Ops", act: "closeout.verified", d: "BK-10291 · Aura SX · fee ₹4,720 matched" },
  { t: "22 Nov 11:12", who: "Hindon Motor", act: "allocation.sent", d: "BK-10418 · VIN …7C02 · 5 photos" },
  { t: "22 Nov 09:40", who: "Sana · Support", act: "ticket.escalated", d: "TK-3379 · refund overdue" },
  { t: "21 Nov 18:05", who: "Ritu · Super", act: "settings.change_requested", d: "Noida · price round 7 → 5 days" },
  { t: "21 Nov 16:30", who: "Kunal · Ops", act: "dealer.document_rejected", d: "Modern Motors · cancelled cheque" },
];
