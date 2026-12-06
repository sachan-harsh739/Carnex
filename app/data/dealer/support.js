/*
 * Mock data for Dealer help & support (D7).
 *
 * API-ready:
 *   HELP_GUIDES   → GET  /api/dealer/help/guides
 *   DEALER_TICKETS→ GET  /api/dealer/tickets
 *   Submit ticket → POST /api/dealer/tickets  { topic, related, details, files }
 */

export const RELATIONS_MANAGER = { name: "[Name]", phone: "[phone]", hours: "[hours]" };

export const HELP_GUIDES = [
  { title: "How to win in the monthly price round", text: "Price, booking amount, offers, stock and delivery" },
  { title: "Booking & confirmation rules", text: "24-hour confirm, declines, refunds" },
  { title: "Fees & invoices", text: "When fees apply, disputes, GST" },
  { title: "Reliability score", text: "What counts and how to improve it" },
];

export const TICKET_TOPICS = [
  "Platform fee or receipt",
  "Offer held for review",
  "Customer issue on a booking",
  "Breach report — I want to respond",
  "Account, staff or payout details",
  "Something else",
];

/* tone: "open" (peach pill) or "respond" (red card with a red pill). */
export const DEALER_TICKETS = [
  { id: "TK-3370", title: "TK-3370 · Fee line query", note: "BK-10307 · reply due tomorrow", status: "Open", tone: "open" },
  { id: "BR-10301", title: "Breach report · BK-10301", note: "Accessory charge not in your offer · respond in 22h", status: "Respond", tone: "respond" },
];

/* Next id used when a new ticket is raised in this demo. */
export const NEXT_TICKET_NUMBER = 3371;
