/*
 * Sample data for Contact support (C8) and the ticket page (C9).
 * Square-bracket values like "[Phone number]" are placeholders from the
 * design — the real details will come from the business / an API later.
 */

export const CONTACT_CHANNELS = [
  { id: "whatsapp", icon: "chat", title: "WhatsApp", value: "[WhatsApp number]", note: "Usually replies in minutes" },
  { id: "call", icon: "phone", title: "Call us", value: "[Phone number]", note: "[Hours, days]" },
  { id: "email", icon: "mail", title: "Email", value: "[Support email]", note: "Reply within 1 working day" },
  { id: "grievance", icon: "shield", title: "Grievance officer", value: "[Name, contact]", note: "Responds within [timeline]", dark: true },
];

export const TICKET_TOPICS = [
  "Dealer charged more than offer",
  "Refund not received",
  "Delivery delayed",
  "Cancel my booking",
  "Account & privacy",
  "Something else",
];

export const RELATED_BOOKINGS = ["BK-10392 · Creta SX(O) · [Dealership]", "CX-24817 · request", "Not related to a booking"];

export const MY_TICKETS = [
  { id: "TK-3381", title: "Extra handling charge", status: "In progress", meta: "BK-10392 · updated 2h ago", open: true },
  { id: "TK-3207", title: "Change email", status: "Resolved", meta: "Account · 9 Nov" },
];

/* ---------- Ticket TK-3381 ---------- */

export const TICKET = {
  id: "TK-3381",
  title: "Extra handling charge at showroom",
  meta: "TK-3381 · BK-10392 · opened 18 Nov, 6:10 PM",
  status: "In progress · dealer contacted",
};

/* "Offer vs invoice" table. `flag` marks the line that wasn't in the offer. */
export const TICKET_LINES = [
  { line: "Ex-showroom", offer: "₹20,19,900", invoice: "₹20,19,900" },
  { line: "Discounts & benefits", offer: "− ₹62,000", invoice: "− ₹62,000" },
  { line: "RTO, insurance, accessories", offer: "₹3,13,900", invoice: "₹3,13,900" },
  { line: "Handling charge — not in offer", offer: "—", invoice: "+ ₹4,500", flag: true },
];

/* who: "me" (buyer, right side), "cx" (CARNEX support), "dealer". */
export const TICKET_MESSAGES = [
  {
    id: "m1",
    who: "me",
    name: "You",
    time: "6:10 PM",
    text: "The showroom added a ₹4,500 handling charge on the invoice. It wasn’t in my booked offer. I haven’t signed yet.",
    attachment: "invoice-draft.jpg",
  },
  {
    id: "m2",
    who: "cx",
    name: "Sana · CARNEX Support",
    time: "6:14 PM",
    text: "Thanks Rohit — please don’t sign yet. Your offer is binding, so this line shouldn’t be there. I’m calling the dealership now.",
  },
  { id: "m3", who: "dealer", name: "[Dealership]", time: "6:31 PM", text: "Apologies, billing error. We’re issuing a corrected invoice without the handling line." },
];

/* state: "done" (navy dot), "current" (orange dot, bold), "todo" (empty ring). */
export const TICKET_STATUS = [
  { label: "Opened · 6:10 PM", state: "done" },
  { label: "Assigned to Sana · 6:12 PM", state: "done" },
  { label: "Dealer contacted · 6:20 PM", state: "current" },
  { label: "Resolved", state: "todo" },
];
