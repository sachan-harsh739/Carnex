/*
 * /super-admin — Platform overview (Super Admin dashboard).
 */

import { SuperDashboardView } from "@/app/components/super-admin/dashboard/SuperDashboardView";

// "absolute": a title template does not apply to the page in its own folder.
export const metadata = { title: { absolute: "Dashboard · CARNEX Super Admin" } };

export default function SuperAdminDashboardPage() {
  return <SuperDashboardView />;
}
