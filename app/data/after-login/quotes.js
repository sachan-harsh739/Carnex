/*
 * Dealer offers ("quotes") for the offers page (design screen C3).
 *
 * Each dealer sends a line-by-line on-road offer. The numbers below are the
 * Creta SX(O) offers; for other cars every line is scaled by the car's
 * ex-showroom price, just like the design's sample logic.
 *
 * API-ready: GET /api/cars/:slug/offers would return DEALER_OFFERS-shaped
 * data already priced for that car; buildOffers() would then only add the
 * computed fields (total, score, …).
 */

/* Cars that have an offers page. `ex` = ex-showroom price in rupees. */
export const QUOTE_CARS = {
  creta: { name: "Hyundai Creta", variant: "SX(O) 1.5 Turbo DCT", sub: "Petrol · Automatic · Atlas White", ex: 2019900 },
  nexon: { name: "Tata Nexon", variant: "Creative+ S DCA", sub: "Petrol · Automatic · Daytona Grey", ex: 1249000 },
  brezza: { name: "Maruti Suzuki Brezza", variant: "ZXi+ AT", sub: "Petrol · Automatic · Sizzling Red", ex: 1314000 },
  xuv700: { name: "Mahindra XUV700", variant: "AX7 L Diesel AT", sub: "Diesel · Automatic · Midnight Black", ex: 2479000 },
  seltos: { name: "Kia Seltos", variant: "GTX+ 1.5 Turbo DCT", sub: "Petrol · Automatic · Gravity Grey", ex: 1965000 },
  swift: { name: "Maruti Suzuki Swift", variant: "ZXi+ AMT", sub: "Petrol · Automatic · Luster Blue", ex: 914000 },
  venue: { name: "Hyundai Venue", variant: "SX 1.0 Turbo DCT", sub: "Petrol · Automatic · Abyss Black", ex: 1229000 },
  city: { name: "Honda City", variant: "ZX CVT", sub: "Petrol · Automatic · Platinum White", ex: 1606000 },
  innova: { name: "Toyota Innova Hycross", variant: "ZX(O) Hybrid", sub: "Strong hybrid · Automatic · Silver", ex: 3098000 },
  punch: { name: "Tata Punch", variant: "Creative AMT", sub: "Petrol · Automatic · Tornado Blue", ex: 959000 },
  i20: { name: "Hyundai i20", variant: "Asta(O) 1.2 IVT", sub: "Petrol · Automatic · Fiery Red", ex: 1118000 },
  verna: { name: "Hyundai Verna", variant: "SX(O) 1.5 Turbo DCT", sub: "Petrol · Automatic · Typhoon Silver", ex: 1641000 },
  windsor: { name: "MG Windsor EV", variant: "Essence", sub: "Electric · Automatic · Starburst Black", ex: 1550000 },
};

const CRETA_EX = 2019900;

/*
 * The five dealers (names masked until 24h after payment).
 *   chg  – change vs this dealer's October offer (− = cheaper now)
 *   d    – delivery date as a day-of-year number (for sorting/filtering)
 *   sp   – special offers; `c: true` means conditional (not in the total)
 *   l    – offer lines in rupees (ex-showroom, discount, OEM benefit, RTO,
 *          insurance, accessories, warranty, handling)
 */
export const DEALER_OFFERS = [
  {
    id: "A", mask: "HiXXXXXR", chg: -6500, rating: 4.7, reviews: 212,
    sp: [{ t: "Free ceramic coating", v: "worth ₹12,000" }, { t: "5-year roadside assistance", v: "worth ₹4,500" }],
    rel: "96% delivered on time, no breaches (90 days)", stock: "In stock", del: "2 Dec", d: 336, valid: "Till 30 Nov", book: 25000, home: true,
    l: { ex: 2019900, disc: 42000, oem: 20000, rto: 224600, ins: 79800, acc: 9500, warr: 0, hand: 0 },
  },
  {
    id: "B", mask: "SaXXXXXA", chg: 0, rating: 4.3, reviews: 168,
    sp: [{ t: "Exchange bonus on your old car", v: "₹25,000", c: true }],
    rel: "91% delivered on time (90 days)", stock: "In stock", del: "1 Dec", d: 335, valid: "Till 30 Nov", book: 21000, home: true,
    l: { ex: 2019900, disc: 30000, oem: 20000, rto: 224600, ins: 72400, acc: 18000, warr: 0, hand: 4500 },
  },
  {
    id: "D", mask: "GrXXXXXD", chg: 4000, rating: 4.5, reviews: 141,
    sp: [{ t: "Corporate employee bonus", v: "₹15,000", c: true }],
    rel: "94% delivered on time (90 days)", stock: "In transit", del: "6 Dec", d: 340, valid: "Till 30 Nov · while stock lasts", book: 25000, home: true,
    l: { ex: 2019900, disc: 25000, oem: 20000, rto: 224600, ins: 76000, acc: 0, warr: 0, hand: 0 },
  },
  {
    id: "F", mask: "AuXXXXXA", chg: -8000, rating: 4.8, reviews: 256,
    sp: [{ t: "Free accessories kit + first service", v: "worth ₹8,500" }],
    rel: "97% delivered on time (90 days)", stock: "In stock", del: "30 Nov", d: 334, valid: "Till 30 Nov", book: 25000, home: true,
    l: { ex: 2019900, disc: 36000, oem: 20000, rto: 224600, ins: 77200, acc: 9500, warr: 0, hand: 0 },
  },
  {
    id: "G", mask: "BhXXXXXI", chg: 3000, rating: 3.8, reviews: 74, sp: [],
    rel: "82% delivered on time (90 days)", stock: "To order", del: "15 Dec", d: 349, valid: "Till 30 Nov", book: 20000, home: false,
    l: { ex: 2019900, disc: 18000, oem: 20000, rto: 224600, ins: 81000, acc: 15000, warr: 0, hand: 6000 },
  },
];

