// Seed data for the mock API. Everything lives in memory and is rebuilt by
// `seed()` on start-up and on POST /__mock/reset.

const day = 24 * 3600 * 1000;
const inDays = (n) => new Date(Date.now() + n * day).toISOString().slice(0, 10);

const CARS = [
  {
    slug: "tata-nexon",
    brand: "Tata",
    model: "Nexon",
    bodyType: "suv",
    fuelTypes: ["petrol", "diesel", "electric"],
    transmissions: ["manual", "automatic"],
    seatsMin: 5,
    seatsMax: 5,
    priceMin: 8.0,
    priceMax: 15.6,
    popularity: 98,
    description: "Compact SUV with a 5-star safety rating.",
    colors: [{ name: "Flame Red", hex: "#b3261e" }, { name: "Pristine White", hex: "#f4f4f4" }],
    variants: [
      { id: 101, name: "Smart", engine: "1.2L Turbo Petrol", fuelType: "petrol", transmission: "manual", exShowroomPrice: 800000 },
      { id: 102, name: "Creative+ AMT", engine: "1.2L Turbo Petrol", fuelType: "petrol", transmission: "automatic", exShowroomPrice: 1150000, isMostBooked: true },
    ],
  },
  {
    slug: "maruti-swift",
    brand: "Maruti Suzuki",
    model: "Swift",
    bodyType: "hatch",
    fuelTypes: ["petrol", "cng"],
    transmissions: ["manual", "automatic"],
    seatsMin: 5,
    seatsMax: 5,
    priceMin: 6.5,
    priceMax: 9.6,
    popularity: 95,
    description: "Best-selling hatchback with great mileage.",
    colors: [{ name: "Luster Blue", hex: "#1f4e9c" }, { name: "Solid Fire Red", hex: "#c62828" }],
    variants: [
      { id: 201, name: "LXi", engine: "1.2L Z-Series", fuelType: "petrol", transmission: "manual", exShowroomPrice: 649000 },
      { id: 202, name: "ZXi AGS", engine: "1.2L Z-Series", fuelType: "petrol", transmission: "automatic", exShowroomPrice: 899000, isMostBooked: true },
    ],
  },
  {
    slug: "hyundai-verna",
    brand: "Hyundai",
    model: "Verna",
    bodyType: "sedan",
    fuelTypes: ["petrol"],
    transmissions: ["manual", "automatic"],
    seatsMin: 5,
    seatsMax: 5,
    priceMin: 11.0,
    priceMax: 17.5,
    popularity: 80,
    description: "Feature-packed mid-size sedan.",
    colors: [{ name: "Abyss Black", hex: "#111111" }, { name: "Titan Grey", hex: "#6b6b6b" }],
    variants: [
      { id: 301, name: "EX", engine: "1.5L MPi", fuelType: "petrol", transmission: "manual", exShowroomPrice: 1100000 },
      { id: 302, name: "SX(O) Turbo DCT", engine: "1.5L Turbo GDi", fuelType: "petrol", transmission: "automatic", exShowroomPrice: 1750000, isMostBooked: true },
    ],
  },
  {
    slug: "kia-carens",
    brand: "Kia",
    model: "Carens",
    bodyType: "mpv",
    fuelTypes: ["petrol", "diesel"],
    transmissions: ["manual", "automatic"],
    seatsMin: 6,
    seatsMax: 7,
    priceMin: 10.5,
    priceMax: 19.7,
    popularity: 72,
    description: "Three-row family MPV.",
    colors: [{ name: "Imperial Blue", hex: "#23395d" }, { name: "Glacier White", hex: "#fafafa" }],
    variants: [
      { id: 401, name: "Premium", engine: "1.5L Petrol", fuelType: "petrol", transmission: "manual", exShowroomPrice: 1050000 },
      { id: 402, name: "Luxury Plus DCT", engine: "1.5L Turbo Petrol", fuelType: "petrol", transmission: "automatic", exShowroomPrice: 1970000, isMostBooked: true },
    ],
  },
  {
    slug: "mahindra-xuv700",
    brand: "Mahindra",
    model: "XUV700",
    bodyType: "suv",
    fuelTypes: ["petrol", "diesel"],
    transmissions: ["manual", "automatic"],
    seatsMin: 5,
    seatsMax: 7,
    priceMin: 13.99,
    priceMax: 26.99,
    popularity: 90,
    description: "Flagship SUV with ADAS.",
    colors: [{ name: "Midnight Black", hex: "#0b0b0b" }, { name: "Everest White", hex: "#f7f7f7" }],
    variants: [
      { id: 501, name: "MX", engine: "2.0L mStallion", fuelType: "petrol", transmission: "manual", exShowroomPrice: 1399000 },
      { id: 502, name: "AX7 L AT", engine: "2.2L mHawk Diesel", fuelType: "diesel", transmission: "automatic", exShowroomPrice: 2699000, isMostBooked: true },
    ],
  },
  {
    slug: "tata-tiago-ev",
    brand: "Tata",
    model: "Tiago EV",
    bodyType: "hatch",
    fuelTypes: ["electric"],
    transmissions: ["automatic"],
    seatsMin: 5,
    seatsMax: 5,
    priceMin: 7.99,
    priceMax: 11.89,
    popularity: 70,
    description: "Affordable city EV.",
    colors: [{ name: "Teal Blue", hex: "#1b7f8c" }],
    variants: [
      { id: 601, name: "XE MR", engine: "19.2 kWh", fuelType: "electric", transmission: "automatic", exShowroomPrice: 799000 },
      { id: 602, name: "XZ+ Tech LUX LR", engine: "24 kWh", fuelType: "electric", transmission: "automatic", exShowroomPrice: 1189000, isMostBooked: true },
    ],
  },
];

