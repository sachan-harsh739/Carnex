/*
 * The signed-in Super Admin (mock).
 * Later: GET /api/super-admin/me
 */

/** @type {import("./types").SuperUser} */
export const SUPER_USER = {
  firstName: "Anitesh",
  initial: "A",
  role: "Super admin",
  scope: "ALL CITIES", // sidebar badge: "SUPER ADMIN · ALL CITIES"
};

/* Options of the "City" picker in the top bar (Rules and Profile pages). */
export const CITY_OPTIONS = ["Noida / Greater Noida (pilot)", "All cities (defaults)"];
