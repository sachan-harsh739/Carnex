/*
 * Policies & messages mock data (3 tabs: chat policy, templates, consent).
 * Later: GET/POST /api/super-admin/policies/chat,
 *        GET /api/super-admin/templates, GET /api/super-admin/consent
 */

export const POLICY_TABS = [
  { id: "chat", label: "Chat policy · 14 flags this week" },
  { id: "tpl", label: "Notification templates · 6" },
  { id: "con", label: "Consent & privacy · 3 requests due" },
];

/* ---------- Chat policy ---------- */

export const DETECT_ACTIONS = ["Hide + flag", "Hide + flag + strike", "Block message"];
export const DETECT_HIDE = ["Until 24h after payment", "Always", "Off"];

/** Detection rules. @type {import("./types").DetectRule[]} */
export const DETECTION_RULES = [
  { id: "phone", label: "Phone numbers", example: "98765 43210, +91 …", on: true, action: "Hide + flag", hide: "Until 24h after payment" },
  { id: "email", label: "Email addresses", example: "name@gmail.com", on: true, action: "Hide + flag", hide: "Until 24h after payment" },
  { id: "address", label: "Showroom / street address", example: "Sector 63 plot 14", on: true, action: "Hide + flag", hide: "Until 24h after payment" },
  { id: "call", label: "Requests to call, WhatsApp or visit", example: "“call me”, “visit our showroom”", on: true, action: "Hide + flag", hide: "Until 24h after payment" },
  { id: "upi", label: "UPI IDs & payment handles", example: "name@okhdfc", on: true, action: "Hide + flag + strike", hide: "Always" },
  { id: "links", label: "Outside links", example: "wa.me/…, www…", on: true, action: "Hide + flag + strike", hide: "Always" },
  { id: "cash", label: "Cash or off-platform deals", example: "“pay cash directly”", on: true, action: "Block message", hide: "Always" },
];

export const CHAT_TIMING = { unlockHours: 24, beforePayment: true, liveWarning: true };
export const CHAT_STRIKES = { warnAt: 1, pauseAt: 3, suspendAt: 5 };

export const CHAT_CITY_FILTERS = ["All cities", "Noida / Greater Noida"];
export const CHAT_STATUS_FILTERS = ["All statuses", "Flagged only", "Clean"];

/* Status chip colours for the conversations table. */
export const CHAT_STATUS_TONES = {
  "Open flag": { bg: "#FFF7ED", fg: "#9A3412" },
  Escalated: { bg: "#FEF2F2", fg: "#991B1B" },
  "Strike added": { bg: "#FEF2F2", fg: "#991B1B" },
  Warned: { bg: "#DBEAFE", fg: "#1E3A8A" },
  Clean: { bg: "#F1F5F9", fg: "#475569" },
};

/*
 * All customer–dealer chats (sample page). `chatId` points to the full
 * transcript in the Admin mock data (DEALER_CHATS), so Admin and Super Admin
 * read the very same conversation.
 */
/** @type {import("./types").Conversation[]} */
export const CONVERSATIONS = [
  { id: "c1", chatId: "f1", last: "18 Nov–now", city: "Noida", dealer: "Hindon Motor · buyer sees HiXXXXXR", buyer: "Rohit Khanna", ref: "CX-24817", messages: 12, flags: 1, status: "Open flag" },
  { id: "c2", chatId: "f3", last: "Yesterday", city: "Noida", dealer: "Grace Autoworld · buyer sees GrXXXXXD", buyer: "Neha Goel", ref: "BK-10402", messages: 6, flags: 2, status: "Escalated" },
  { id: "c3", chatId: "f2", last: "Yesterday", city: "Noida", dealer: "Grace Autoworld · buyer sees GrXXXXXD", buyer: "Rohit Khanna", ref: "CX-24817", messages: 3, flags: 1, status: "Strike added" },
  { id: "c4", chatId: "f4", last: "18 Nov", city: "Noida", dealer: "Sahil Autoplaza · buyer sees SaXXXXXA", buyer: "Priya Saxena", ref: "CX-24790", messages: 9, flags: 1, status: "Warned" },
  { id: "c5", chatId: "c1", last: "17 Nov", city: "Noida", dealer: "Hindon Motor · buyer sees HiXXXXXR", buyer: "Arjun Pillai", ref: "BK-10377", messages: 21, flags: 0, status: "Clean" },
];
export const CONVERSATIONS_TOTAL = 3960;

/* ---------- Notification templates ---------- */

