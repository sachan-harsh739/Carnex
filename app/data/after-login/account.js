/*
 * Sample data for the Account page (profile, consents, alert channels, devices)
 * and the Wishlist page's extra details.
 *
 * API-ready: GET /api/account could return PROFILE / CONSENTS / CHANNELS /
 * DEVICES in this shape. Nothing is saved — switches only change local state.
 */

export const PROFILE = [
  { label: "NAME", value: "Rohit Kumar" },
  { label: "MOBILE", value: "+91 98765 43210 · verified" },
  { label: "EMAIL", value: "Not added" },
  { label: "PAN CHECK", value: "Verified · XXXXX1234X" },
  { label: "PINCODE", value: "201301 · Noida" },
];

export const CONSENTS = [
  { id: "dealer", title: "Share my chosen car with the dealer", note: "Granted 17 Nov · notice v3 · needed for the dealer to confirm stock", on: true },
  { id: "loan", title: "Connect me with loan partners", note: "Not granted · asked only when you open a loan link", on: false },
  { id: "insurance", title: "Connect me with insurance partners", note: "Not granted", on: false },
  { id: "whatsapp", title: "WhatsApp messages", note: "Granted 17 Nov", on: true },
  { id: "offers", title: "Offers & buying tips", note: "Not granted", on: false },
];

/* Rows of the "Notification channels" table. `locked` = always on, can't be turned off. */
export const CHANNEL_ALERTS = [
  { id: "stock", label: "Stock confirmed · pay to book", sms: false, whatsapp: true, email: false },
  { id: "updates", label: "Booking & delivery updates", sms: true, whatsapp: true, email: false, locked: ["sms"] },
  { id: "price", label: "Price drop on wishlist cars", sms: false, whatsapp: true, email: false },
];

export const DEVICES = [
  { id: "web", name: "Chrome · Windows", note: "Noida · this device", current: true },
  { id: "android", name: "Android phone", note: "Last active 2 days ago" },
];

/*
 * Extra wishlist details for cars the design shows on the Wishlist page.
 * Cars saved later from Browse cars fall back to their catalogue data.
 */
export const WISHLIST_DETAILS = {
  xuv700: { variant: "AX7 L Diesel AT", saved: "20 Nov", offer: "₹27.4 L", alert: "PRICE DROPPED ₹18,000" },
  seltos: { variant: "GTX+ 1.5 Turbo DCT", saved: "18 Nov", offer: "₹21.9 L", alert: "NEW SPECIAL OFFER" },
  city: { variant: "ZX CVT", saved: "12 Nov", offer: "₹18.6 L" },
};
