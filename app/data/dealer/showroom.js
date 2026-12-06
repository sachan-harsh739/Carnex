/*
 * Mock data for Showroom, staff & payout settings (D6).
 *
 * API-ready:
 *   SHOWROOM_PROFILE / SERVICE_PINCODES / PAYOUT → GET /api/dealer/showroom
 *   add / remove pincode → PUT  /api/dealer/showroom/service-area
 *   STAFF                → GET  /api/dealer/staff,  invite → POST /api/dealer/staff
 *   BOOKING_ALERTS       → PUT  /api/dealer/alerts
 */

export const SHOWROOM_PROFILE = [
  ["Legal name", "[Legal entity name] Pvt Ltd"],
  ["Display name", "[Dealership name]"],
  ["GSTIN", "09AAXXX0000X1Z5"],
  ["Brand", "Hyundai (LOA valid to Mar 2028)"],
  ["Home delivery", "Yes, within service area"],
];

export const SERVICE_PINCODES = ["201301", "201303", "201304", "201307"];

export const PAYOUT = {
  via: "Razorpay Route",
  bank: "[Bank name] ••••4471 · IFSC [code]",
};

/* tone: "warn" (orange text), "ok" (blue text) or "link" (a link). */
export const SHOWROOM_DOCUMENTS = [
  { name: "Trade certificate", status: "Expires 31 Jan 2027 · renew", tone: "warn" },
  { name: "GST registration", status: "Verified", tone: "ok" },
  { name: "Manufacturer LOA", status: "Verified", tone: "ok" },
  { name: "CARNEX agreement", status: "View signed copy", tone: "link" },
];

/* action: what the last column shows ("—" means no action for the owner). */
export const STAFF = [
  { name: "Vikram", role: "Owner", can: "Everything, payout changes", tfa: "On", last: "Today", action: "—" },
  { name: "Amit", role: "Sales", can: "Price round, bookings, allocation letters", tfa: "On", last: "Today", action: "Edit" },
  { name: "Neha", role: "Accounts", can: "Fees, statements, refunds", tfa: "On", last: "Yesterday", action: "Edit" },
  { name: "Rakesh", role: "Sales", can: "Price round, bookings, allocation letters", tfa: "Not set up", last: "Invite sent", action: "Resend" },
];

export const BOOKING_ALERTS = [
  { id: "wa", label: "WhatsApp to Amit and Rakesh for new stock checks", on: true },
  { id: "sms", label: "SMS to owner when a stock check has 6 hours left", on: true },
  { id: "daily", label: "Daily summary email to accounts", on: false },
];