/* Starting chat messages with each dealer (who: "me" or "dealer"). */
export const CHAT_THREADS = {
  A: [
    { me: true, text: "Hi, is Atlas White available for delivery before 5 Dec?", at: "10:02 AM" },
    { me: false, text: "Yes, we have 2 units in Atlas White. Delivery on 2 Dec is possible.", at: "10:06 AM" },
    { me: false, text: "For a better deal call me on 98765 43210 or visit our showroom at Sector 63 plot 14", at: "10:07 AM" },
    { me: true, text: "Does the price include floor mats?", at: "10:09 AM" },
    { me: false, text: "Yes, mats and mud flaps are in the accessories line of the offer.", at: "10:11 AM" },
  ],
  B: [{ me: false, text: "Hello! Abyss Black is in stock and can be delivered on 1 Dec.", at: "9:40 AM" }],
  D: [{ me: false, text: "Car is in transit. Pay cash directly and I can add a ₹5,000 extra discount.", at: "Yesterday" }],
  F: [{ me: false, text: "Hello! Delivery possible by 30 Nov for both colours.", at: "8:55 AM" }],
  G: [],
};

export const QUICK_REPLIES = ["Is it in stock?", "Earliest delivery date?", "What is in the accessories line?"];

/* Options for the Filters panel. Delivery values are day-of-year numbers. */
export const FILTER_OPTIONS = {
  stock: [
    { value: "any", label: "Any" },
    { value: "In stock", label: "In stock" },
    { value: "In transit", label: "In transit" },
    { value: "To order", label: "To order" },
  ],
  del: [
    { value: "any", label: "Any date" },
    { value: "334", label: "30 Nov" },
    { value: "336", label: "2 Dec" },
    { value: "340", label: "6 Dec" },
    { value: "346", label: "12 Dec" },
  ],
  max: [
    { value: "any", label: "No limit" },
    { value: "2275000", label: "Up to ₹22.75 L" },
    { value: "2290000", label: "Up to ₹22.90 L" },
    { value: "2300000", label: "Up to ₹23.00 L" },
  ],
  home: [
    { value: "any", label: "Any" },
    { value: "home", label: "Home delivery" },
    { value: "pickup", label: "Showroom pickup" },
  ],
  rel: [
    { value: "any", label: "Any" },
    { value: "95", label: "95%+ on time" },
    { value: "90", label: "90%+ on time" },
  ],
};

/* ---------- Calculations ---------- */

const inr = (n) => "₹" + Math.round(n).toLocaleString("en-IN");
const sum = (l) => l.ex - l.disc - l.oem + l.rto + l.ins + l.acc + l.warr + l.hand;
export const relPct = (x) => Number(/(\d+)%/.exec(x.rel)?.[1] || 80);
/* Value of the free (non-conditional) extras, e.g. "worth ₹12,000" → 12000. */
const extrasValue = (x) => x.sp.filter((o) => !o.c).reduce((a, o) => a + (Number(o.v.replace(/[^0-9]/g, "")) || 0), 0);

/*
 * buildOffers(slug) — prepares everything the offers page shows for one car:
 * scaled offers with totals and scores, the 3 recommended picks, the median,
 * and the 6-month price trend.
 */
