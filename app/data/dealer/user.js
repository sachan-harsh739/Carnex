/*
 * The signed-in dealer staff member and their dealership (shown in the
 * header, account menu and profile page).
 *
 * API-ready: replace with GET /api/dealer/me once real login exists.
 */

/** @type {import("./types").DealerUser} */
export const DEALER_USER = {
  firstName: "Vikram",
  role: "Owner",
  initial: "V",
  dealership: "[Dealership name]",
  brand: "Hyundai",
  status: "Verified · Agreement signed",
};
