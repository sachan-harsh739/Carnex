/*
 * Every Super Admin page address lives here, in one place.
 *
 * The Super Admin section sits under /super-admin and is completely separate
 * from the Admin section (/admin), the Dealer section (/dealer) and the
 * customer site. If a URL ever changes, update it here once.
 */

export const SUPER = {
  dashboard: "/super-admin", // Platform overview
  audit: "/super-admin/audit", // Approvals & audit log
  rules: "/super-admin/rules", // Platform rules & settings
  permissions: "/super-admin/permissions", // Roles, access, team members
  revenue: "/super-admin/revenue", // Revenue & fee ledger
  cities: "/super-admin/cities", // Cities & service areas
  policies: "/super-admin/policies", // Chat policy, templates, consent
  profile: "/super-admin/profile", // My profile

  // Links that leave the Super Admin section.
  adminView: "/admin", // "Switch to Admin view →"
  adminTickets: "/admin/tickets", // price-breach tickets are handled by Admin
  adminDealers: "/admin/dealers", // dealer directory (from the fee ledger)

  // No real login yet — staff log out to the shared staff log in page.
  login: "/dealer/login",
};

/*
 * Links in the navy sidebar ("Super admin menu").
 *   badge: "approvals" → shows the live count of approvals still waiting
 *          (it drops as you Approve / Reject on the Dashboard or Audit page).
 */
export const SUPER_NAV = [
  { label: "Dashboard", href: SUPER.dashboard },
  { label: "Approvals & audit log", href: SUPER.audit, badge: "approvals" },
  { label: "Rules & settings", href: SUPER.rules },
  { label: "Permissions", href: SUPER.permissions },
  { label: "Revenue & fees", href: SUPER.revenue },
  { label: "Cities & service areas", href: SUPER.cities },
  { label: "Policies & messages", href: SUPER.policies },
];

/*
 * What the white top bar shows on the left, per page.
 *   { title, sub } — bold page name + grey line
 *   { city: true } — the "City" picker (Rules and Profile)
 *   null           — nothing (Audit)
 */
export const SUPER_HEADERS = {
  [SUPER.dashboard]: { title: "Dashboard", sub: "All cities · platform overview" },
  [SUPER.audit]: null,
  [SUPER.rules]: { city: true },
  [SUPER.permissions]: { title: "Permissions", sub: "Roles, access and team members" },
  [SUPER.revenue]: { title: "Revenue & fees", sub: "All cities" },
  [SUPER.cities]: { title: "Cities & service areas", sub: "Where CARNEX shows dealer offers" },
  [SUPER.policies]: { title: "Policies & messages", sub: "Chat policy, notification templates, consent" },
  [SUPER.profile]: { city: true },
};

/* Items in the "Anitesh · Super admin ▾" menu (Log out is added separately). */
export const SUPER_ACCOUNT_MENU = [
  { label: "My profile", href: SUPER.profile },
  { label: "Audit log", href: SUPER.audit },
  { label: "Change password", href: `${SUPER.profile}#security` },
  { label: "Two-step verification", href: `${SUPER.profile}#security`, extra: "On" },
];
