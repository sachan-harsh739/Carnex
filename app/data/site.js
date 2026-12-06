/* Static sample content for the inner pages. No API calls: frontend demo only. */

export const CAR_DETAILS = {
  "hyundai-creta": {
    tagline: "The mid-size SUV most buyers in Noida shortlist first.",
    colors: [
      { name: "Starry Night", hex: "#1E3A8A" },
      { name: "Abyss Black", hex: "#1E293B" },
      { name: "Atlas White", hex: "#F8FAFC" },
      { name: "Fiery Red", hex: "#9F1239" },
    ],
    variants: [
      { name: "E 1.5 Petrol MT", price: "₹11.1 L" },
      { name: "S(O) 1.5 Petrol IVT", price: "₹15.4 L" },
      { name: "SX(O) 1.5 Turbo DCT", price: "₹20.3 L" },
    ],
    specs: { Engine: "1.5 L petrol / turbo / diesel", Transmission: "MT · IVT · DCT", Mileage: "17 – 21 km/l", Seats: "5" },
  },
  "hyundai-venue": {
    tagline: "A compact SUV that fits city parking and family weekends.",
    colors: [
      { name: "Fiery Red", hex: "#9F1239" },
      { name: "Atlas White", hex: "#F8FAFC" },
      { name: "Titan Grey", hex: "#64748B" },
    ],
    variants: [
      { name: "E 1.2 Petrol MT", price: "₹7.9 L" },
      { name: "S(O) 1.0 Turbo MT", price: "₹10.8 L" },
      { name: "SX(O) 1.0 Turbo DCT", price: "₹13.5 L" },
    ],
    specs: { Engine: "1.2 L petrol / 1.0 L turbo", Transmission: "MT · DCT", Mileage: "18 – 20 km/l", Seats: "5" },
  },
  "hyundai-i20": {
    tagline: "A premium hatchback with a big-car cabin.",
    colors: [
      { name: "Atlas White", hex: "#F8FAFC" },
      { name: "Fiery Red", hex: "#9F1239" },
      { name: "Starry Night", hex: "#1E3A8A" },
    ],
    variants: [
      { name: "Era 1.2 MT", price: "₹7.0 L" },
      { name: "Sportz 1.2 MT", price: "₹8.9 L" },
      { name: "Asta(O) 1.2 IVT", price: "₹11.2 L" },
    ],
    specs: { Engine: "1.2 L petrol", Transmission: "MT · IVT", Mileage: "19 – 20 km/l", Seats: "5" },
  },
  "hyundai-verna": {
    tagline: "A roomy sedan with a turbo option for the highway.",
    colors: [
      { name: "Titan Grey", hex: "#64748B" },
      { name: "Abyss Black", hex: "#1E293B" },
      { name: "Atlas White", hex: "#F8FAFC" },
    ],
    variants: [
      { name: "EX 1.5 MT", price: "₹11.0 L" },
      { name: "SX 1.5 IVT", price: "₹14.2 L" },
      { name: "SX(O) 1.5 Turbo DCT", price: "₹17.5 L" },
    ],
    specs: { Engine: "1.5 L petrol / turbo", Transmission: "MT · IVT · DCT", Mileage: "18 – 20 km/l", Seats: "5" },
  },
  "hyundai-exter": {
    tagline: "A micro SUV with high seating at hatchback prices.",
    colors: [
      { name: "Ranger Khaki", hex: "#FF5500" },
      { name: "Atlas White", hex: "#F8FAFC" },
      { name: "Abyss Black", hex: "#1E293B" },
    ],
    variants: [
      { name: "EX 1.2 MT", price: "₹6.0 L" },
      { name: "S 1.2 AMT", price: "₹8.1 L" },
      { name: "SX(O) Connect AMT", price: "₹10.5 L" },
    ],
    specs: { Engine: "1.2 L petrol / CNG", Transmission: "MT · AMT", Mileage: "19 – 27 km/kg", Seats: "5" },
  },
  "hyundai-alcazar": {
    tagline: "Three rows for bigger families, with captain seats.",
    colors: [
      { name: "Abyss Black", hex: "#1E293B" },
      { name: "Starry Night", hex: "#1E3A8A" },
      { name: "Atlas White", hex: "#F8FAFC" },
    ],
    variants: [
      { name: "Executive 1.5 Turbo MT", price: "₹14.9 L" },
      { name: "Prestige 1.5 Diesel AT", price: "₹18.6 L" },
      { name: "Signature 1.5 Turbo DCT", price: "₹21.7 L" },
    ],
    specs: { Engine: "1.5 L turbo / diesel", Transmission: "MT · AT · DCT", Mileage: "17 – 20 km/l", Seats: "6 / 7" },
  },
};

