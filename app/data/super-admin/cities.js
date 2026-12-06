/*
 * Cities & service areas mock data.
 * Later: GET /api/super-admin/cities and GET /api/super-admin/cities/:id/pincodes
 */

/** @type {import("./types").CityCard[]} */
export const CITIES = [
  {
    id: "noida",
    name: "Noida & Greater Noida",
    status: "LIVE · PILOT",
    tone: "live",
    line: "Since Sep 2026 · 38 pincodes · Admin: Kunal",
    facts: [
      { dt: "Brands", dd: "Hyundai" },
      { dt: "Active dealers", dd: "11" },
      { dt: "Bookings · 30d", dd: "1,000" },
    ],
  },
  {
    id: "ghaziabad",
    name: "Ghaziabad",
    status: "PREPARING",
    tone: "preparing",
    line: "Launch readiness 3 of 5",
    progress: 60,
    checklist: [
      { t: "Reference prices loaded", done: true },
      { t: "RTO & road-tax rates set", done: true },
      { t: "Support hours covered", done: true },
      { t: "3+ verified showrooms per brand (2 of 3)", done: false },
      { t: "City admin assigned", done: false },
    ],
  },
  {
    id: "gurugram",
    name: "Gurugram",
    status: "DRAFT",
    tone: "draft",
    line: "Readiness 0 of 5 · waitlist 212 buyers",
  },
];

/* Status chip colours per tone. */
export const CITY_TONES = {
  live: { bg: "#DBEAFE", fg: "#1E3A8A" },
  preparing: { bg: "#FFE4D5", fg: "#9A3412" },
  draft: { bg: "#E2E8F0", fg: "#334155" },
};

/* Coverage chip colours. */
export const COVERAGE_TONES = {
  good: { bg: "#DBEAFE", fg: "#1E3A8A" },
  thin: { bg: "#FFE4D5", fg: "#9A3412" },
  hidden: { bg: "#FEF2F2", fg: "#B91C1C" },
};

/** Noida pincode coverage. @type {import("./types").PincodeRow[]} */
export const NOIDA_PINCODES = [
  { pin: "201301", area: "Sector 18 · central Noida", dealers: 5, bookings: 212, coverage: "Good", tone: "good" },
  { pin: "201304", area: "Sector 62–63", dealers: 4, bookings: 140, coverage: "Good", tone: "good" },
  { pin: "201310", area: "Greater Noida", dealers: 2, bookings: 96, coverage: "Thin · recruit dealers", tone: "thin" },
  { pin: "203207", area: "Dadri", dealers: 1, bookings: 18, coverage: "Hidden · too few dealers", tone: "hidden" },
];

export const PINCODE_NOTE =
  "A pincode is shown to buyers only when at least 2 dealer groups serve it, so every car has real competition between offers.";
