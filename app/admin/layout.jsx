/*
 * Layout for the whole Admin section (everything under /admin).
 *
 *   - Sets the browser-tab title pattern ("Requests · CARNEX Admin").
 *   - Wraps every admin page in AdminShell (white sidebar + search header).
 *
 * The Admin section is completely separate from /dealer and the customer
 * site: its own routes, components (app/components/admin) and mock data
 * (app/data/admin).
 *
 * Note: there is no real login yet (frontend only). Later, this is the place
 * to check the admin session and redirect logged-out visitors.
 */

import { AdminShell } from "@/app/components/admin/AdminShell";

export const metadata = {
  title: { template: "%s · CARNEX Admin", default: "Dashboard · CARNEX Admin" },
};

export default function AdminLayout({ children }) {
  return <AdminShell>{children}</AdminShell>;
}