export function buildOffers(slug) {
  const car = QUOTE_CARS[slug] || QUOTE_CARS.creta;
  const fx = car.ex / CRETA_EX; // price scale vs the Creta sample data

  // 1. Scale each dealer's lines to this car (rounded to ₹100).
  const offers = DEALER_OFFERS.map((x) => {
    const l = {};
    Object.keys(x.l).forEach((k) => (l[k] = k === "ex" ? car.ex : Math.round((x.l[k] * fx) / 100) * 100));
    return { ...x, l, chg: Math.round(x.chg * fx), total: sum(l) };
  });

  // 2. Stats used for scoring.
  const totals = offers.map((o) => o.total).sort((a, b) => a - b);
  const n = totals.length;
  const median = n % 2 ? totals[(n - 1) / 2] : (totals[n / 2 - 1] + totals[n / 2]) / 2;
  const [tMin, tMax] = [totals[0], totals[n - 1]];
  const days = offers.map((o) => o.d);
  const [dMin, dMax] = [Math.min(...days), Math.max(...days)];
  const maxExtras = Math.max(1, ...offers.map(extrasValue));
  const STOCK_POINTS = { "In stock": 1, "In transit": 0.6, "To order": 0.2 };

  // 3. "Best overall" score (0–100): price matters most, then extras, rating,
  //    on-time record, delivery speed and stock.
  offers.forEach((x) => {
    x.score = Math.round(
      100 *
        (0.35 * (tMax === tMin ? 1 : (tMax - x.total) / (tMax - tMin)) +
          0.15 * (extrasValue(x) / maxExtras) +
          0.15 * Math.max(0, Math.min(1, (x.rating - 3) / 2)) +
          0.15 * Math.max(0, (relPct(x) - 70) / 30) +
          0.1 * (dMax === dMin ? 1 : (dMax - x.d) / (dMax - dMin)) +
          0.1 * (STOCK_POINTS[x.stock] || 0))
    );
    x.best = x.total === tMin;
  });

  // 4. Pick the three recommendations (one dealer can earn several tags).
  const byScore = [...offers].sort((a, b) => b.score - a.score);
  const cheapest = [...offers].sort((a, b) => a.total - b.total)[0];
  const fastest = offers.filter((x) => x.stock === "In stock").sort((a, b) => a.d - b.d || a.total - b.total)[0];
  const picks = [];
  const addPick = (x, tag) => {
    const found = picks.find((p) => p.offer.id === x.id);
    if (found) found.tags.push(tag);
    else picks.push({ offer: x, tags: [tag] });
  };
  addPick(byScore[0], "BEST OVERALL");
  addPick(cheapest, "LOWEST PRICE");
  if (fastest) addPick(fastest, "FASTEST DELIVERY");
  if (picks.length < 3) {
    const next = byScore.find((x) => !picks.some((p) => p.offer.id === x.id));
    if (next) addPick(next, "GREAT VALUE");
  }

  // 5. "Why we picked it" bullets (max 3 each).
  picks.forEach((p) => {
    const x = p.offer;
    const why = [];
    if (median - x.total > 0) why.push(`${inr(median - x.total)} below the median offer`);
    if (x.id === cheapest.id) why.push(`Lowest total on-road price of all ${n} offers`);
    if (fastest && x.id === fastest.id) why.push(`Earliest in-stock delivery (${x.del})`);
    if (x.rating >= 4.5) why.push(`Rated ${x.rating.toFixed(1)} by ${x.reviews} buyers`);
    if (extrasValue(x)) why.push(`Extras worth ${inr(extrasValue(x))} included`);
    if (relPct(x) >= 94) why.push(`${relPct(x)}% on-time delivery record`);
    if (!x.l.hand && !x.l.warr) why.push("No handling charge or add-on warranty");
    p.why = why.slice(0, 3);
  });
  offers.forEach((x) => (x.reco = picks.some((p) => p.offer.id === x.id)));

  // 6. Price trend: lowest offer for the last 6 months (sample differences).
  const MONTHS = ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov"];
  const values = [41000, 36500, 52000, 18000, 9500, 0].map((diff) => tMin + Math.round((diff * fx) / 100) * 100);
  const hi = Math.max(...values);
  const trend = {
    months: MONTHS,
    values,
    note: `Lowest offer is ${inr(values[4] - values[5])} below October and ${inr(hi - values[5])} below the 6-month high (${MONTHS[values.indexOf(hi)]}).`,
    aria: "Lowest on-road offer by month: " + values.map((v, i) => `${MONTHS[i]} ${inr(v)}`).join(", "),
  };

  return { car, offers, picks, median, minTotal: tMin, trend, priceRise: inr(car.ex * 0.02) };
}
