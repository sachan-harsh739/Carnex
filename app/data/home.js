export const BRAND = {
  first: "CAR",
  second: "NEX",
  name: "CARNEX",
  tagline: "Dekho Sab, Chuno Best!",
};

export const LOCATIONS = [
  { city: "Noida", pin: "201301" },
  { city: "Greater Noida", pin: "201310" },
];

import { QUOTE_CARS } from "./after-login/quotes";

export const ROUTES = {
  home: "/",
  // After Login section (see app/(after-login)). Logging in lands on afterLogin.
  afterLogin: "/home",
  myRequests: "/my-requests",
  browse: "/browse",
  login: "/login",
  register: "/register",
  verifyEmail: "/verify-email",
  dealerJoin: "/dealers/join",
  dealerLogin: "/dealers/login",
  dealerDashboard: "/dealer", // signed-in Dealer section (app/dealer)
  dealerPending: "/dealer/pending", // new dealer · waiting for verification
  help: "/help",
  howItWorks: "/#how",
  privacy: "/help?topic=privacy#faq",
  support: "/help#contact",
  car: (slug) => `/cars/${slug}`,
  /*
   * Dealer offers for a public car slug, e.g. "maruti-suzuki-brezza" → "/quotes?car=brezza".
   * Offers live behind login, so public pages send buyers to /login?next=<this>.
   * Cars without an offers page yet fall back to the After Login home.
   */
  offers: (slug) => {
    const short = slug.split("-").pop();
    return QUOTE_CARS[short] ? `/quotes?car=${short}` : "/home";
  },
};

export const NAV_LINKS = [
  { label: "BROWSE CARS", href: ROUTES.browse, match: ["/", "/browse", "/cars"] },
  { label: "SEE DEALER OFFERS", href: ROUTES.login, match: ["/login"] },
  { label: "HOW IT WORKS", href: ROUTES.howItWorks, match: [] },
  { label: "FOR DEALERS", href: ROUTES.dealerJoin, match: ["/dealers"] },
  { label: "HELP", href: ROUTES.help, match: ["/help"] },
];

export const SEARCH_TABS = [
  { id: "budget", label: "By budget" },
  { id: "body", label: "By body" },
  { id: "brand", label: "By brand" },
];

export const BUDGET_OPTIONS = ["₹8 – 12 lakh", "Under ₹8 lakh", "₹12 – 18 lakh", "₹18 lakh +"];
export const BUDGET_IDS = { "Under ₹8 lakh": "u8", "₹8 – 12 lakh": "8-12", "₹12 – 18 lakh": "12-18", "₹18 lakh +": "18p" };
export const BODY_OPTIONS = ["Any body type", "SUV", "Hatchback", "Sedan"];
export const BODY_IDS = { SUV: "suv", Hatchback: "hatch", Sedan: "sedan" };
export const BRAND_OPTIONS = ["Hyundai", "More brands coming soon"];
export const MODEL_OPTIONS = ["All models", "Creta", "Venue", "i20", "Verna", "Exter", "Alcazar"];

export const BODY_TYPES = [
  { id: "suv", label: "SUV", shape: "suv", color: "#1E3A8A", models: "3 models" },
  { id: "hatch", label: "Hatchback", shape: "hatch", color: "#FF5500", models: "2 models" },
  { id: "sedan", label: "Sedan", shape: "sedan", color: "#64748B", models: "1 model" },
];

export const TRUST_POINTS = [
  { icon: "shield", title: "Only verified dealers", text: "Authorised showrooms only" },
  { icon: "lock", title: "Fair monthly offers", text: "Dealers can’t see each other’s ranking" },
  { icon: "list", title: "Every charge itemised", text: "No surprises at the showroom" },
  { icon: "keyhole", title: "Number stays private", text: "Until you book" },
];

export const CAR_CATEGORIES = [
  { id: "popular", label: "Popular" },
  { id: "suv", label: "SUV" },
  { id: "hatch", label: "Hatchback" },
  { id: "sedan", label: "Sedan" },
  { id: "u10", label: "Under ₹10 lakh" },
];

