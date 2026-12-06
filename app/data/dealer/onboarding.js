/*
 * Mock data for the dealer onboarding pages:
 *   - Become a dealer partner (P9, /dealer/join)
 *   - Waiting for verification (D, /dealer/pending)
 *
 * API-ready:
 *   Submit application → POST /api/dealer/applications (form fields + files)
 *   VERIFICATION       → GET  /api/dealer/applications/me
 *   Re-upload          → POST /api/dealer/applications/me/documents/:key
 */

/* ---------- Join page ---------- */

export const JOIN_STATS = [
  { value: "₹0", label: "Joining fee (pilot)" },
  { value: "₹3k–5k", label: "Platform fee per delivered car + GST" },
  { value: "7 days", label: "Monthly price round · last week" },
  { value: "24h", label: "Booking amount released after 24h hold" },
];

export const JOIN_STEPS = [
  { title: "Apply & get verified", text: "Trade certificate, GST and manufacturer authorisation." },
  { title: "List your cars in the price round", text: "Pick variants from your brand’s catalog, set price, booking amount and offers." },
  { title: "Confirm stock & deliver", text: "Buyers choose your offer; you confirm stock in 24h, send the allocation letter and deliver." },
  { title: "Deliver, then pay the fee", text: "Monthly statement on the 1st, payable in 15 days." },
];

export const JOIN_FIELDS = [
  { name: "legalName", label: "Dealership legal name", type: "text" },
  { name: "gstin", label: "GSTIN", type: "text" },
  { name: "pincode", label: "Showroom pincode", type: "text", inputMode: "numeric" },
  { name: "ownerName", label: "Owner name", type: "text" },
  { name: "ownerPan", label: "Owner PAN", type: "text" },
  { name: "email", label: "Work email", type: "email" },
  { name: "mobile", label: "Mobile", type: "tel" },
];

/* Car companies a dealer can be authorised for. */
export const JOIN_BRANDS = ["Hyundai", "Maruti Suzuki", "Tata", "Mahindra", "Kia", "Toyota", "Honda", "MG", "Skoda", "Volkswagen"];
export const JOIN_DEFAULT_BRANDS = ["Hyundai"];

export const JOIN_DOCUMENTS = ["Trade certificate", "GST registration", "Manufacturer LOA"];

/* ---------- Pending (verification) page ---------- */

export const APPLICANT = { name: "Rakesh Malhotra", dealership: "Modern Motors" };

export const VERIFICATION = {
  submitted: "22 Nov, 10:15 AM",
  expected: "24 Nov, 10:15 AM",
  verifiedOn: "23 Nov",
  timeUsedPct: 52,
};

/* status: "ok" (verified), "review" or "rejected". */
export const APPLICATION_DOCS = [
  { key: "trade", label: "Trade certificate (RTO)", file: "trade-cert.pdf", ext: "PDF", status: "ok" },
  { key: "gst", label: "GST registration certificate", file: "gst-reg.pdf", ext: "PDF", status: "ok" },
  { key: "loa", label: "Manufacturer authorisation (LOA)", file: "hyundai-loa.pdf", ext: "PDF", status: "ok" },
  { key: "agr", label: "Signed CARNEX dealer agreement", file: "agreement-signed.pdf", ext: "PDF", status: "review" },
  { key: "bank", label: "Cancelled cheque (payout account)", file: "cancelled-cheque.jpg", ext: "JPG", status: "rejected" },
];

export const REJECT_REASON = "Account name on the cheque doesn’t match your legal name (Modern Motors Pvt Ltd).";

export const LOCKED_AREAS = ["Dashboard", "Monthly price round", "Offers & pricing", "Inventory", "Buyer bookings", "Fees & statements"];

export const ONBOARDING_HELP = {
  hours: "Dealer onboarding team · Mon–Sat, 10 AM – 7 PM",
  phone: "+91 120 400 0000",
  phoneHref: "tel:+911204000000",
  email: "dealers@carnex.in",
};
