/*
 * Mock data for the admin "My profile" page.
 * Later: GET/PATCH /admin/me, /admin/me/sessions, /admin/me/alerts.
 */

/** Editable details (mobile + role are locked). */
export const PROFILE_DETAILS = {
  name: "Kunal Sharma",
  role: "Ops admin",
  mobile: "+91 99••• ••318",
  email: "kunal@carnex.in",
  wa: "Same as mobile",
  shift: "10:00 AM – 7:00 PM",
};

export const PROFILE_META = { staffId: "CX-ADM-07", since: "Jun 2026", passwordChanged: "12 Oct 2026", superAdmin: "Anitesh" };

/**
 * Field list for "Personal details".
 * lock: can't be edited here · verified: shows the blue "Verified" tag.
 */
export const PROFILE_FIELDS = [
  { k: "name", label: "FULL NAME", type: "text", lock: false, verified: false, hint: "Shown in the audit log next to every action" },
  { k: "role", label: "ROLE", type: "text", lock: true, verified: false, hint: "Set by a Super admin" },
  { k: "mobile", label: "MOBILE (LOGIN)", type: "tel", lock: true, verified: true, hint: "Change with an OTP on both old and new numbers" },
  { k: "email", label: "WORK EMAIL", type: "email", lock: false, verified: true, hint: "Statements and alerts go here" },
  { k: "wa", label: "WHATSAPP FOR ALERTS", type: "text", lock: false, verified: false, hint: "For urgent escalations" },
  { k: "shift", label: "WORKING HOURS", type: "text", lock: false, verified: false, hint: "Stock-check reminders respect these hours" },
];

/** Badges in the navy summary card. */
export const PROFILE_BADGES = [
  { label: "Items cleared · 7d", value: "142", c: "#FFFFFF" },
  { label: "Avg. response", value: "18m", c: "#FF8A4C" },
  { label: "Approvals pending", value: "2", c: "#FFC107" },
];

/** Logged-in devices. The first one is this device and can't be logged out. */
export const PROFILE_SESSIONS = [
  { dev: "Chrome on macOS · this device", where: "Noida office · 103.x.x.12", when: "Active now", current: true },
  { dev: "CARNEX app · Android", where: "Noida, UP", when: "2h ago", current: false },
  { dev: "Safari on iPad", where: "Ghaziabad, UP", when: "3 days ago", current: false },
];

/** Alert channels (columns) and alert types (rows). `locked` rows keep at least one channel on. */
export const ALERT_CHANNELS = ["App", "SMS", "Email"];
export const ALERT_TYPES = [
  { k: "stock", label: "Stock check near deadline", locked: true },
  { k: "pay", label: "Refund overdue", locked: true },
  { k: "chat", label: "Chat policy flag", locked: false },
  { k: "letter", label: "Allocation letter late", locked: false },
  { k: "fee", label: "Close-out to verify", locked: false },
  { k: "round", label: "Offer held in price round", locked: false },
];
/** Starting ticks: 1 = on, 0 = off, in App / SMS / Email order. */
export const ALERT_DEFAULTS = {
  stock: [1, 1, 1],
  pay: [1, 1, 0],
  chat: [1, 0, 0],
  letter: [1, 1, 0],
  fee: [1, 0, 1],
  round: [1, 0, 1],
};

/** "Your access" list: [area, level, colour]. */
export const PROFILE_ACCESS = [
  { t: "Dashboard & action queue", v: "Edit", fg: "#1E3A8A" },
  { t: "Bookings, refunds & close-out", v: "Edit", fg: "#1E3A8A" },
  { t: "Dealer offers (logged)", v: "View", fg: "#1E3A8A" },
  { t: "Dealer chats (in Dealers)", v: "View · no delete", fg: "#475569" },
  { t: "Overrides", v: "Request · 2nd approver", fg: "#9A3412" },
  { t: "Platform rules & payment mode", v: "No access", fg: "#991B1B" },
];
