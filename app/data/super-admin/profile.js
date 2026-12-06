/*
 * Super Admin "My profile" mock data.
 * Later: GET/PATCH /api/super-admin/me/profile
 */

export const SA_PROFILE = {
  name: "Anitesh Kumar",
  role: "Super admin",
  mobile: "+91 98••• ••001",
  email: "anitesh@carnex.in",
  wa: "Same as mobile",
  lang: "English",
  shift: "10:00 AM – 7:00 PM",
};

export const SA_PROFILE_META = { since: "Mar 2026", passwordChanged: "12 Oct 2026" };

/* Fields of "Personal details". lock = can't be edited here. */
export const SA_PROFILE_FIELDS = [
  { k: "name", label: "FULL NAME", type: "text", hint: "Shown in the audit log next to every action" },
  { k: "role", label: "ROLE", type: "text", lock: true, hint: "Super admins approve each other’s changes" },
  { k: "mobile", label: "MOBILE (LOGIN)", type: "tel", lock: true, verified: true, hint: "Change with an OTP on both old and new numbers" },
  { k: "email", label: "WORK EMAIL", type: "email", verified: true, hint: "Statements and alerts go here" },
  { k: "wa", label: "WHATSAPP FOR ALERTS", type: "text", hint: "For urgent escalations" },
  { k: "shift", label: "WORKING HOURS", type: "text", hint: "Stock-check reminders respect these hours" },
];

export const SA_PROFILE_BADGES = [
  { label: "Approvals · 30d", value: "27", c: "#FFFFFF" },
  { label: "Pending for me", value: "1", c: "#FFC107" },
  { label: "Cities live", value: "1", c: "#FF8A4C" },
];

/* Alerts grid: [App, SMS, Email] — 1 = on. `locked` types keep one channel on. */
export const SA_ALERT_CHANNELS = ["App", "SMS", "Email"];
export const SA_ALERT_TYPES = [
  { k: "stock", label: "Change waiting for my approval", locked: true },
  { k: "pay", label: "Payment mode switch requested", locked: true },
  { k: "chat", label: "Chat policy strike" },
  { k: "letter", label: "Dealer suspension request" },
  { k: "fee", label: "Fee waiver request" },
  { k: "round", label: "Price round opens / closes" },
];
export const SA_ALERT_DEFAULTS = {
  stock: [1, 1, 1],
  pay: [1, 1, 0],
  chat: [1, 0, 0],
  letter: [1, 1, 0],
  fee: [1, 0, 1],
  round: [1, 0, 1],
};

/* Logged-in devices; the first one is this device. */
export const SA_SESSIONS = [
  { dev: "Chrome on macOS · this device", where: "Noida office · 103.x.x.12", when: "Active now", current: true },
  { dev: "CARNEX app · Android", where: "Noida, UP", when: "2h ago" },
  { dev: "Safari on iPad", where: "Ghaziabad, UP", when: "3 days ago" },
];

/* "Your access" list. */
export const SA_ACCESS = [
  { t: "Platform rules & payment mode", v: "Edit · 2nd approver", fg: "#1E3A8A" },
  { t: "Audit log", v: "View all", fg: "#1E3A8A" },
  { t: "Revenue & fees", v: "Edit · 2nd approver", fg: "#1E3A8A" },
  { t: "Cities & templates", v: "Edit", fg: "#1E3A8A" },
  { t: "Chat policy", v: "Edit · no delete", fg: "#475569" },
  { t: "Admin roles", v: "Edit", fg: "#1E3A8A" },
];
