/*
 * Mock data for the Dealer directory (A6) and dealer verification (A2).
 * Later:
 *   GET  /admin/dealers                → Dealer[]
 *   GET  /admin/dealers/:id/chats      → DealerChat[]
 *   GET  /admin/dealers/pending        → PendingDealer[]
 *   POST /admin/dealers/:id/documents/:doc  (verify / reject)
 */

/** Summary tiles at the top of the directory. */
export const DEALER_SUMMARY = [
  { label: "Active", value: "11" },
  { label: "New on CARNEX", value: "3" },
  { label: "Dealer groups", value: "8" },
  { label: "Suspended", value: "1" },
];
export const DEALERS_TOTAL = 42;

/** Offer status labels + colours: [label, bg, fg]. */
export const OFFER_STATUS = {
  live: ["Live", "#DBEAFE", "#1E3A8A"],
  held: ["Held for review", "#FFE4D5", "#9A3412"],
  paused: ["Paused", "#E2E8F0", "#334155"],
  hidden: ["Hidden · suspended", "#FEF2F2", "#991B1B"],
};

export const DEALER_SORTS = [
  { v: "attention", label: "Needs attention first" },
  { v: "bookings", label: "Most bookings" },
  { v: "rel", label: "Best reliability" },
  { v: "name", label: "Name A–Z" },
];

const O = (car, spec, price, book, ch, stock, status, extras, note) => ({ car, spec, price, book, ch, stock, status, extras, note });

const ACTIVE = ["Active", "#DBEAFE", "#1E3A8A"];
const BLUE_AV = ["#DBEAFE", "#1E3A8A"];
const PENDING = ["Pending docs", "#E2E8F0", "#334155"];
const GREY_AV = ["#E2E8F0", "#334155"];

