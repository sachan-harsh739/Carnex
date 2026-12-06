/*
 * Mock data for "Support tickets" (A3), grouped by customer.
 * Later: GET /admin/tickets?group=customer and
 *        POST /admin/tickets/:id/messages | /resolve | /priority | /escalate
 */

/** Priority: [rank, label, pill bg, pill text, left edge]. Higher rank = more important. */
export const PRIORITY = {
  urgent: [4, "Urgent", "#FEF2F2", "#991B1B", "#B91C1C"],
  high: [3, "High", "#FFF7ED", "#9A3412", "#FF5500"],
  medium: [2, "Medium", "#DBEAFE", "#1E3A8A", "#2563EB"],
  low: [1, "Low", "#F1F5F9", "#475569", "#94A3B8"],
};

/** "Raise priority" moves one step up. */
export const PRIORITY_UP = { low: "medium", medium: "high", high: "urgent", urgent: "urgent" };

/** Message bubble look per author: [align, bg, border, name colour]. */
export const MESSAGE_LOOK = {
  c: ["flex-start", "#FFFFFF", "#E2E8F0", "#0B192C"], // customer
  a: ["flex-end", "#FFF7ED", "#FED7AA", "#C24100"], // admin (you)
  n: ["flex-end", "#FEF9C3", "#FDE68A", "#854D0E"], // internal note
  d: ["flex-start", "#DBEAFE", "#BFDBFE", "#1E3A8A"], // dealer
};

/** Already closed this month before the tickets listed below. */
export const CLOSED_EARLIER_THIS_MONTH = 41;

/** @type {import("./types").TicketCustomer[]} */
export const TICKET_CUSTOMERS = [
  { id: "meena", name: "Meena Joshi", init: "MJ", phone: "+91 99104 22871", email: "meena.joshi@gmail.com", city: "Sector 62, Noida", addr: "C-114, Sector 62, Noida, UP 201309", bookings: "2 bookings" },
  { id: "rohit", name: "Rohit Khanna", init: "RK", phone: "+91 98731 66210", email: "rohit.khanna@outlook.com", city: "Indirapuram, Ghaziabad", addr: "Flat 1203, Shipra Sun City, Indirapuram, Ghaziabad 201014", bookings: "1 booking" },
  { id: "arjun", name: "Arjun Pillai", init: "AP", phone: "+91 98113 40562", email: "arjun.pillai@gmail.com", city: "Dwarka, New Delhi", addr: "H-22, Sector 10, Dwarka, New Delhi 110075", bookings: "1 booking" },
  { id: "priya", name: "Priya Saxena", init: "PS", phone: "+91 97170 88345", email: "priya.saxena@yahoo.in", city: "Raj Nagar Ext., Ghaziabad", addr: "B-907, Raj Nagar Extension, Ghaziabad 201017", bookings: "1 booking" },
  { id: "nikhil", name: "Nikhil Sood", init: "NS", phone: "+91 99581 20473", email: "nikhil.sood@gmail.com", city: "Sector 50, Gurugram", addr: "45, Nirvana Country, Sector 50, Gurugram 122018", bookings: "No booking" },
  { id: "kavita", name: "Kavita Rastogi", init: "KR", phone: "+91 98990 51236", email: "kavita.r@gmail.com", city: "Vaishali, Ghaziabad", addr: "3/118, Sector 3, Vaishali, Ghaziabad 201010", bookings: "1 booking" },
];

const M = (w, who, at, t) => ({ w, who, at, t });

