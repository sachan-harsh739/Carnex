/*
 * Every Admin page address lives here, in one place.
 *
 * Why: admin pages link to each other a lot (sidebar, "Right now" cards,
 * action queue, buttons). If a URL ever changes, we update it here once.
 *
 * The whole Admin section sits under /admin and is completely separate from
 * the Dealer section (/dealer) and the customer site.
 */

export const ADMIN = {
  dashboard: "/admin", // A1 · Dashboard
  requests: "/admin/requests", // A4 · Stock checks & requests
  bookings: "/admin/bookings", // A5 · Bookings, payments & refunds
  dealers: "/admin/dealers", // A6 · Dealer directory (offers + chats)
  verify: "/admin/dealers/verify", // A2 · Verify new dealer documents
  tickets: "/admin/tickets", // A3 · Support tickets (customer-wise)
  catalog: "/admin/catalog", // A7 · Catalog & price changes
  profile: "/admin/profile", // A · My profile

  // No real admin login yet — staff log out to the shared staff log in page.
  login: "/dealer/login",
};

/*
 * The links in the white sidebar ("Admin menu").
 *   badge.text — the small count on the right
 *   badge.tone — "count" (grey pill) or "alert" (orange pill)
 *   match      — extra URL prefixes that also highlight this link
 *                (the Verify page belongs to "Dealers").
 */
export const ADMIN_NAV = [
  { label: "Dashboard", href: ADMIN.dashboard },
  { label: "Requests", href: ADMIN.requests },
  { label: "Bookings & refunds", href: ADMIN.bookings },
  { label: "Dealers", href: ADMIN.dealers, badge: { text: "2", tone: "count" }, match: [ADMIN.verify] },
  { label: "Support tickets", href: ADMIN.tickets, badge: { text: "9", tone: "count" } },
  { label: "Catalog & price changes", href: ADMIN.catalog, badge: { text: "1", tone: "alert" } },
];

/*
 * Items in the "Kunal · Ops admin ▾" account menu (Log out is added separately).
 * `extra` is the small blue text on the right ("On").
 */
export const ADMIN_ACCOUNT_MENU = [
  { label: "My profile", href: ADMIN.profile },
  { label: "Change password", href: `${ADMIN.profile}#security` },
  { label: "Two-step verification", href: `${ADMIN.profile}#security`, extra: "On" },
];