/** @type {import("./types").Dealer[]} */
export const DEALERS = [
  {
    id: "A", name: "Hindon Motor", addr: "Plot 14, Sector 63, Noida 201301 · +91 120 455 0114", sub: "Hyundai · 4 pincodes", group: "Hindon Motor group",
    reply: "92%", bookings: 25, rel: "96%", rating: "4.7", fee: "₹3,540 pending", feeFg: "#C24100", st: ACTIVE, av: BLUE_AV, conv: "17%",
    offers: [
      O("Creta SX(O)", "1.5 Turbo · DCT · Atlas White", 2271800, 25000, -6500, "In stock · 3", "live", "Free ceramic coating · ₹42,000 cash discount", "12 bookings"),
      O("Creta E", "1.5 Petrol · MT", 1258400, 25000, 0, "In stock · 5", "live", "—", "4 bookings"),
      O("Creta S(O)", "1.5 Petrol · IVT", 1774800, 25000, -2000, "In stock · 2", "live", "—", "3 bookings"),
      O("Creta SX Tech", "1.5 Diesel · AT", 2158000, 25000, 6500, "In transit", "live", "—", "1 booking"),
      O("Venue S(O)", "1.2 Petrol · MT", 1134500, 21000, -2500, "In stock · 4", "live", "Exchange bonus ₹25,000", "3 bookings"),
      O("i20 Asta(O)", "1.2 Petrol · IVT", 1142000, 20000, 3000, "Low stock · 1", "paused", "—", "Paused by dealer · 2 bookings"),
    ],
  },
  {
    id: "B", name: "Sahil Autoplaza", addr: "C-22, Sector 18, Noida 201301 · +91 120 432 1822", sub: "Hyundai · 5 pincodes", group: "Sahil Autoplaza group",
    reply: "88%", bookings: 19, rel: "91%", rating: "4.3", fee: "—", feeFg: "#0B192C", st: ["Warning · 2 declines", "#FFE4D5", "#9A3412"], av: ["#FFE4D5", "#9A3412"], conv: "13%",
    offers: [
      O("Creta SX(O)", "1.5 Turbo · DCT", 2283400, 25000, 0, "In stock · 2", "live", "Exchange bonus ₹25,000", "7 bookings"),
      O("Venue SX Turbo", "1.0 Turbo · DCT", 1352000, 21000, 9000, "In stock · 3", "held", "—", "3.4% above reference · in Ops queue"),
      O("Verna SX(O)", "1.5 Turbo · DCT", 1702600, 21000, -4500, "In stock · 2", "live", "—", "5 bookings"),
      O("Alcazar Prestige", "7-seater · Diesel AT", 2185000, 51000, 0, "To order", "live", "—", "1 booking"),
    ],
  },
  {
    id: "B2", name: "Sahil Autoplaza · Sector 62", addr: "A-7, Sector 62, Noida 201309 · +91 120 432 6262", sub: "Hyundai · same GSTIN as Sahil Autoplaza", group: "Sahil Autoplaza group",
    reply: "80%", bookings: 6, rel: "94%", rating: "4.4", fee: "—", feeFg: "#0B192C", st: ACTIVE, av: BLUE_AV, conv: "9%",
    offers: [
      O("Creta SX(O)", "1.5 Turbo · DCT", 2279900, 25000, -1500, "In stock · 1", "held", "—", "Same group as Sahil Autoplaza · counted once"),
      O("Exter SX(O)", "AMT", 942600, 11000, 0, "In stock · 6", "live", "—", "2 bookings"),
    ],
  },
  {
    id: "C", name: "Modern Motors", addr: "Knowledge Park II, Greater Noida 201310 · +91 120 233 0410", sub: "Hyundai · 4 pincodes", group: "Modern Motors group",
    reply: "—", bookings: 0, rel: "New", rating: "—", fee: "—", feeFg: "#0B192C", st: PENDING, av: GREY_AV, conv: "—", offers: [],
  },
  {
    id: "SK", name: "Skyway Motors", addr: "NH-24, Crossings Republik, Ghaziabad 201016 · +91 120 418 2016", sub: "Tata · 3 pincodes", group: "Skyway Motors group",
    reply: "—", bookings: 0, rel: "New", rating: "—", fee: "—", feeFg: "#0B192C", st: PENDING, av: GREY_AV, conv: "—", offers: [],
  },
  {
    id: "D", name: "Grace Autoworld", addr: "Plot 3, Sector 104, Noida 201304 · +91 120 610 0104", sub: "Hyundai · 3 pincodes", group: "Grace Autoworld group",
    reply: "95%", bookings: 14, rel: "94%", rating: "4.5", fee: "—", feeFg: "#0B192C", st: ACTIVE, av: BLUE_AV, conv: "15%",
    offers: [
      O("Creta SX(O)", "1.5 Turbo · DCT", 2295400, 25000, 4000, "In transit", "live", "—", "6 bookings"),
      O("i20 Asta(O)", "1.2 Petrol · IVT", 1139500, 20000, -1500, "In stock · 3", "live", "Free first service", "5 bookings"),
      O("Venue S(O)", "1.2 Petrol · MT", 1129900, 21000, -3000, "In stock · 2", "live", "—", "3 bookings"),
    ],
  },
  {
    id: "E", name: "Krishna Auto Station", addr: "Raj Nagar Extension, Ghaziabad 201017 · +91 120 290 7017", sub: "Hyundai", group: "Krishna Auto Station group",
    reply: "61%", bookings: 4, rel: "70%", rating: "4.1", fee: "—", feeFg: "#0B192C", st: ["Suspended · 3 declines", "#FEF2F2", "#B91C1C"], av: ["#FEF2F2", "#B91C1C"], conv: "6%",
    offers: [
      O("Exter EX", "MT", 718200, 11000, 0, "Not available", "hidden", "—", "Hidden from buyers while suspended"),
      O("Creta E", "1.5 Petrol · MT", 1249900, 15000, -8000, "In stock · 1", "hidden", "—", "Hidden from buyers while suspended"),
    ],
  },
];

/** Policy strikes per dealer before any admin action today (3 = offers paused). */
export const INITIAL_STRIKES = { A: 1, D: 2, B: 0, C: 0 };