const DEALERS = [
  { id: 1, maskedName: "Dealer A · Andheri", city: "Mumbai", rating: 4.6 },
  { id: 2, maskedName: "Dealer B · Thane", city: "Mumbai", rating: 4.3 },
  { id: 3, maskedName: "Dealer C · Pune", city: "Pune", rating: 4.8 },
];

const FAQS = [
  { id: 1, category: "booking", popular: true, question: "Is the booking amount refundable?", answer: "Yes, fully refundable until the dealer allocates a car." },
  { id: 2, category: "booking", popular: false, question: "How long does a dealer take to confirm stock?", answer: "Dealers must confirm within 24 hours." },
  { id: 3, category: "payments", popular: true, question: "Which payment methods are supported?", answer: "UPI, net banking and cards." },
  { id: 4, category: "account", popular: false, question: "How do I change my email?", answer: "Go to Account → Settings → Change email." },
];

export function seed() {
  let offerId = 1000;
  const offers = [];
  for (const car of CARS) {
    for (const v of car.variants) {
      for (const d of DEALERS) {
        const discount = 5000 + ((v.id * d.id * 7919) % 40000);
        const onRoadPrice = Math.round(v.exShowroomPrice * 1.14) - discount;
        offers.push({
          id: ++offerId,
          carSlug: car.slug,
          variantId: v.id,
          dealerId: d.id,
          onRoadPrice,
          bookingAmount: 21000,
          discount,
          stockStatus: d.id === 2 ? "on_order" : "in_stock",
          deliveryDate: inDays(d.id === 2 ? 21 : 7),
          validUntil: inDays(14),
        });
      }
    }
  }

  return {
    cars: structuredClone(CARS),
    dealers: structuredClone(DEALERS),
    offers,
    faqs: structuredClone(FAQS),
    users: [
      // Password for every seeded user: Password@123
      { id: 1, email: "buyer@test.com", password: "Password@123", fullName: "Test Buyer", mobile: "9876543210", pincode: "400001", role: "buyer", emailVerified: true },
      { id: 2, email: "unverified@test.com", password: "Password@123", fullName: "New User", mobile: "9876500000", pincode: "411001", role: "buyer", emailVerified: false },
      { id: 3, email: "admin@test.com", password: "Password@123", fullName: "Admin User", mobile: "9000000000", pincode: "400001", role: "admin", emailVerified: true },
    ],
    sessions: new Map(), // token -> userId
    otps: new Map(), // email -> code
    failedLogins: new Map(), // email -> { count, lockedUntil }
    bookings: [],
    tickets: [],
    nextIds: { user: 4, ticket: 1, faq: 5 },
  };
}
