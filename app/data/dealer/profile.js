/*
 * Mock data for My profile (D, from the account menu).
 *
 * API-ready:
 *   PROFILE        → GET /api/dealer/me,  Save changes → PATCH /api/dealer/me
 *   ALERT_SETTINGS → GET/PUT /api/dealer/me/alerts
 *   SESSIONS       → GET /api/dealer/me/sessions, log out others → DELETE …/sessions
 */

export const PROFILE = {
  name: "Vikram Mehta",
  role: "Owner",
  mobile: "+91 98••• ••104",
  email: "vikram@[dealership].in",
  wa: "Same as mobile",
  lang: "English",
  shift: "10:00 AM – 7:00 PM",
};

export const PROFILE_SINCE = "Owner · member since Aug 2026";

/* [field key, label, input type, locked (can't edit here), verified badge, hint]. */
export const PROFILE_FIELDS = [
  { key: "name", label: "FULL NAME", type: "text", locked: false, verified: false, hint: "Shown to CARNEX staff, not to buyers before payment." },
  { key: "role", label: "ROLE", type: "text", locked: true, verified: false, hint: "Owner of this dealership on CARNEX" },
  { key: "mobile", label: "MOBILE (LOGIN)", type: "tel", locked: true, verified: true, hint: "Change with an OTP on both old and new numbers" },
  { key: "email", label: "WORK EMAIL", type: "email", locked: false, verified: true, hint: "Statements and alerts go here" },
  { key: "wa", label: "WHATSAPP FOR ALERTS", type: "text", locked: false, verified: false, hint: "Optional" },
  { key: "shift", label: "WORKING HOURS", type: "text", locked: false, verified: false, hint: "Stock-check reminders respect these hours" },
];

export const PROFILE_BADGES = [
  { label: "Buyer rating", value: "4.6 ★", color: "#FFC107" },
  { label: "Bookings handled", value: "41", color: "#FFFFFF" },
  { label: "Avg stock reply", value: "2h 10m", color: "#FF8A4C" },
];

export const PASSWORD_CHANGED = "Last changed 12 Oct 2026";

export const THIS_DEVICE = { dev: "Chrome on Windows · this device", where: "Noida, UP · 106.215.•.•", when: "Active now" };
export const OTHER_SESSIONS = [
  { dev: "CARNEX app · Android", where: "Noida, UP", when: "2h ago" },
  { dev: "Safari on iPad", where: "Ghaziabad, UP", when: "3 days ago" },
];

export const ALERT_CHANNELS = ["App", "SMS", "Email"];

/* Each row: which channels are on, in ALERT_CHANNELS order. `required` rows must keep one channel on. */
export const ALERT_SETTINGS = [
  { key: "stock", label: "New stock check", on: [true, true, true], required: true },
  { key: "pay", label: "Buyer payment received", on: [true, true, false], required: true },
  { key: "chat", label: "Buyer message", on: [true, false, false] },
  { key: "letter", label: "Allocation letter due", on: [true, true, false] },
  { key: "fee", label: "Platform fee due", on: [true, false, true] },
  { key: "round", label: "Monthly price round", on: [true, false, true] },
];

export const ACCESS = [
  { area: "Monthly price round", level: "Edit" },
  { area: "Update offers & pricing", level: "Edit" },
  { area: "Buyer bookings & chats", level: "Edit" },
  { area: "Allocation letters", level: "Send" },
  { area: "Fees & statements", level: "Edit" },
  { area: "Payout details & staff", level: "Edit · needs authenticator" },
];