export const TEMPLATE_AUDIENCES = ["Buyers", "Dealers", "Staff"];
export const TEMPLATE_CHANNELS = ["All channels", "SMS", "WhatsApp", "Email"];

/*
 * Templates. `channels` drives the Channel filter; `pending` paints the
 * status line orange. The design only shows the copy of stock.confirmed
 * (WhatsApp · English); the other texts are sample copy so every template
 * in the list opens in the same editor.
 */
/** @type {import("./types").Template[]} */
export const TEMPLATES = [
  {
    id: "stock.confirmed",
    status: "WhatsApp · SMS · EN / HI · approved",
    channels: ["WhatsApp", "SMS"],
    purpose: "Sent to the buyer when the dealer confirms the chosen car is in stock and reserved",
    version: "v4 · live",
    next: "v5",
    variants: [
      {
        id: "wa-en",
        label: "WhatsApp · English",
        text: "Hi {name}, good news — your {model} is in stock and reserved for you. Pay the booking amount of {booking_amount} within {time_left} to confirm: {link}",
      },
      {
        id: "sms-en",
        label: "SMS · English",
        text: "CARNEX: Hi {name}, your {model} is in stock and reserved. Pay {booking_amount} within {time_left} to confirm: {link}",
      },
    ],
    vars: ["{name}", "{model}", "{booking_amount}", "{time_left}", "{link}"],
    meta: [
      { dt: "WHATSAPP TEMPLATE", dd: "carnex_stock_confirmed_v1 · approved" },
      { dt: "SMS DLT ID", dd: "[DLT template ID]" },
      { dt: "SENDS IF", dd: "WhatsApp consent on" },
    ],
  },
  {
    id: "otp.login",
    status: "SMS · DLT registered",
    channels: ["SMS"],
    purpose: "One-time code sent when a buyer, dealer or staff member logs in",
    version: "v2 · live",
    next: "v3",
    variants: [{ id: "sms-en", label: "SMS · English", text: "{otp} is your CARNEX login code. It expires in 10 minutes. Never share it with anyone, including CARNEX staff." }],
    vars: ["{otp}"],
    meta: [
      { dt: "SMS DLT ID", dd: "[DLT template ID]" },
      { dt: "SENDS IF", dd: "Always (needed to log in)" },
    ],
  },
  {
    id: "payment.received",
    status: "WhatsApp · EN / HI · approved",
    channels: ["WhatsApp"],
    purpose: "Sent to the buyer when the booking amount is received",
    version: "v3 · live",
    next: "v4",
    variants: [
      { id: "wa-en", label: "WhatsApp · English", text: "Hi {name}, we have received your booking amount of {booking_amount} for the {model}. Your dealer will send the allocation letter within 24 hours." },
      { id: "wa-hi", label: "WhatsApp · Hindi", text: "नमस्ते {name}, आपकी {model} के लिए {booking_amount} की बुकिंग राशि मिल गई है। डीलर 24 घंटे में अलॉटमेंट लेटर भेजेगा।" },
    ],
    vars: ["{name}", "{model}", "{booking_amount}"],
    meta: [
      { dt: "WHATSAPP TEMPLATE", dd: "carnex_payment_received_v1 · approved" },
      { dt: "SENDS IF", dd: "WhatsApp consent on" },
    ],
  },
  {
    id: "booking.confirmed",
    status: "WhatsApp · SMS · approved",
    channels: ["WhatsApp", "SMS"],
    purpose: "Sent to the buyer when the dealer confirms the booking",
    version: "v2 · live",
    next: "v3",
    variants: [
      { id: "wa-en", label: "WhatsApp · English", text: "Hi {name}, your booking for the {model} is confirmed. Track it any time: {link}" },
      { id: "sms-en", label: "SMS · English", text: "CARNEX: Hi {name}, your {model} booking is confirmed. Track: {link}" },
    ],
    vars: ["{name}", "{model}", "{link}"],
    meta: [
      { dt: "WHATSAPP TEMPLATE", dd: "carnex_booking_confirmed_v1 · approved" },
      { dt: "SMS DLT ID", dd: "[DLT template ID]" },
      { dt: "SENDS IF", dd: "WhatsApp consent on" },
    ],
  },
  {
    id: "refund.due_reminder",
    status: "WhatsApp · pending Meta approval",
    channels: ["WhatsApp"],
    pending: true,
    purpose: "Reminds the dealer that a cancelled booking still needs a refund",
    version: "v1 · draft",
    next: "v1",
    variants: [{ id: "wa-en", label: "WhatsApp · English", text: "Reminder: the refund of {booking_amount} for booking {booking_id} is due by {due_date}. Please complete it to avoid a breach." }],
    vars: ["{booking_amount}", "{booking_id}", "{due_date}"],
    meta: [
      { dt: "WHATSAPP TEMPLATE", dd: "carnex_refund_due_v1 · pending" },
      { dt: "SENDS IF", dd: "Refund not marked done" },
    ],
  },
  {
    id: "allocation.sent",
    status: "WhatsApp · EN / HI · approved",
    channels: ["WhatsApp"],
    purpose: "Sent to the buyer when the dealer uploads the allocation letter (VIN + 5 photos)",
    version: "v2 · live",
    next: "v3",
    variants: [
      { id: "wa-en", label: "WhatsApp · English", text: "Hi {name}, your {model} has been allocated. See the allocation letter and photos here: {link}" },
      { id: "wa-hi", label: "WhatsApp · Hindi", text: "नमस्ते {name}, आपकी {model} अलॉट हो गई है। अलॉटमेंट लेटर और फ़ोटो यहाँ देखें: {link}" },
    ],
    vars: ["{name}", "{model}", "{link}"],
    meta: [
      { dt: "WHATSAPP TEMPLATE", dd: "carnex_allocation_sent_v1 · approved" },
      { dt: "SENDS IF", dd: "WhatsApp consent on" },
    ],
  },
];

