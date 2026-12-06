/*
 * Layout for the whole Super Admin section (everything under /super-admin).
 *
 *   - Sets the browser-tab title pattern ("Permissions · CARNEX Super Admin").
 *   - Wraps every page in SuperAdminShell (navy sidebar + top bar) and the
 *     shared Super Admin state (approvals, city picker).
 *
 * The Super Admin section is completely separate from /admin, /dealer and the
 * customer site: its own routes, components (app/components/super-admin) and
 * mock data (app/data/super-admin).
 *
 * Note: there is no real login yet (frontend only). Later, this is the place
 * to check the Super Admin session and redirect everyone else.
 */

import { SuperAdminShell } from "@/app/components/super-admin/SuperAdminShell";

export const metadata = {
  title: { template: "%s · CARNEX Super Admin", default: "Dashboard · CARNEX Super Admin" },
};

export default function SuperAdminLayout({ children }) {
  return <SuperAdminShell>{children}</SuperAdminShell>;
}
