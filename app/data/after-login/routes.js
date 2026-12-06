/*
 * All After Login page addresses live here, in one place.
 *
 * Why: pages link to each other a lot (cards, buttons, breadcrumbs). If a URL
 * ever changes, we update it here once instead of hunting through every file.
 */

export const AL = {
  home: "/home", // C0 · Browse cars (the page users land on after login)
  car: (slug) => `/home/cars/${slug}`, // Car detail (logged in)
  quotes: (car = "creta") => `/quotes?car=${car}`, // C3 · Dealer offers for one car
  booking: "/booking", // C4 · Book & pay dealer
  payment: "/payment", // C4b · Payment breakdown & coupons
  tracking: "/tracking", // C5 · Booking & delivery tracker
  myRequests: "/my-requests", // C1 · Unfinished bookings
  myBookings: "/my-bookings", // Confirmed bookings
  allocationLetter: "/allocation-letter",
  rateDealer: "/rate-dealer",
  wishlist: "/wishlist",
  notifications: "/notifications",
  account: "/account", // C7 · Account, privacy & consent
  support: "/support", // C8 · Contact support
  ticket: "/support/ticket", // C9 · One support ticket
  allocationEmail: "/emails/allocation", // Email preview · allocation letter
  invoiceEmail: "/emails/invoice", // Email preview · payment invoice

  // Pages that belong to the Before Login section.
  logout: "/login", // "Log out" goes back to the public login page
  helpCentre: "/help", // The public help centre (FAQ)
};

/*
 * The four main tabs in the After Login header.
 * `match` lists the URL starts that should highlight each tab, so the right
 * tab stays orange-underlined on deeper pages (e.g. /payment → "Bookings").
 */
export const AL_NAV = [
  { label: "Browse cars", href: AL.home, match: ["/home", "/quotes"] },
  { label: "My requests", href: AL.myRequests, match: ["/my-requests"] },
  {
    label: "Bookings",
    href: AL.myBookings,
    match: ["/my-bookings", "/booking", "/payment", "/tracking", "/allocation-letter", "/rate-dealer"],
  },
  { label: "Help", href: AL.support, match: ["/support"] },
];

/* Items in the round "R" account dropdown, top-right of the header. */
export const AL_ACCOUNT_MENU = [
  { label: "My account", href: AL.account },
  { label: "My bookings", href: AL.myBookings },
  { label: "My requests", href: AL.myRequests },
  { label: "Wishlist", href: AL.wishlist },
  { label: "Notifications", href: AL.notifications },
  { label: "Help & support", href: AL.support },
];
