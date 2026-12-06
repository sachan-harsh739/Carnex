/*
 * Platform rules & settings mock data.
 * Later: GET /api/super-admin/rules?city=noida and
 *        POST /api/super-admin/rules/change-requests (needs a 2nd approver)
 *
 * How the page reads this:
 *   RULE_DEFAULTS — the current value of every setting (one flat object).
 *   RULE_SECTIONS — the white cards, in order. Each row says which setting
 *                   it edits (`k`) and how to draw it:
 *       num    — number box with an optional unit after it ("days of month")
 *                prefix "₹" puts a rupee sign before the box; w = box width
 *       range  — two number boxes "₹[from] to ₹[to]"
 *       select — dropdown (options)
 *       check  — tick box
 *       chip   — fixed label (not editable here)
 *       note   — grey help text
 *       payment / weights — special blocks drawn by the page
 */

export const RULE_DEFAULTS = {
  roundDays: 7,
  offersShown: 4,
  minGroups: 2,
  liveChanges: "Up or down · unlimited until round closes",
  bookingMin: 5000,
  bookingMax: 51000,
  oemChange: "Shift offers by same amount",
  confirmHours: 24,
  protectPaid: true,
  pauseAtZero: true,
  updatesPerMonth: 2,
  walkIn: "Breach · reliability −10",
  tolerance: 2,
  minValidity: 72,
  onePerGroup: true,
  excludeOem: true,
  stockHours: 24,
  payWithin: 48,
  refundWindow: 24,
  letterHours: 24,
  revealHours: 24,
  holdHours: 24,
  refundDays: 7,
  freeCancelDays: 15,
  wPrice: 35,
  wOffers: 15,
  wRatings: 15,
  wPerformance: 15,
  wDelivery: 10,
  wStock: 10,
  savingsBase: "Median of offers from different dealer groups",
  declines: 3,
  newDealerCap: 5,
  lookBack: 90,
  feeHatch: 3000,
  feeSedan: 4000,
  feeSuv: 5000,
  feeGst: 18,
};

/* Ranking weights (must add up to 100%). */
export const RULE_WEIGHTS = [
  { k: "wPrice", label: "Total on-road price" },
  { k: "wOffers", label: "Offers, special offers & extras" },
  { k: "wRatings", label: "Buyer ratings" },
  { k: "wPerformance", label: "Past performance (on-time, no breaches)" },
  { k: "wDelivery", label: "Delivery time" },
  { k: "wStock", label: "Stock availability" },
];

/* Booking payment modes (switching needs a 2nd Super Admin). */
export const PAYMENT_MODES = {
  direct: {
    t: "Direct to dealer",
    tag: "TRIAL",
    d: "Buyer pays the dealership directly. CARNEX never touches the money and earns only the dealer success fee. Dealer refunds cancellations within 24 hours of payment.",
  },
  hold: {
    t: "CARNEX holds 24 hours",
    tag: "NEEDS GSTIN",
    d: "Buyer pays CARNEX via Razorpay. CARNEX holds it for the 24-hour refund window, then releases it to the dealer — non-refundable after that.",
  },
};
export const PAYMENT_LIVE = "direct";

