/*
 * /dealer — Dealer Dashboard (D · home after login).
 * The page itself is a thin server component; the interactive view is in
 * app/components/dealer/dashboard/DashboardView.jsx.
 */

import { DashboardView } from "@/app/components/dealer/dashboard/DashboardView";

export const metadata = { title: "Dashboard" };

export default function DealerDashboardPage() {
  return <DashboardView />;
}
