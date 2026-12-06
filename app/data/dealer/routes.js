/*
 * Every Dealer page address lives here, in one place.
 *
 * Why: dealer pages link to each other a lot (sidebar, "To do" cards, buttons).
 * If a URL ever changes, we update it here once instead of in every file.
 *
 * All dealer pages sit under /dealer (the public "Become a partner" and
 * "Dealer log in" pages of the Before Login site stay at /dealers/...).
 */

export const DEALER = {
  dashboard: "/dealer", // D · Dashboard (home after login)
  priceRound: "/dealer/price-round", // D0 · Monthly price round
  offers: "/dealer/offers", // D0b · Update offers & pricing
  inventory: "/dealer/inventory", // D0c · Inventory
  bookings: "/dealer/bookings", // D1 · Buyer bookings
  fees: "/dealer/fees", // D5 · Fees & statements
  showroom: "/dealer/showroom", // D6 · Showroom, staff & payout settings
  support: "/dealer/support", // D7 · Dealer help & support
  profile: "/dealer/profile", // D · My profile
  pending: "/dealer/pending", // D · New dealer, waiting for verification
  login: "/dealer/login", // P10 · Dealer & staff log in
  join: "/dealer/join", // P9 · Become a dealer partner

  // Pages that belong to the public (Before Login) site.
  publicHome: "/",
  buyerLogin: "/login",
  faq: "/help",
};

/*
 * The six links in the navy sidebar.
 * `badge` is the small pill on the right ("LIVE" or a count).
 */
export const DEALER_NAV = [
  { label: "Dashboard", href: DEALER.dashboard },
  { label: "Monthly price round", href: DEALER.priceRound, badge: { text: "LIVE", tone: "live" } },
  { label: "Update offers & pricing", href: DEALER.offers },
  { label: "Inventory", href: DEALER.inventory },
  { label: "Buyer bookings", href: DEALER.bookings, badge: { text: "2", tone: "count" } },
  { label: "Fees & statements", href: DEALER.fees },
];

/* Items in the account dropdown (top-right "Vikram · Owner"). Log out is added separately. */
export const DEALER_ACCOUNT_MENU = [
  { label: "My profile", href: DEALER.profile },
  { label: "Showroom & staff settings", href: DEALER.showroom },
  { label: "Help & support", href: DEALER.support },
];
