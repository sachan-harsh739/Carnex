/* Formatting helpers shared by server and browser code. */

const inr = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

/** 1110900 → "₹11,10,900" */
export const formatINR = (rupees) => `₹${inr.format(Math.round(Number(rupees) || 0))}`;

/** 1110900 → "11.1" (lakh, one decimal) */
const lakh = (rupees) => (Math.round(Number(rupees) / 10000) / 10).toFixed(1);

/** (1110000, 2030000) → "₹11.1 – 20.3 L" */
export function formatLakhRange(min, max) {
  if (!max || min === max) return `₹${lakh(min)} L`;
  return `₹${lakh(min)} – ${lakh(max)} L`;
}

export const formatLakh = (rupees) => `₹${lakh(rupees)} L`;

const FUEL_LABEL = { petrol: "Petrol", diesel: "Diesel", cng: "CNG", electric: "Electric" };
export const fuelLabel = (f) => FUEL_LABEL[f] ?? f;

export function seatsLabel(min, max) {
  return min === max ? `${min} seats` : `${min}–${max} seats`;
}

export const STOCK_LABEL = { in_stock: "In stock", in_transit: "In transit", to_order: "To order" };

export function formatDate(value, opts = { day: "numeric", month: "short" }) {
  if (!value) return "";
  const d = typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) ? new Date(`${value}T00:00:00Z`) : new Date(value);
  return d.toLocaleDateString("en-IN", { timeZone: "UTC", ...opts });
}

export const BOOKING_STATUS_LABEL = {
  requested: "Waiting for dealer stock check",
  stock_confirmed: "Stock confirmed · car reserved",
  declined: "Dealer couldn’t confirm stock",
  cancelled: "Cancelled",
  expired: "Expired",
};
