/*
 * Mock data for "Update offers & pricing" (D0b).
 *
 * During the month a dealer gets 2 price updates (prices can only go lower)
 * and can add offers any time.
 *
 * API-ready:
 *   LIVE_OFFERS      → GET  /api/dealer/offers?month=november
 *   publish          → POST /api/dealer/offers/price-update
 *   add offer        → POST /api/dealer/offers/:id/extras
 */

/** @type {import("./types").LiveOffer[]} */
export const LIVE_OFFERS = [
  { id: "c4", shape: "suv", color: "#F8FAFC", name: "Creta SX(O)", spec: "1.5 Turbo · DCT", price: 2271800, book: 25000, vsOctober: 9000, offers: [{ type: "Special offer", text: "Free ceramic coating", worth: 12000 }, { type: "Cash discount", text: "", worth: 42000 }] },
  { id: "c1", shape: "suv", color: "#64748B", name: "Creta E", spec: "1.5 Petrol · MT", price: 1258400, book: 25000, vsOctober: -4000, offers: [] },
  { id: "c2", shape: "suv", color: "#F8FAFC", name: "Creta S(O)", spec: "1.5 Petrol · IVT", price: 1774800, book: 25000, vsOctober: 0, offers: [] },
  { id: "c3", shape: "suv", color: "#1E3A8A", name: "Creta SX Tech", spec: "1.5 Diesel · AT", price: 2158000, book: 25000, vsOctober: 6500, offers: [] },
  { id: "i1", shape: "hatch", color: "#B91C1C", name: "i20 Asta(O)", spec: "1.2 Petrol · IVT", price: 1142000, book: 20000, vsOctober: -3000, offers: [] },
  { id: "v1", shape: "suv", color: "#0F172A", name: "Venue S(O)", spec: "1.2 Petrol · MT", price: 1134500, book: 21000, vsOctober: 2500, offers: [{ type: "Exchange bonus", text: "", worth: 25000 }] },
];

export const OFFER_TYPES = ["Special offer", "Cash discount", "Exchange bonus", "Corporate bonus", "Free accessories"];

export const UPDATES_PER_MONTH = 2;

/* The three rule cards under the alert. */
export const OFFER_RULES = [
  { title: "2 price updates a month", text: "Each update can change many variants at once. Prices can only go lower until the next round." },
  { title: "Manufacturer price changes don’t count", text: "When the ex-showroom price changes, confirm the new price above — it doesn’t use one of your 2 updates." },
  { title: "Offers any time", text: "Add a discount, special offer or exchange bonus whenever you like. Offers already live stay until month end." },
];
