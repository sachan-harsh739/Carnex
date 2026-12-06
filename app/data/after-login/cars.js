/*
 * Static car catalogue for the After Login "Browse cars" page (C0) and the
 * logged-in car detail page. Copied from the design's sample data.
 *
 * API-ready: replace CARS with the response of GET /api/cars later.
 * Prices are in lakh (₹1 L = ₹1,00,000).
 */

export const CARS = [
  { name: "Hyundai Creta", slug: "creta", sp: "Free ceramic coating worth ₹12,000", brand: "Hyundai", type: "SUV", body: "SUV", shape: "suv", color: "#1E3A8A", fuel: ["Petrol", "Diesel"], seats: 5, min: 11.1, max: 20.3, dealers: 7, offer: "₹12.4 L", pop: 1, f: ["Sunroof", "ADAS", "360° camera", "Automatic", "Ventilated seats", "6 airbags"] },
  { name: "Tata Nexon", slug: "nexon", sp: "Exchange bonus up to ₹25,000", brand: "Tata", type: "Compact SUV", body: "SUV", shape: "suv", color: "#0F766E", fuel: ["Petrol", "Diesel", "CNG", "Electric"], seats: 5, min: 8.0, max: 15.8, dealers: 6, offer: "₹8.9 L", pop: 2, f: ["Sunroof", "360° camera", "Automatic", "Ventilated seats", "6 airbags"] },
  { name: "Maruti Suzuki Brezza", slug: "brezza", brand: "Maruti Suzuki", type: "Compact SUV", body: "SUV", shape: "suv", color: "#B91C1C", fuel: ["Petrol", "CNG"], seats: 5, min: 8.3, max: 14.1, dealers: 8, offer: "₹9.2 L", pop: 3, f: ["Sunroof", "360° camera", "Automatic", "6 airbags"] },
  { name: "Mahindra XUV700", slug: "xuv700", sp: "Extended warranty 3+2 years free", brand: "Mahindra", type: "7-seat SUV", body: "SUV", shape: "suv", color: "#111827", fuel: ["Petrol", "Diesel"], seats: 7, min: 13.9, max: 26.0, dealers: 5, offer: "₹15.6 L", pop: 4, f: ["Sunroof", "ADAS", "360° camera", "Automatic", "Ventilated seats", "6 airbags"] },
  { name: "Kia Seltos", slug: "seltos", sp: "Free accessories kit worth ₹8,500", brand: "Kia", type: "SUV", body: "SUV", shape: "suv", color: "#64748B", fuel: ["Petrol", "Diesel"], seats: 5, min: 10.9, max: 20.4, dealers: 5, offer: "₹12.1 L", pop: 5, f: ["Sunroof", "ADAS", "360° camera", "Automatic", "Ventilated seats", "6 airbags"] },
  { name: "Maruti Suzuki Swift", slug: "swift", brand: "Maruti Suzuki", type: "Hatchback", body: "Hatchback", shape: "hatch", color: "#1D4ED8", fuel: ["Petrol", "CNG"], seats: 5, min: 6.5, max: 9.6, dealers: 8, offer: "₹7.1 L", pop: 6, f: ["Automatic", "6 airbags"] },
  { name: "Hyundai Venue", slug: "venue", brand: "Hyundai", type: "Compact SUV", body: "SUV", shape: "suv", color: "#9F1239", fuel: ["Petrol", "Diesel"], seats: 5, min: 7.9, max: 13.5, dealers: 6, offer: "₹8.7 L", pop: 7, f: ["Sunroof", "ADAS", "Automatic", "6 airbags"] },
  { name: "Honda City", slug: "city", sp: "Corporate bonus ₹15,000", brand: "Honda", type: "Sedan", body: "Sedan", shape: "sedan", color: "#E5E7EB", fuel: ["Petrol"], seats: 5, min: 11.8, max: 16.2, dealers: 4, offer: "₹12.9 L", pop: 8, f: ["Sunroof", "ADAS", "Automatic", "6 airbags"] },
  { name: "Toyota Innova Hycross", slug: "innova", brand: "Toyota", type: "MPV", body: "MPV", shape: "suv", color: "#F8FAFC", fuel: ["Petrol"], seats: 7, min: 19.1, max: 30.9, dealers: 4, offer: "₹20.3 L", pop: 9, f: ["Sunroof", "ADAS", "Automatic", "Ventilated seats", "6 airbags"] },
  { name: "Tata Punch", slug: "punch", brand: "Tata", type: "Micro SUV", body: "SUV", shape: "hatch", color: "#EA580C", fuel: ["Petrol", "CNG", "Electric"], seats: 5, min: 6.1, max: 10.2, dealers: 6, offer: "₹6.6 L", pop: 10, f: ["Sunroof", "Automatic", "6 airbags"] },
  { name: "Hyundai i20", slug: "i20", brand: "Hyundai", type: "Hatchback", body: "Hatchback", shape: "hatch", color: "#F8FAFC", fuel: ["Petrol"], seats: 5, min: 7.0, max: 11.2, dealers: 5, offer: "₹7.6 L", pop: 11, f: ["Sunroof", "Automatic", "6 airbags"] },
  { name: "MG Windsor EV", slug: "windsor", sp: "Free home charger installation", brand: "MG", type: "Crossover", body: "SUV", shape: "hatch", color: "#047857", fuel: ["Electric"], seats: 5, min: 13.5, max: 15.5, dealers: 3, offer: "₹13.9 L", pop: 12, f: ["Sunroof", "360° camera", "Automatic", "Ventilated seats", "6 airbags"] },
];