export const HELP_CATEGORIES = [
  { id: "start", icon: "clock", title: "Getting started", text: "What CARNEX is, cities, brands, cost" },
  { id: "offers", icon: "columns", title: "Offers & stock checks", text: "Monthly offers, stock confirmation, validity" },
  { id: "prices", icon: "lines", title: "Prices & savings", text: "On-road price, charges, how savings work" },
  { id: "booking", icon: "card", title: "Booking, cancellation & refunds", text: "Booking amount, confirmation, refunds" },
  { id: "loans", icon: "home", title: "Loans, insurance & exchange", text: "Partner links, your choices" },
  { id: "delivery", icon: "truck", title: "Delivery & registration", text: "Tracking, home delivery, invoice" },
  { id: "privacy", icon: "shield", title: "Privacy, safety & complaints", text: "Your data, consent, grievances" },
  { id: "dealers", icon: "store", title: "For dealers", text: "Joining, monthly price round, fees" },
];

export const FAQS = [
  {
    q: "Who receives my booking money?",
    a: "You pay CARNEX through Razorpay. We hold your booking amount for 24 hours — your free-cancellation window — and then release it to the dealership you chose.",
    topic: "booking",
    popular: true,
  },
  {
    q: "Is my booking confirmed once I pay?",
    a: "Yes. The dealer confirms your exact car is in stock before you pay, so once your payment goes through the car is reserved for you.",
    topic: "booking",
    popular: true,
  },
  {
    q: "When will I see the dealer’s name?",
    a: "Dealer names stay hidden while you compare, so nobody can pressure you. You see the name, address and contact person 24 hours after you pay the booking amount.",
    topic: "offers",
    popular: true,
  },
  {
    q: "Can I get a refund?",
    a: "Cancel within 24 hours of paying and you get the full booking amount back. After 24 hours the amount has gone to the dealer and is non-refundable.",
    topic: "booking",
    popular: true,
  },
  {
    q: "Are there hidden charges?",
    a: "No. Every offer itemises ex-showroom price, RTO, insurance and any accessories. At delivery we match your invoice line by line against the offer you accepted.",
    topic: "prices",
    popular: true,
  },
  {
    q: "Will dealers call me?",
    a: "Not before you book. Your number stays private while you browse and compare. Only the dealer you book with gets it, and only for that booking.",
    topic: "privacy",
    popular: true,
  },
  {
    q: "Is the cheapest offer always the best?",
    a: "Not always. We also show delivery date, offer validity and each dealer’s reliability score, so you can pick the offer that suits you best.",
    topic: "prices",
    popular: true,
  },
  { q: "Which cities does CARNEX cover?", a: "We are live in Noida and Greater Noida, with more cities coming soon.", topic: "start" },
  { q: "Does CARNEX cost anything for buyers?", a: "No. CARNEX is free for buyers. Dealers pay a fee to take part in the monthly price round.", topic: "start" },
  { q: "How long is an offer valid?", a: "Offers are valid until the end of the month they were made in, unless stock runs out first.", topic: "offers" },
  { q: "Can I bring my own loan or insurance?", a: "Yes. Partner loan and insurance links are optional. You are free to arrange your own.", topic: "loans" },
  { q: "How do I track my delivery?", a: "Your booking has a tracker showing allocation, paperwork, registration and handover, with an update at each step.", topic: "delivery" },
  { q: "How do dealers join?", a: "Authorised showrooms apply on the dealer page. After we verify documents, they can submit prices in the monthly round.", topic: "dealers" },
];

export const DEALER_BENEFITS = [
  { title: "Serious buyers only", text: "Every buyer has a verified email and phone, and their PAN is checked before their first booking." },
  { title: "One fair round a month", text: "Submit your best on-road price in the last 7 days of the month. Nobody sees another dealer’s ranking." },
  { title: "Paid before handover", text: "Booking amounts reach you 24 hours after payment, once the free-cancellation window closes." },
];
