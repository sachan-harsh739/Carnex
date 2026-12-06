/*
 * Mock data for "Stock checks & requests" (A4).
 * Later: GET /admin/requests?status=&q=&sort= returns StockRequest[].
 */

import { ADMIN } from "./routes";

/**
 * Category labels + colours: [title, note, pill background, pill text].
 * @type {Record<import("./types").RequestCategory, [string, string, string, string]>}
 */
export const REQUEST_CATEGORIES = {
  open: ["Stock check open", "Dealer must confirm stock within 24h", "#FFE4D5", "#9A3412"],
  pay: ["Awaiting payment", "Stock confirmed · buyer has 48h to pay", "#E2E8F0", "#334155"],
  paid: ["Paid · booked", "Booking amount received · tracked in Bookings", "#DBEAFE", "#1E3A8A"],
  na: ["Not available", "Dealer declined · buyer shown next best offer", "#FFE4D5", "#9A3412"],
  missed: ["Missed deadline", "Dealer didn’t reply in 24h · hurts reliability", "#FEF2F2", "#991B1B"],
  exp: ["Expired", "Buyer didn’t pay within 48h · stock released", "#F1F5F9", "#475569"],
};

/** The three pipeline stages (click to filter). */
export const PIPELINE_STAGES = [
  { id: "open", step: 1, note: "Dealer confirms stock in 24h" },
  { id: "pay", step: 2, note: "Buyer pays booking amt in 48h" },
  { id: "paid", step: 3, note: "Moves to Bookings & refunds" },
];

/** "Dropped off" chips. */
export const DROP_CATEGORIES = ["na", "missed", "exp"];

export const REQUEST_SORTS = [
  { v: "urgent", label: "Most urgent first" },
  { v: "newest", label: "Newest first" },
  { v: "amount", label: "Highest booking amount" },
];

/** How far along each category got (out of the 4 progress steps). */
export const REQUEST_STEP_DONE = { open: 1, pay: 2, paid: 4, na: 1, missed: 1, exp: 2 };
export const REQUEST_STEP_LABELS = ["Offer chosen", "Stock confirmed", "Paid", "Booked"];

export const REQUESTS_TOTAL_PAGES = 2;

/* Small helper so the rows below stay readable. */
const R = (id, date, buyer, car, dealer, price, book, cat, extra, next, href, hrs, age) => {
  const [name, phone, area] = buyer.split(" · ");
  return { id, date, buyer: { name, phone, area }, car, dealer, price, book, cat, extra, next, href, hrs, age };
};

/** @type {import("./types").StockRequest[]} */
export const REQUESTS = [
  R("CX-24851", "22 Nov", "Aman Mehra · +91 98110 72241 · Sector 50, Noida", "Creta SX(O) Turbo DCT", "Hindon Motor", 2271800, 25000, "open", "19h left", "", "", 19, 1),
  R("CX-24856", "22 Nov", "Nidhi Garg · +91 99990 31876 · Sector 76, Noida", "Creta E 1.5 MT", "Hindon Motor", 1258400, 25000, "open", "21h left", "", "", 21, 0),
  R("CX-24849", "21 Nov", "Vikas Arora · +91 98112 40552 · Indirapuram, Ghaziabad", "Venue S(O) 1.2 MT", "Grace Autoworld", 1129900, 21000, "open", "1h left", "Nudge dealer", ADMIN.dealers, 1, 5),
  R("CX-24852", "22 Nov", "Shalini Bhatt · +91 99581 33118 · Sector 137, Noida", "Verna SX(O) Turbo DCT", "Sahil Autoplaza", 1702600, 21000, "open", "23h left", "", "", 23, 2),
  R("CX-24840", "21 Nov", "Priya Saxena · +91 98731 66210 · Sector 62, Noida", "Venue S(O) 1.2 MT", "Hindon Motor", 1134500, 21000, "pay", "31h left to pay", "Send reminder", "#reminder", 31, 4),
  R("CX-24838", "20 Nov", "Mohit Rana · +91 93113 58640 · Greater Noida West", "Exter SX(O) AMT", "Sahil Autoplaza · Sector 62", 942600, 11000, "pay", "9h left to pay", "Send reminder", "#reminder", 9, 6),
  R("CX-24833", "20 Nov", "Farhan Ali · +91 90157 48271 · Sector 44, Noida", "Alcazar Prestige 7S", "Sahil Autoplaza", 2185000, 51000, "pay", "6h left to pay", "Send reminder", "#reminder", 6, 7),
  R("CX-24860", "22 Nov", "Manish Tyagi · +91 98715 30418 · Sector 78, Noida", "Creta S(O) 1.5 IVT", "Hindon Motor", 1774800, 25000, "paid", "BK-10418", "Open booking", ADMIN.bookings, 0, 0),
  R("CX-24817", "13 Nov", "Rohit Khanna · +91 98100 55321 · Sector 50, Noida", "Creta SX(O) Turbo DCT", "Hindon Motor", 2271800, 25000, "paid", "BK-10392", "Open booking", ADMIN.bookings, 0, 9),
  R("CX-24806", "10 Nov", "Kavita Rastogi · +91 97111 20984 · Sector 93, Noida", "i20 Asta(O) IVT", "Hindon Motor", 1048700, 20000, "paid", "BK-10350", "Open booking", ADMIN.bookings, 0, 11),
  R("CX-24798", "8 Nov", "Sneha Tandon · +91 96501 77612 · Sector 15, Noida", "Venue SX 1.0 Turbo DCT", "Hindon Motor", 1341900, 21000, "paid", "BK-10307", "Open booking", ADMIN.bookings, 0, 13),
  R("CX-24811", "12 Nov", "Deepika Sen · +91 97170 22330 · Vaishali, Ghaziabad", "Exter EX MT", "Krishna Auto Station", 718200, 11000, "na", "Next offer sent", "Counts as 1 decline", "", 0, 10),
  R("CX-24795", "7 Nov", "Gaurav Chauhan · +91 95820 71812 · Sector 120, Noida", "Creta E 1.5 MT", "Krishna Auto Station", 1249900, 15000, "missed", "No reply in 24h", "Counted in suspension", "", 0, 14),
  R("CX-24601", "29 Oct", "Ritika Jain · +91 96500 14907 · Mayur Vihar, Delhi", "i20 Asta(O) IVT", "Bharat Motors Delhi", 1142000, 20000, "exp", "Not paid in 48h", "", "", 0, 20),
  R("CX-24588", "27 Oct", "Ankur Tyagi · +91 91363 90455 · Crossings Republik, Ghaziabad", "Venue S 1.2 MT", "Sahil Autoplaza", 1012000, 21000, "exp", "Not paid in 48h", "", "", 0, 22),
];