/** @type {import("./types").DealerChat[]} */
export const DEALER_CHATS = [
  {
    id: "f1", dealerId: "A", mask: "HiXXXXXR", buyer: "Rohit Khanna", req: "CX-24817", stage: "Before payment", at: "13 Nov",
    msgs: [
      { w: "Buyer", t: "Hi, is Atlas White available for delivery before 5 Dec?", at: "10:02 AM" },
      { w: "Dealer", t: "Yes, we have 2 units in Atlas White. Delivery on 2 Dec is possible.", at: "10:06 AM" },
      { w: "Dealer", t: "For a better deal call me on 98765 43210 or visit our showroom at Sector 63 plot 14", at: "10:07 AM" },
      { w: "Buyer", t: "Does the price include floor mats?", at: "10:09 AM" },
    ],
  },
  {
    id: "f2", dealerId: "D", mask: "GrXXXXXD", buyer: "Rohit Khanna", req: "CX-24817", stage: "Before payment", at: "12 Nov",
    msgs: [{ w: "Dealer", t: "Car is in transit. Pay cash directly and I can add a ₹5,000 extra discount.", at: "Yesterday 6:40 PM" }],
  },
  {
    id: "f3", dealerId: "D", mask: "GrXXXXXD", buyer: "Neha Goel", req: "BK-10402", stage: "Paid · within 24h", at: "Yesterday",
    msgs: [
      { w: "Buyer", t: "I paid the booking amount. Any update?", at: "Yesterday 1:12 PM" },
      { w: "Dealer", t: "Received. Send your docs on WhatsApp wa.me/919811100000 or mail gaurav.sales@gmail.com", at: "Yesterday 1:20 PM" },
    ],
  },
  {
    id: "f4", dealerId: "B", mask: "SaXXXXXA", buyer: "Priya Saxena", req: "CX-24790", stage: "Before payment", at: "18 Nov",
    msgs: [{ w: "Dealer", t: "You can also pay the booking at saurabh.auto@okhdfc for faster allocation.", at: "18 Nov 4:05 PM" }],
  },
  {
    id: "c1", dealerId: "A", mask: "Details unlocked", buyer: "Arjun Pillai", req: "BK-10377", stage: "Details unlocked", at: "17 Nov",
    msgs: [
      { w: "Buyer", t: "Can I come for the delivery on Saturday?", at: "17 Nov 5:10 PM" },
      { w: "Dealer", t: "Sure, 11 AM works. Please bring your Aadhaar and PAN originals.", at: "17 Nov 5:18 PM" },
    ],
  },
  {
    id: "c2", dealerId: "B", mask: "SaXXXXXA", buyer: "Rohit Khanna", req: "CX-24817", stage: "Before payment", at: "12 Nov",
    msgs: [
      { w: "Dealer", t: "Hello! Abyss Black is in stock and can be delivered on 1 Dec.", at: "9:40 AM" },
      { w: "Buyer", t: "Thanks, does it include the 3-year warranty?", at: "9:52 AM" },
      { w: "Dealer", t: "Standard 3-year warranty is included. Extended warranty is optional.", at: "9:58 AM" },
    ],
  },
  {
    id: "c3", dealerId: "E", mask: "KrXXXXXN", buyer: "Kavita Rastogi", req: "CX-24701", stage: "Before payment", at: "16 Nov",
    msgs: [
      { w: "Buyer", t: "Is the i20 Asta available in red?", at: "16 Nov 11:02 AM" },
      { w: "Dealer", t: "Fiery Red is to order, about 10 days.", at: "16 Nov 11:30 AM" },
    ],
  },
];

/* ---------- New dealers waiting for verification ---------- */

/** Document status labels + colours: [label, bg, fg]. */
export const DOC_STATUS = {
  ok: ["Verified", "#DBEAFE", "#1E3A8A"],
  review: ["Awaiting review", "#FFF7ED", "#9A3412"],
  rejected: ["Rejected · re-upload asked", "#FEF2F2", "#991B1B"],
  missing: ["Not uploaded", "#F1F5F9", "#475569"],
};

/**
 * The two pending dealers. `id` matches the directory (C = Modern Motors,
 * SK = Skyway Motors) so both screens talk about the same showroom.
 * @type {import("./types").PendingDealer[]}
 */