/** @type {import("./types").Ticket[]} */
export const TICKETS = [
  {
    id: "TK-3379", cust: "meena", subject: "Refund not received", pr: "urgent", status: "Open", sla: -18, bk: "BK-10288",
    meta: "BK-10288 · Cancelled · ₹21,000 booking amount · Raised 6 days ago",
    msgs: [
      M("c", "Meena Joshi", "16 Nov", "I cancelled within 24h but the ₹21,000 refund still hasn’t come. It’s been 6 days."),
      M("a", "You", "17 Nov", "Refund was initiated on 17 Nov via Razorpay. Ref RFND-88213. It should reach in 5–7 working days."),
      M("n", "Internal note", "21 Nov", "Razorpay shows “processing” — escalate with payments team if not settled by today."),
      M("c", "Meena Joshi", "22 Nov", "Still nothing. Please help."),
    ],
  },
  {
    id: "TK-3381", cust: "rohit", subject: "Extra charge on invoice", pr: "urgent", status: "Open", sla: 21, bk: "BK-10392",
    meta: "BK-10392 · Hindon Motor · Offer ₹22,71,800 → invoice +₹4,500 · Possible price breach",
    msgs: [
      M("c", "Rohit Khanna", "20 Nov", "Dealer added ₹4,500 “handling charges” that were not in the offer."),
      M("a", "You", "20 Nov", "Thanks Rohit — offers on CARNEX are all-inclusive. We’ve asked Hindon Motor to explain."),
      M("d", "Hindon Motor", "21 Nov", "It is for fastag and number plate fitting, customer asked for it."),
      M("n", "Internal note", "21 Nov", "Fastag is included in on-road price. Likely breach — log if dealer doesn’t remove it."),
    ],
  },
  {
    id: "TK-3376", cust: "arjun", subject: "Delivery delayed", pr: "high", status: "Waiting on dealer", sla: 48, bk: "BK-10377",
    meta: "BK-10377 · Creta SX(O) · 9 days past promised date",
    msgs: [
      M("c", "Arjun Pillai", "13 Nov", "Delivery was promised for 13 Nov. No update from dealer."),
      M("a", "You", "14 Nov", "We’ve asked the dealer for the new allocation date."),
      M("d", "Galaxy Hyundai", "18 Nov", "Stock arriving from plant on 25 Nov."),
    ],
  },
  {
    id: "TK-3374", cust: "priya", subject: "Wrong colour shown in allocation letter", pr: "high", status: "Open", sla: 30, bk: "BK-10381",
    meta: "BK-10381 · Venue SX · Letter says Titan Grey, booked Abyss Black",
    msgs: [M("c", "Priya Saxena", "21 Nov", "My allocation letter shows Titan Grey but I booked Abyss Black.")],
  },
  {
    id: "TK-3372", cust: "nikhil", subject: "Withdraw consent & delete data", pr: "medium", status: "Open", sla: 72, bk: "",
    meta: "Privacy · DPDP request · No booking",
    msgs: [
      M("c", "Nikhil Sood", "19 Nov", "Please delete my phone number and requests. I bought elsewhere."),
      M("n", "Internal note", "19 Nov", "Verify OTP, then run deletion. 30-day legal window."),
    ],
  },
  {
    id: "TK-3368", cust: "arjun", subject: "Change registered address", pr: "low", status: "Open", sla: 96, bk: "BK-10377",
    meta: "BK-10377 · Address update for RTO",
    msgs: [M("c", "Arjun Pillai", "18 Nov", "Please update my address to Dwarka Sector 10 for RTO papers.")],
  },
  {
    id: "TK-3340", cust: "rohit", subject: "How to pay booking amount", pr: "low", status: "Resolved", sla: null, bk: "",
    meta: "Closed 9 Nov · Resolved in 2h",
    msgs: [
      M("c", "Rohit Khanna", "9 Nov", "UPI payment failing on booking page."),
      M("a", "You", "9 Nov", "Please retry — Razorpay had a short outage. Paid successfully now."),
    ],
  },
  {
    id: "TK-3321", cust: "meena", subject: "Dealer not responding", pr: "medium", status: "Resolved", sla: null, bk: "BK-10251",
    meta: "Closed 3 Nov · Dealer warned",
    msgs: [
      M("c", "Meena Joshi", "1 Nov", "Dealer has not replied for 2 days."),
      M("a", "You", "2 Nov", "Dealer has been reminded and will call you today."),
    ],
  },
  {
    id: "TK-3305", cust: "kavita", subject: "Invoice copy needed", pr: "low", status: "Resolved", sla: null, bk: "BK-10270",
    meta: "Closed 28 Oct · Invoice re-shared",
    msgs: [
      M("c", "Kavita Rastogi", "27 Oct", "Need a copy of my invoice for insurance."),
      M("a", "You", "28 Oct", "Shared on your email."),
    ],
  },
  {
    id: "TK-3298", cust: "kavita", subject: "Feedback on delivery", pr: "low", status: "Resolved", sla: null, bk: "BK-10270",
    meta: "Closed 20 Oct",
    msgs: [M("c", "Kavita Rastogi", "19 Oct", "Great experience, thank you!")],
  },
];

/** Filter tabs above the customer list. */
export const TICKET_FILTERS = [
  { id: "all", label: "All customers" },
  { id: "urgent", label: "Has urgent" },
  { id: "open", label: "Has open tickets" },
  { id: "closed", label: "Only closed" },
];
