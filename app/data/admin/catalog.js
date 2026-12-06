/*
 * Mock data for "Catalog & prices" (A7).
 * Later: GET /admin/catalog (models + variants) and
 *        POST /admin/price-changes (the "Send for approval" step).
 */

const V = (name, spec, price, next, offers) => ({ name, spec, price, next, offers });

export const CATALOG_BRAND = "HYUNDAI";
export const DEFAULT_MODEL = "venue";

/** @type {import("./types").CatalogModel[]} */
export const CATALOG_MODELS = [
  {
    id: "creta", name: "Creta", body: "SUV · 5 seats", shape: "suv", color: "#F8FAFC", count: 18, photos: "8 / 8", spin: "36 / 36", colours: 7,
    variants: [V("E", "Petrol · MT", 1110900, 0, 4), V("S", "Petrol · MT", 1342000, 0, 3), V("S(O)", "Petrol · IVT", 1582400, 0, 5), V("SX Tech", "Diesel · AT", 1935000, 0, 3), V("SX(O)", "Turbo petrol · DCT", 2019900, 0, 6), V("SX(O) Knight", "Turbo petrol · DCT", 2049900, 0, 2)],
  },
  {
    id: "venue", name: "Venue", body: "Compact SUV · 5 seats", shape: "suv", color: "#0F172A", count: 14, photos: "8 / 8", spin: "36 / 36", colours: 6, from: "28 Nov", offerCount: 38,
    // 9 more Venue variants (not listed here) are also changing price.
    hiddenChanging: 9,
    variants: [V("E 1.2", "Petrol · MT", 794100, 804100, 3), V("S 1.2", "Petrol · MT", 889000, 901000, 4), V("S(O) 1.2", "Petrol · MT", 999000, 1014000, 6), V("SX 1.0 Turbo", "Turbo petrol · DCT", 1244600, 1262600, 5), V("SX(O) 1.0 Turbo", "Turbo petrol · DCT", 1362000, 1382000, 6), V("N Line N8", "Turbo petrol · DCT", 1389000, 0, 2)],
  },
  {
    id: "i20", name: "i20", body: "Hatchback · 5 seats", shape: "hatch", color: "#B91C1C", count: 11, photos: "8 / 8", spin: "36 / 36", colours: 6,
    variants: [V("Era", "Petrol · MT", 704000, 0, 2), V("Sportz", "Petrol · MT", 838000, 0, 3), V("Asta(O)", "Petrol · IVT", 1118000, 0, 4)],
  },
  {
    id: "verna", name: "Verna", body: "Sedan · 5 seats", shape: "sedan", color: "#64748B", count: 12, photos: "8 / 8", spin: "36 / 36", colours: 7,
    variants: [V("EX", "Petrol · MT", 1107000, 0, 2), V("SX", "Petrol · IVT", 1452000, 0, 3), V("SX(O) Turbo", "Turbo petrol · DCT", 1641000, 0, 4)],
  },
  {
    id: "exter", name: "Exter", body: "Micro SUV · 5 seats", shape: "suv", color: "#1D4ED8", count: 14, photos: "8 / 8", spin: "24 / 36", colours: 8,
    variants: [V("EX", "Petrol · MT", 600000, 0, 3), V("SX", "Petrol · AMT", 849000, 0, 4), V("SX(O) Connect", "Petrol · AMT", 942600, 0, 3)],
  },
  {
    id: "alcazar", name: "Alcazar", body: "SUV · 6/7 seats", shape: "suv", color: "#1E293B", count: 9, photos: "6 / 8", spin: "—", colours: 5,
    variants: [V("Executive", "Turbo petrol · MT", 1499000, 0, 1), V("Prestige", "Diesel · AT", 1985000, 0, 2), V("Signature", "Diesel · AT", 2155000, 0, 1)],
  },
];

/** Step 1 of the price-change drawer. */
export const PRICE_CHANGE_MODES = [
  {
    id: "shift",
    t: "Shift every offer by the same amount (recommended)",
    d: "Each dealer’s discount stays the same, so offers keep their order. Dealers confirm within 24 hours. Doesn’t count toward their 2 monthly price updates.",
  },
  {
    id: "round",
    t: "Pause offers and open a 48-hour mini round",
    d: "Dealers re-enter prices for the changed variants. Use for big changes or new variants.",
  },
];

/** People told about a price change (shown in the drawer header + switch). */
export const PRICE_CHANGE_AUDIENCE = { dealers: 6, buyers: 212, protectedBookings: 9, circular: "11 Dec", uploadedBy: "Kunal" };
