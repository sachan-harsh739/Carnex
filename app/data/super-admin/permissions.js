/*
 * Permissions mock data: the role matrix and the CARNEX team list.
 * Later: GET /api/super-admin/permissions?scope=carnex|dealer,
 *        GET /api/super-admin/team and
 *        POST /api/super-admin/permissions/change-requests (needs a 2nd approver)
 */

/* Access levels, in the order a click cycles through them. */
export const LEVELS = ["none", "view", "edit", "approve"];

/* How each level looks: text, background, text colour, border. */
export const LEVEL_STYLE = {
  none: { t: "—", bg: "#F8FAFC", fg: "#64748B", bd: "#E2E8F0" },
  view: { t: "View", bg: "#DBEAFE", fg: "#1E3A8A", bd: "#DBEAFE" },
  edit: { t: "Edit", bg: "#FFF7ED", fg: "#9A3412", bd: "#FED7AA" },
  approve: { t: "Approve", bg: "#0B192C", fg: "#FFFFFF", bd: "#0B192C" },
};

export const LEVEL_LEGEND = [
  { k: "none", d: "no access" },
  { k: "view", d: "read only" },
  { k: "edit", d: "can change" },
  { k: "approve", d: "can sign off" },
];

export const PERMISSION_VIEWS = [
  { id: "matrix", label: "Role matrix" },
  { id: "people", label: "CARNEX team (8)" },
];

export const PERMISSION_SCOPES = [
  { id: "carnex", label: "CARNEX team" },
  { id: "dealer", label: "Dealer accounts" },
];

/*
 * The matrix per scope.
 *   roles:  { id, name, people, locked } — locked roles can't be changed
 *   groups: { group, features: [{ id, name, note, levels: [one per role] }] }
 */
/** @type {Record<string, import("./types").PermissionScope>} */
export const PERMISSION_MATRIX = {
  carnex: {
    roles: [
      { id: "super", name: "Super admin", people: "2 people", locked: true },
      { id: "ops", name: "Ops admin", people: "3 people" },
      { id: "dr", name: "Dealer relations", people: "2 people" },
      { id: "support", name: "Support", people: "4 people" },
      { id: "finance", name: "Finance", people: "1 person" },
    ],
    groups: [
      {
        group: "BUYERS & BOOKINGS",
        features: [
          { id: "requests", name: "Buyer requests", note: "Stock checks, payment status", levels: ["approve", "edit", "view", "view", "none"] },
          { id: "contact", name: "Buyer name, phone & address", note: "Every view is audit-logged", levels: ["approve", "view", "view", "view", "none"] },
          { id: "bookings", name: "Bookings & refunds", note: "Track bookings, start refunds", levels: ["approve", "edit", "none", "view", "edit"] },
          { id: "tickets", name: "Support tickets", note: "Reply, raise priority, resolve", levels: ["approve", "edit", "none", "edit", "none"] },
        ],
      },
      {
        group: "DEALERS",
        features: [
          { id: "offers", name: "Dealer offers", note: "Sealed prices · views are logged", levels: ["approve", "approve", "view", "view", "none"] },
          { id: "verify", name: "Verify dealers & documents", note: "Approve new showrooms", levels: ["approve", "edit", "approve", "none", "none"] },
          { id: "strikes", name: "Warn, strike or suspend", note: "Suspension needs a 2nd approver", levels: ["approve", "edit", "edit", "none", "none"] },
          { id: "chats", name: "Read buyer–dealer chats", note: "Original text · opens are logged", levels: ["approve", "view", "view", "view", "none"] },
        ],
      },
      {
        group: "MONEY",
        features: [
          { id: "ledger", name: "Fee ledger & dealer invoices", note: "Platform fee per delivered car", levels: ["approve", "view", "none", "none", "edit"] },
          { id: "closeout", name: "Verify close-outs", note: "Fee + invoice + handover photo", levels: ["approve", "edit", "none", "none", "edit"] },
          { id: "waive", name: "Waive fees or breaches", note: "Always needs a 2nd approver", levels: ["approve", "edit", "none", "none", "none"] },
        ],
      },
      {
        group: "PLATFORM",
        features: [
          { id: "catalog", name: "Catalog & price changes", note: "Reference prices, manufacturer changes", levels: ["approve", "edit", "none", "none", "none"] },
          { id: "rules", name: "Rules, fees & payment mode", note: "Changes need a 2nd Super admin", levels: ["approve", "none", "none", "none", "none"] },
          { id: "cities", name: "Cities & service areas", note: "Go live, pincodes", levels: ["approve", "view", "view", "none", "none"] },
          { id: "policies", name: "Templates, consent & chat policy", note: "", levels: ["approve", "view", "none", "view", "none"] },
          { id: "perms", name: "Roles & permissions", note: "This page", levels: ["approve", "none", "none", "none", "none"] },
          { id: "audit", name: "Audit log", note: "Read-only for everyone", levels: ["view", "view", "none", "none", "view"] },
        ],
      },
    ],
    note: "Super admin is locked to full access. A second Super admin must approve any change to permissions, rules or fees.",
  },
  dealer: {
    roles: [
      { id: "owner", name: "Dealer owner", people: "42 people", locked: true },
      { id: "manager", name: "Sales manager", people: "31 people" },
      { id: "sales", name: "Sales executive", people: "58 people" },
      { id: "accounts", name: "Accounts", people: "7 people" },
    ],
    groups: [
      {
        group: "PRICES & OFFERS",
        features: [
          { id: "round", name: "Monthly price round", note: "Set prices 24–30 of each month", levels: ["approve", "edit", "view", "none"] },
          { id: "update", name: "Update offers & pricing", note: "2 lower-only updates a month", levels: ["approve", "edit", "none", "none"] },
          { id: "inventory", name: "Inventory & VINs", note: "", levels: ["approve", "edit", "edit", "view"] },
        ],
      },
      {
        group: "BUYERS",
        features: [
          { id: "stock", name: "Confirm stock (24h)", note: "Counts toward reliability", levels: ["approve", "edit", "edit", "none"] },
          { id: "letter", name: "Send allocation letter", note: "VIN + 5 photos", levels: ["approve", "edit", "edit", "none"] },
          { id: "msg", name: "Message buyers", note: "Monitored by CARNEX", levels: ["edit", "edit", "edit", "none"] },
        ],
      },
      {
        group: "MONEY & ACCOUNT",
        features: [
          { id: "fee", name: "Pay platform fee & upload invoice", note: "Close-out after delivery", levels: ["approve", "edit", "none", "edit"] },
          { id: "statements", name: "Fees & statements", note: "", levels: ["view", "view", "none", "view"] },
          { id: "staff", name: "Showroom & staff settings", note: "Add staff, set their access", levels: ["approve", "none", "none", "none"] },
        ],
      },
    ],
    note: "This is the most a dealer owner can give their staff. Owners pick the exact access per person from Showroom & staff settings.",
  },
};