/* Filter options shown in the Browse page's filter panel. */
export const BRANDS = ["Hyundai", "Maruti Suzuki", "Tata", "Mahindra", "Kia", "Toyota", "Honda", "MG"];
export const FEATURES = ["Sunroof", "ADAS", "360° camera", "Automatic", "Ventilated seats", "6 airbags"];
export const BODIES = ["All", "SUV", "Hatchback", "Sedan", "MPV"];
export const FUELS = ["All", "Petrol", "Diesel", "CNG", "Electric"];
export const BUDGETS = [
  { value: 99, label: "Any budget" },
  { value: 10, label: "Under ₹10 L" },
  { value: 15, label: "Under ₹15 L" },
  { value: 20, label: "Under ₹20 L" },
];
export const SORTS = [
  { value: "pop", label: "Most popular" },
  { value: "low", label: "Price: low to high" },
  { value: "high", label: "Price: high to low" },
  { value: "dealers", label: "Most dealers" },
];
/* "Popular:" quick-search chips under the search bar. `q` is what gets typed in. */
export const QUICK_SEARCHES = [
  { label: "Creta", q: "Creta" },
  { label: "Sunroof", q: "Sunroof" },
  { label: "Electric", q: "Electric" },
  { label: "Tata", q: "Tata" },
  { label: "7 seats", q: "7-seat" },
];

/* Cars saved to the wishlist when the session starts (matches the design). */
export const INITIAL_WISHLIST = ["xuv700", "seltos", "city"];

/* ---------- Car detail (logged in) ---------- */

/* The 8 photo angles. `key` is the CarArt view used to draw each one. */
export const PHOTO_VIEWS = [
  { key: "front", label: "Front" },
  { key: "front34", label: "Front ¾" },
  { key: "left", label: "Left side" },
  { key: "rear34", label: "Rear ¾" },
  { key: "rear", label: "Rear" },
  { key: "right", label: "Right side" },
  { key: "top", label: "Top" },
  { key: "interior", label: "Interior" },
];

export const DETAIL_COLORS = [
  { name: "Atlas White", hex: "#F8FAFC" },
  { name: "Abyss Black", hex: "#1E293B" },
  { name: "Titan Grey", hex: "#64748B" },
  { name: "Fiery Red", hex: "#9F1239" },
  { name: "Starry Night", hex: "#1E3A8A" },
];

/*
 * Extra detail per car. The design only shows the Creta in full, so the other
 * cars fall back to the shared parts of the page (photos, price box, offers).
 */
export const CAR_DETAILS = {
  creta: {
    tag: "SUV · 5 seats",
    powertrains: "Petrol · Turbo petrol · Diesel · MT / IVT / DCT / AT",
    variants: [
      { name: "E", engine: "1.5 Petrol", gearbox: "Manual", price: "₹11,10,900" },
      { name: "S(O)", engine: "1.5 Petrol", gearbox: "IVT", price: "₹15,82,400" },
      { name: "SX Tech", engine: "1.5 Diesel", gearbox: "Automatic", price: "₹19,35,000" },
      { name: "SX(O)", engine: "1.5 Turbo petrol", gearbox: "DCT", price: "₹20,19,900", popular: true },
    ],
    specs: [
      ["Engines", "1.5 P · 1.5 Turbo · 1.5 D"],
      ["Seats", "5"],
      ["Boot space", "[litres]"],
      ["Claimed mileage", "[km/l by variant]"],
    ],
  },
};