/** @type {import("./types").RuleSection[]} */
export const RULE_SECTIONS = [
  {
    title: "Monthly price round",
    rows: [
      { type: "num", k: "roundDays", label: "Round runs in the last", unit: "days of month" },
      { type: "num", k: "offersShown", label: "Offers shown to buyers per variant", unit: "top" },
      { type: "num", k: "minGroups", label: "Min. dealer groups per variant", unit: "groups" },
      {
        type: "select",
        k: "liveChanges",
        label: "Price changes while round is live",
        options: ["Up or down · unlimited until round closes", "Only lower · unlimited", "Any · up to 3"],
      },
      { type: "chip", label: "Dealers see their ranking", text: "Never · hidden from dealers", bg: "#F1F5F9", fg: "#334155" },
      { type: "range", from: "bookingMin", to: "bookingMax", label: "Booking amount dealers can set" },
    ],
  },
  {
    title: "Mid-month changes",
    rows: [
      { type: "select", k: "oemChange", label: "Manufacturer price change", options: ["Shift offers by same amount", "Pause & 48h mini round"] },
      { type: "num", k: "confirmHours", label: "Dealer must confirm new price within", unit: "hours" },
      { type: "check", k: "protectPaid", label: "Protect buyers who paid before the change" },
      { type: "check", k: "pauseAtZero", label: "Pause offer automatically at 0 units" },
      { type: "num", k: "updatesPerMonth", label: "Price updates per month after the round (only lower)", unit: "updates" },
      { type: "select", k: "walkIn", label: "“Sold out” but sold to walk-in", options: ["Breach · reliability −10", "Warning only"] },
    ],
  },
  {
    title: "Offer validation",
    rows: [
      { type: "num", k: "tolerance", label: "Ex-showroom tolerance vs reference", unit: "%" },
      { type: "num", k: "minValidity", label: "Minimum offer validity", unit: "hours" },
      { type: "check", k: "onePerGroup", label: "Count one offer per dealer group" },
      { type: "check", k: "excludeOem", label: "Exclude conditional OEM benefits from ranking" },
    ],
  },
  {
    title: "Booking & refunds",
    rows: [
      { type: "payment" },
      { type: "num", k: "stockHours", label: "Stock confirmation (before payment)", unit: "hours" },
      { type: "num", k: "payWithin", label: "Buyer pays booking amount within", unit: "hours of stock confirmation" },
      { type: "num", k: "refundWindow", label: "Full-refund window after payment", unit: "hours" },
      { type: "num", k: "letterHours", label: "Dealer sends allocation letter (VIN + 5 photos) within", unit: "hours after payment" },
      { type: "num", k: "revealHours", label: "Reveal dealer name & contact", unit: "hours after payment" },
      // Only one of the next two groups shows, depending on the live payment mode.
      { type: "num", k: "holdHours", label: "CARNEX holds booking amount for", unit: "hours", when: "hold" },
      { type: "chip", label: "Release to dealer after hold", text: "Automatic · then non-refundable", bg: "#DBEAFE", fg: "#1E3A8A", when: "hold" },
      { type: "num", k: "refundDays", label: "Dealer must refund cancelled bookings within", unit: "work days", when: "direct" },
      { type: "num", k: "freeCancelDays", label: "Delay that allows free cancel", unit: "days" },
    ],
  },
  {
    title: "Ranking & savings · method v2 (overall value)",
    rows: [
      {
        type: "note",
        text: "Dealers are ranked by overall value to the buyer, not price alone. Only eligible offers are ranked (valid, unexpired, active dealer). Weights must add up to 100%.",
      },
      { type: "weights" },
      {
        type: "note",
        text: "Conditional bonuses (exchange, corporate) are shown to buyers but not scored. Dealers can’t pay to rank higher. New dealers get a neutral rating until 5 delivered bookings.",
      },
      {
        type: "select",
        k: "savingsBase",
        label: "Savings shown against",
        stacked: true,
        options: ["Median of offers from different dealer groups", "Highest eligible offer"],
      },
      { type: "note", text: "Needs at least 2 eligible offers. Changing this creates method v2; old comparisons keep v1." },
    ],
  },
  {
    title: "Dealer discipline",
    rows: [
      { type: "num", k: "declines", label: "Declines before suspension (90 days)" },
      { type: "num", k: "newDealerCap", label: "Limited bookings for new dealers" },
      { type: "num", k: "lookBack", label: "Reliability look-back", unit: "days" },
    ],
  },
  {
    title: "Platform fee (paid by dealer after each delivery)",
    rows: [
      { type: "num", k: "feeHatch", label: "Hatchback", prefix: "₹", unit: "+ GST", w: 110 },
      { type: "num", k: "feeSedan", label: "Sedan", prefix: "₹", unit: "+ GST", w: 110 },
      { type: "num", k: "feeSuv", label: "SUV / MUV", prefix: "₹", unit: "+ GST", w: 110 },
      { type: "num", k: "feeGst", label: "GST on platform fee", unit: "%" },
      { type: "chip", label: "Booking closes only after", text: "Fee paid + invoice + handover photo verified", bg: "#DBEAFE", fg: "#1E3A8A" },
    ],
  },
];
