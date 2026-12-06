/*
 * Mock data for Inventory (D0c): stock by variant and colour.
 *
 * API-ready:
 *   INVENTORY        → GET   /api/dealer/inventory
 *   + / − / Pause    → PATCH /api/dealer/inventory/:id  { units, paused }
 */

/** @type {import("./types").InventoryUnit[]} */
export const INVENTORY = [
  { id: "a", shape: "suv", spec: "1.5 Turbo · DCT", yard: "Bay A · 3", name: "Creta SX(O)", colour: "Atlas White", sw: "#F8FAFC", units: 2, transit: "1 · ETA 20 Dec", booked: 3 },
  { id: "b", shape: "suv", spec: "1.5 Turbo · DCT", yard: "Bay A · 7", name: "Creta SX(O)", colour: "Abyss Black", sw: "#0F172A", units: 1, transit: "—", booked: 1 },
  { id: "c", shape: "suv", spec: "1.5 Petrol · MT", yard: "Bay B · 2", name: "Creta E", colour: "Titan Grey", sw: "#64748B", units: 1, transit: "—", booked: 1 },
  { id: "d", shape: "suv", spec: "1.5 Petrol · IVT", yard: "—", name: "Creta S(O)", colour: "Atlas White", sw: "#F8FAFC", units: 0, transit: "2 · ETA 18 Dec", booked: 2 },
  { id: "e", shape: "suv", spec: "1.5 Diesel · AT", yard: "—", name: "Creta SX Tech", colour: "Starry Night", sw: "#1E3A8A", units: 0, transit: "To order · 21 days", booked: 0 },
  { id: "f", shape: "hatch", spec: "1.2 Petrol · IVT", yard: "Bay C · 1–5", name: "i20 Asta(O)", colour: "Fiery Red", sw: "#B91C1C", units: 5, transit: "—", booked: 0 },
  { id: "g", shape: "suv", spec: "1.2 Petrol · MT", yard: "Bay B · 9", name: "Venue S(O)", colour: "Abyss Black", sw: "#0F172A", units: 2, transit: "3 · ETA 22 Dec", booked: 0 },
];

export const BOOKED_THIS_MONTH = 7;

export const INVENTORY_FILTERS = [
  { id: "all", label: "All" },
  { id: "stock", label: "In stock" },
  { id: "low", label: "Low stock" },
  { id: "hidden", label: "Hidden" },
];

export const INVENTORY_RULES = [
  { title: "0 units = hidden", text: "Buyers stop seeing that colour the moment stock hits 0. Units in transit show as “To order” with their ETA." },
  { title: "Bookings are always honoured", text: "Marking sold out never cancels a paid booking. Showing “sold out” while selling the same car to walk-ins counts as a breach." },
  { title: "Stock confirmation uses this", text: "When a buyer picks your offer, you confirm stock from these units and reserve a VIN." },
];