/* Sample values used to fill the preview bubble. */
export const TEMPLATE_SAMPLE = {
  "{otp}": "482913",
  "{booking_id}": "BK-10392",
  "{due_date}": "25 Nov",
  "{name}": "Rohit",
  "{model}": "Creta SX(O) Turbo DCT",
  "{booking_amount}": "₹25,000",
  "{time_left}": "48h",
  "{link}": "carnex.in/b/10392",
};
export const TEMPLATE_PREVIEW_TIME = "CARNEX · 9:40 AM";

/* ---------- Consent & privacy ---------- */

/** @type {import("./types").ConsentPurpose[]} */
export const CONSENT_PURPOSES = [
  { id: "SHARE_WITH_DEALERS", note: "Chosen car + area for stock check; contact 24h after payment", sharedWith: "Eligible dealers", required: "To book a car", granted: "2,410", withdrawn: "12", notice: "v3" },
  { id: "WHATSAPP", note: "Stock, payment and booking updates", sharedWith: "Messaging provider", required: "Optional", granted: "2,106", withdrawn: "31", notice: "v3" },
  { id: "MARKETING", note: "Offers and buying tips", sharedWith: "CARNEX only", required: "Optional", granted: "640", withdrawn: "18", notice: "v3" },
  { id: "LENDER_SHARE", note: "Connect with loan partners", sharedWith: "Named lender", required: "Optional · asked at the time", granted: "—", withdrawn: "—", notice: "Phase 2", phase2: true },
  { id: "INSURER_SHARE", note: "Connect with insurance partner", sharedWith: "Named insurer / broker", required: "Optional · asked at the time", granted: "—", withdrawn: "—", notice: "Phase 2", phase2: true },
];

export const NOTICE_VERSIONS = [
  { v: "v3", lang: " · English", note: "Live since 1 Oct 2026 · approved by Anitesh & Ritu", status: "Live" },
  { v: "v2", lang: "", note: "Sep 2026 · 312 users re-consented to v3", status: "Retired" },
];

/*
 * Data rights requests. `button` = the action, `primary` = navy button.
 * `done` = what the row says after the action.
 */
/** @type {import("./types").RightsRequest[]} */
export const RIGHTS_REQUESTS = [
  { id: "r1", kind: "Deletion", who: "Nikhil Sood", note: "Has a closed booking — keep invoice records, erase the rest", button: "Process", primary: true, done: "Processed · invoice records kept" },
  { id: "r2", kind: "Access (download)", who: "Meena Joshi", note: "Export ready · due in 5 days", button: "Send", done: "Export sent to the customer" },
  { id: "r3", kind: "Correction", who: "Arjun Pillai", note: "Name spelling · due in 9 days", button: "Review", done: "Correction approved" },
];

export const PRIVACY_FACTS = [
  { t: "Data stored in", v: "India (Mumbai region)" },
  { t: "Grievance officer", v: "[Name] · [email] · shown on every notice" },
  { t: "Retention", v: "[Retention periods per data type — confirm with counsel]" },
];