export const CARS = [
  { slug: "hyundai-creta", min: 11.1, max: 20.3, name: "Hyundai Creta", type: "SUV", shape: "suv", color: "#1E3A8A", price: "₹11.1 – 20.3 L", dealers: 5, tags: ["popular", "suv"] },
  { slug: "hyundai-venue", min: 7.9, max: 13.5, name: "Hyundai Venue", type: "Compact SUV", shape: "suv", color: "#9F1239", price: "₹7.9 – 13.5 L", dealers: 4, tags: ["popular", "suv", "u10"] },
  { slug: "hyundai-i20", min: 7.0, max: 11.2, name: "Hyundai i20", type: "Hatchback", shape: "hatch", color: "#F8FAFC", price: "₹7.0 – 11.2 L", dealers: 4, tags: ["popular", "hatch", "u10"] },
  { slug: "hyundai-verna", min: 11.0, max: 17.5, name: "Hyundai Verna", type: "Sedan", shape: "sedan", color: "#64748B", price: "₹11.0 – 17.5 L", dealers: 3, tags: ["popular", "sedan"] },
  { slug: "hyundai-exter", min: 6.0, max: 10.5, name: "Hyundai Exter", type: "Micro SUV", shape: "hatch", color: "#FF5500", price: "₹6.0 – 10.5 L", dealers: 4, tags: ["hatch", "u10"] },
  { slug: "hyundai-alcazar", min: 14.9, max: 21.7, name: "Hyundai Alcazar", type: "7-seat SUV", shape: "suv", color: "#1E293B", price: "₹14.9 – 21.7 L", dealers: 3, tags: ["suv"] },
];

export const BUDGET_RANGES = {
  u8: { label: "Under ₹8 lakh", test: (c) => c.min < 8 },
  "8-12": { label: "₹8 – 12 lakh", test: (c) => c.min < 12 && c.max >= 8 },
  "12-18": { label: "₹12 – 18 lakh", test: (c) => c.min < 18 && c.max >= 12 },
  "18p": { label: "₹18 lakh +", test: (c) => c.max >= 18 },
};

export const BUDGET_TILES = [
  { id: "u8", label: "Under ₹8 lakh", hint: "Exter, i20 base" },
  { id: "8-12", label: "₹8 – 12 lakh", hint: "Most booked", featured: true },
  { id: "12-18", label: "₹12 – 18 lakh", hint: "Creta, Verna" },
  { id: "18p", label: "₹18 lakh +", hint: "Creta top, Alcazar" },
];

export const HOW_STEPS = [
  {
    title: "Browse & pick",
    tag: "2 minutes",
    desc: "Find your car the easy way — every model from all sides and in 360°.",
    you: "Explore photos and the 360° view, then choose variant and colours.",
    us: "Shows only models that several verified dealers near you sell.",
    dealer: "Nothing yet — your number stays private.",
  },
  {
    title: "All offers",
    tag: "Instant",
    desc: "No waiting. Every dealer’s on-road price for your exact variant appears straight away, with the best deals recommended.",
    you: "See every dealer’s offer, with every charge itemised.",
    us: "Our engine recommends the best deals on price, delivery and reliability, and checks every line adds up.",
    dealer: "Competed in the last 7 days of last month to be recommended.",
  },
  {
    title: "Compare",
    tag: "Side by side",
    desc: "Price, delivery date, validity and dealer reliability on one screen.",
    you: "Pick on facts — sort by price or earliest delivery.",
    us: "Hides dealer names until you choose, so nobody can pressure you.",
    dealer: "Can lower its price during the month, never raise it.",
  },
  {
    title: "Book",
    tag: "Stock first",
    desc: "The dealer confirms your exact car is in stock first. Only then do you pay the booking amount — CARNEX holds it for 24 hours before it goes to the dealer.",
    you: "Wait for the stock confirmation, then pay securely through Razorpay.",
    us: "Holds your money for 24 hours so you can cancel for a full refund, then releases it to the dealer.",
    dealer: "Confirms the car is in stock and reserves it within 24 hours, before you pay.",
  },
  {
    title: "Track & drive",
    tag: "To your door",
    desc: "Allocation, paperwork, registration and handover — all in one tracker.",
    you: "Follow each milestone and upload the invoice at delivery.",
    us: "Matches the invoice line by line against your offer.",
    dealer: "Delivers at the agreed price — any extra charge is a breach.",
  },
];

export const DEMO_OFFERS = [
  { dealer: "HiXXXXXR", status: "In stock · 2 Dec", price: "₹22,71,800", best: true },
  { dealer: "GrXXXXXD", status: "In transit · 6 Dec", price: "₹22,75,500" },
  { dealer: "SaXXXXXA", status: "In stock · 28 Nov", price: "₹22,89,400" },
  { dealer: "MoXXXXXS", status: "To order · 12 Dec", price: "₹22,99,500" },
];

export const FOOTER_LINKS = [
  { label: "Browse cars", href: ROUTES.browse, page: "Browse cars" },
  { label: "For dealers", href: ROUTES.dealerJoin, page: "Become a dealer partner" },
  { label: "FAQ", href: ROUTES.help, page: "Help centre" },
  { label: "Privacy & consent", href: ROUTES.privacy, page: "Privacy & consent" },
  { label: "Contact support", href: ROUTES.support, page: "Contact support" },
  { label: "Dealer log in", href: ROUTES.dealerLogin, page: "Dealer & staff log in" },
  { label: "Create account", href: ROUTES.register, page: "Create account" },
];
