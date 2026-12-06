/*
 * Mock data for the Monthly price round (D0).
 *
 * The price round runs in the last 7 days of each month. Dealers pick the
 * variants they'll sell next month and set a sealed on-road price, booking
 * amount, stock, delivery time and offers.
 *
 * API-ready:
 *   CATALOG          → GET /api/dealer/price-round/december/catalog
 *   "Save offers"    → PUT /api/dealer/price-round/december (send the edited rows)
 */

/** @type {import("./types").CatalogVariant[]} */
export const CATALOG = [
  { id: "c1", shape: "suv", color: "#64748B", model: "Creta", name: "Creta E", spec: "1.5 Petrol · MT", ref: 1110900, saved: 1258400, listed: true, stock: "In stock", days: 7 },
  { id: "c2", shape: "suv", color: "#F8FAFC", model: "Creta", name: "Creta S(O)", spec: "1.5 Petrol · IVT", ref: 1582400, saved: 1774800, listed: true, stock: "In stock", days: 10 },
  { id: "c3", shape: "suv", color: "#1E3A8A", model: "Creta", name: "Creta SX Tech", spec: "1.5 Diesel · AT", ref: 1935000, saved: 2158000, listed: true, stock: "To order", days: 21 },
  { id: "c4", shape: "suv", color: "#F8FAFC", model: "Creta", name: "Creta SX(O)", spec: "1.5 Turbo · DCT", ref: 2019900, saved: 2271800, listed: true, stock: "In stock", days: 7, special: "Free ceramic coating", specialWorth: 12000, disc: 42000 },
  { id: "c5", shape: "suv", color: "#0F172A", model: "Creta", name: "Creta N Line N10", spec: "1.5 Turbo · DCT", ref: 2049000, saved: 2310000, listed: false, stock: "To order", days: 25 },
  { id: "v1", shape: "suv", color: "#0F172A", model: "Venue", name: "Venue S(O)", spec: "1.2 Petrol · MT", ref: 999000, saved: 1134500, listed: true, stock: "In transit", days: 12, exch: 25000 },
  { id: "v2", shape: "suv", color: "#9F1239", model: "Venue", name: "Venue SX 1.0 Turbo", spec: "1.0 Turbo · DCT", ref: 1229000, saved: 1396000, listed: false, stock: "In stock", days: 7 },
  { id: "i1", shape: "hatch", color: "#B91C1C", model: "i20", name: "i20 Asta(O)", spec: "1.2 Petrol · IVT", ref: 999000, saved: 1142000, listed: true, stock: "In stock", days: 5 },
  { id: "r1", shape: "sedan", color: "#64748B", model: "Verna", name: "Verna SX(O) Turbo", spec: "1.5 Turbo · DCT", ref: 1641000, saved: 1860000, listed: false, stock: "In stock", days: 9 },
  { id: "e1", shape: "hatch", color: "#FF5500", model: "Exter", name: "Exter SX(O) Connect", spec: "1.2 Petrol · AMT", ref: 1015000, saved: 1150000, listed: false, stock: "In stock", days: 6 },
  { id: "a1", shape: "suv", color: "#1E293B", model: "Alcazar", name: "Alcazar Signature", spec: "1.5 Turbo · DCT", ref: 2155000, saved: 2440000, listed: false, stock: "To order", days: 20 },
];

/* Default booking amount per model (what the buyer pays online to book). */
export const DEFAULT_BOOKING = { Creta: 25000, Venue: 21000, i20: 20000, Verna: 21000, Exter: 11000, Alcazar: 51000 };

/* Allowed booking amount range. */
export const BOOKING_MIN = 5000;
export const BOOKING_MAX = 51000;

export const STOCK_OPTIONS = ["In stock", "In transit", "To order"];

/* The row whose "Offers & extras" panel starts open. */
export const INITIALLY_OPEN = "c4";

/* The "PREVIEW" switch: live round vs closed round. */
export const ROUND_STATES = [
  { live: true, label: "Round live · 24–30 Nov" },
  { live: false, label: "Round closed · December" },
];