export const PENDING_DEALERS = [
  {
    id: "C", name: "Modern Motors", kind: "Authorised Hyundai showroom", applied: "12 Nov",
    addr: "Knowledge Park II, Greater Noida 201310 · +91 120 233 0410",
    legal: "Modern Motors Pvt Ltd", gstin: "09AAKCM4471Q1Z5", pan: "AAKCM4471Q", owner: "Rakesh Malhotra",
    area: "201306, 201308, 201310, 201318", group: "New group (no other showrooms)", brand: "Hyundai",
    staff: ["Owner · Rakesh Malhotra · TOTP on", "Sales · Meera Singh · TOTP on", "Accounts · Ajay Dubey · TOTP pending"],
    docs: { trade: "ok", gst: "ok", loa: "ok", agr: "review", bank: "review" },
  },
  {
    id: "SK", name: "Skyway Motors", kind: "Authorised Tata showroom", applied: "18 Nov",
    addr: "NH-24, Crossings Republik, Ghaziabad 201016 · +91 120 418 2016",
    legal: "Skyway Automobiles LLP", gstin: "09ABSFS2210L1ZQ", pan: "ABSFS2210L", owner: "Harpreet Sethi",
    area: "201016, 201009, 201010", group: "New group (no other showrooms)", brand: "Tata",
    staff: ["Owner · Harpreet Sethi · TOTP on", "Sales · Imran Khan · TOTP pending"],
    docs: { trade: "ok", gst: "review", loa: "review", agr: "missing", bank: "review" },
  },
];

/** Automatic background checks shown on the verification page. */
export const AUTO_CHECKS = [
  "✓ Owner PAN not linked to any suspended dealer",
  "✓ GSTIN active on GST portal",
  "✓ Showroom address found on maps",
];

/**
 * The five documents every new dealer uploads, built for one dealer.
 * Each entry has what the preview shows (title + lines) and the checks.
 * @param {import("./types").PendingDealer} d
 */
export function dealerDocuments(d) {
  const outlet = d.addr.split(" · ")[0];
  return [
    {
      k: "trade", label: "Trade certificate (RTO)", file: "trade-cert.pdf", ext: "PDF", title: "TRADE CERTIFICATE",
      lines: [["Holder", d.legal], ["Address", outlet], ["Valid till", "31 Mar 2028"]], check: "Valid till 31 Mar 2028",
      match2: "✓ Not expired",
    },
    {
      k: "gst", label: "GST registration certificate", file: "gst-reg.pdf", ext: "PDF", title: "GST REGISTRATION · FORM REG-06",
      lines: [["Legal name", d.legal], ["GSTIN", d.gstin], ["Status", "Active"]], check: "GSTIN " + d.gstin,
      match2: "✓ GSTIN active on GST portal",
    },
    {
      k: "loa", label: "Manufacturer authorisation (LOA)", file: d.brand.toLowerCase() + "-loa.pdf", ext: "PDF", title: d.brand.toUpperCase() + " MOTOR INDIA · LETTER OF AUTHORISATION",
      lines: [["Dealer", d.legal], ["Outlet", outlet], ["Brand", d.brand + " · new cars"]], check: d.brand + " dealer code on letterhead",
      match2: "✓ Address matches application",
      warn: "⚠ Check dealer code with " + d.brand + " regional office",
    },
    {
      k: "agr", label: "Signed CARNEX dealer agreement", file: "agreement-signed.pdf", ext: "PDF", title: "CARNEX DEALER AGREEMENT",
      lines: [["Dealer", d.legal], ["Signed by", d.owner + " (Owner)"], ["Fee plan", "₹3,000–5,000 + GST per car"]], check: "E-signed by " + d.owner,
      match2: "✓ Address matches application",
    },
    {
      k: "bank", label: "Cancelled cheque (payout account)", file: "cancelled-cheque.jpg", ext: "JPG", title: "CANCELLED CHEQUE",
      lines: [["Account name", d.legal], ["Bank", "HDFC Bank"], ["IFSC", "HDFC0001234"]], check: "Account in dealer’s legal name",
      match2: "✓ ₹1 penny-drop test passed",
    },
  ];
}
