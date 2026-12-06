/*
 * Mock data for Fees & statements (D5): every closed deal with its customer
 * invoice, handover photo and the platform fee paid.
 *
 * API-ready:
 *   FEE_DEALS        → GET /api/dealer/fees?from=…&to=…&status=…&page=…
 *   Download statement → GET /api/dealer/fees/statement.pdf
 * (Today the page filters this list in the browser; later the server can do it.)
 */

/* "Today" for the period switcher (the design is set on 22 Nov 2026). */
export const FEES_TODAY = new Date(2026, 10, 22);

/* Platform fee before GST, per segment. */
export const FEE_BY_SEGMENT = { suv: 5000, sedan: 4000, hatch: 3000 };
export const GST_RATE = 0.18;

export const FEE_PERIODS = [
  { id: "day", label: "Day" },
  { id: "week", label: "Week" },
  { id: "month", label: "Month" },
  { id: "year", label: "Year" },
];

export const FEE_STATUS_OPTIONS = [
  { value: "all", label: "All" },
  { value: "ok", label: "Verified" },
  { value: "review", label: "In review" },
  { value: "redo", label: "Re-upload asked" },
];

/* Status pill text and colours. */
export const FEE_STATUS = {
  ok: { label: "✓ Verified · closed", bg: "#DBEAFE", fg: "#1E3A8A" },
  review: { label: "Admin reviewing", bg: "#FFF7ED", fg: "#9A3412" },
  redo: { label: "Re-upload asked", bg: "#FEF2F2", fg: "#991B1B" },
};

export const FEES_PER_PAGE = 8;

/* Hand-written deals: [booking, car, buyer, segment, colour, delivered, fee paid, invoice value, status]. */
const KNOWN = [
  ["BK-10291", "Aura SX 1.2 MT", "Deepak J.", "sedan", "#F8FAFC", "2026-11-01", "2026-11-03", 861200, "ok"],
  ["BK-10307", "Venue SX 1.0 Turbo DCT", "Sneha T.", "suv", "#CBD5E1", "2026-11-04", "2026-11-21", 1341900, "review"],
  ["BK-10322", "Creta S(O) 1.5 IVT", "Mohit G.", "suv", "#7C7A5A", "2026-11-09", "2026-11-12", 1692300, "redo"],
  ["BK-10338", "Exter SX(O) AMT", "Ankit S.", "suv", "#1D4ED8", "2026-11-17", "2026-11-18", 942600, "ok"],
  ["BK-10345", "Creta SX 1.5 MT", "Pooja M.", "suv", "#F8FAFC", "2026-11-19", "2026-11-20", 1705800, "ok"],
  ["BK-10347", "Verna SX(O) Turbo DCT", "Vikas L.", "sedan", "#0F172A", "2026-11-20", "2026-11-21", 1689400, "ok"],
  ["BK-10252", "Venue S(O) 1.2 MT", "Ritu A.", "suv", "#64748B", "2026-10-06", "2026-10-08", 1128300, "ok"],
  ["BK-10261", "Creta E 1.5 MT", "Harsh B.", "suv", "#F8FAFC", "2026-10-12", "2026-10-13", 1258400, "ok"],
  ["BK-10270", "Grand i10 Nios Asta", "Simran K.", "hatch", "#B91C1C", "2026-10-18", "2026-10-19", 812500, "ok"],
  ["BK-10274", "Alcazar Signature 7S", "Naveen R.", "suv", "#0F172A", "2026-10-24", "2026-10-25", 2389000, "ok"],
  ["BK-10279", "i20 N Line N8 DCT", "Aditya P.", "hatch", "#CBD5E1", "2026-10-29", "2026-10-30", 1236800, "ok"],
  ["BK-10211", "Creta SX(O) Turbo DCT", "Megha D.", "suv", "#F8FAFC", "2026-09-08", "2026-09-09", 2271800, "ok"],
  ["BK-10224", "Aura S 1.2 CNG", "Rakesh Y.", "sedan", "#64748B", "2026-09-21", "2026-09-22", 798400, "ok"],
  ["BK-10133", "Venue SX Turbo", "Tanya V.", "suv", "#B91C1C", "2026-06-15", "2026-06-16", 1312000, "ok"],
  ["BK-10102", "Creta S(O) IVT", "Gaurav N.", "suv", "#7C7A5A", "2026-04-02", "2026-04-03", 1655000, "ok"],
];

/* Extra older deals so the Month/Year views and pagination have realistic volume (same recipe as the design). */
function buildOlderDeals() {
  const cars = [
    ["Creta S(O) IVT", "suv", "#F8FAFC", 1774800],
    ["Venue S(O) 1.2 MT", "suv", "#0F172A", 1134500],
    ["i20 Asta(O) IVT", "hatch", "#B91C1C", 1048700],
    ["Verna SX 1.5 MT", "sedan", "#64748B", 1452000],
    ["Exter SX(O) AMT", "suv", "#1D4ED8", 942600],
    ["Creta E 1.5 MT", "suv", "#CBD5E1", 1258400],
    ["Aura SX 1.2 MT", "sedan", "#F8FAFC", 861200],
    ["Alcazar Prestige 7S", "suv", "#1E293B", 2185000],
  ];
  const names = ["Amit R.", "Neeraj S.", "Pallavi G.", "Sandeep K.", "Ruchi M.", "Varun T.", "Isha B.", "Manish P.", "Komal J.", "Rahul D.", "Shweta L.", "Tarun A."];
  const perMonth = { 5: 5, 6: 9, 7: 12, 8: 6, 9: 5 }; // month index (0 = Jan) → number of deals
  const out = [];
  let n = 0;
  Object.keys(perMonth).forEach((m) => {
    for (let i = 0; i < perMonth[m]; i++) {
      const c = cars[(n * 3 + i) % cars.length];
      const day = 2 + ((i * 7 + n) % 26);
      const mm = String(Number(m) + 1).padStart(2, "0");
      const dd = String(day).padStart(2, "0");
      const pd = String(Math.min(day + 1, 28)).padStart(2, "0");
      out.push(["BK-1" + String(9000 + n).slice(-4), c[0], names[n % names.length], c[1], c[2], `2026-${mm}-${dd}`, `2026-${mm}-${pd}`, c[3] + ((n * 7919) % 40) * 1000, "ok"]);
      n++;
    }
  });
  return out;
}

/* "2026-11-03" → a local Date (avoids time-zone shifts from new Date("2026-11-03")). */
function day(s) {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
}

/** @type {import("./types").FeeDeal[]} */
export const FEE_DEALS = KNOWN.concat(buildOlderDeals()).map(([bk, car, buyer, seg, color, del, paid, sale, s]) => ({
  bk,
  car,
  buyer,
  seg,
  color,
  del: day(del),
  paid: day(paid),
  sale,
  s,
}));

export const FEE_NOTES = [
  { title: "How the fee works", text: "After each delivery you pay the platform fee on Buyer bookings via Razorpay, then upload the customer invoice and a handover photo." },
  { title: "When a deal closes", text: "CARNEX admin checks the fee, invoice and photo. Once verified, the booking closes and appears here as Verified." },
  { title: "Billing details on fee receipts", text: "[Legal entity name] · GSTIN [dealer GSTIN] · billed by CARNEX [GSTIN]." },
];
