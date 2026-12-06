/*
 * /admin — Admin Dashboard (A1).
 * The page itself is a thin server component; the interactive view lives in
 * app/components/admin/dashboard/DashboardView.jsx.
 */

import { DashboardView } from "@/app/components/admin/dashboard/DashboardView";

// "absolute": a title template does not apply to the page in its own folder.
export const metadata = { title: { absolute: "Dashboard · CARNEX Admin" } };

export default function AdminDashboardPage() {
  return <DashboardView />;
}