/* Roles a CARNEX team member can have, and their avatar colours. */
export const TEAM_ROLES = ["Super admin", "Ops admin", "Dealer relations", "Support", "Finance"];
export const ROLE_AVATAR = {
  "Super admin": { bg: "#0B192C", fg: "#FFFFFF" },
  "Ops admin": { bg: "#DBEAFE", fg: "#1E3A8A" },
  "Dealer relations": { bg: "#F1F5F9", fg: "#334155" },
  Support: { bg: "#FFF7ED", fg: "#9A3412" },
  Finance: { bg: "#F1F5F9", fg: "#334155" },
};

/** CARNEX team. self = you (your own role is locked). @type {import("./types").TeamMember[]} */
export const TEAM = [
  { id: "anitesh", i: "A", name: "Anitesh", email: "anitesh@carnex.in", city: "All cities", role: "Super admin", tfa: "On", seen: "Now", status: "Active", self: true },
  { id: "ritu", i: "R", name: "Ritu Sharma", email: "ritu@carnex.in", city: "All cities", role: "Super admin", tfa: "On", seen: "2h ago", status: "Active" },
  { id: "kunal", i: "K", name: "Kunal Verma", email: "kunal@carnex.in", city: "Noida", role: "Ops admin", tfa: "On", seen: "12 min ago", status: "Active" },
  { id: "neha", i: "N", name: "Neha Bansal", email: "neha@carnex.in", city: "Noida", role: "Ops admin", tfa: "On", seen: "1h ago", status: "Active" },
  { id: "arvind", i: "A", name: "Arvind Rao", email: "arvind@carnex.in", city: "Noida", role: "Dealer relations", tfa: "On", seen: "3h ago", status: "Active" },
  { id: "sana", i: "S", name: "Sana Qureshi", email: "sana@carnex.in", city: "Noida", role: "Support", tfa: "On", seen: "5 min ago", status: "Active" },
  { id: "meera", i: "M", name: "Meera Iyer", email: "meera@carnex.in", city: "All cities", role: "Finance", tfa: "On", seen: "Yesterday", status: "Active" },
  { id: "dev", i: "D", name: "Dev Malhotra", email: "dev@carnex.in", city: "Ghaziabad", role: "Ops admin", tfa: "Off", seen: "Invite sent 20 Nov", status: "Invited" },
];

/* Cities a new team member can be invited for (Invite form). */
export const INVITE_CITIES = ["All cities", "Noida", "Ghaziabad", "Gurugram"];

export const DEALER_ACCOUNTS_NOTE = { owners: 42, staff: 96 };
