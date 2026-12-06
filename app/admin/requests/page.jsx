/*
 * /admin/requests — Stock checks & requests (A4).
 */

import { RequestsView } from "@/app/components/admin/requests/RequestsView";

export const metadata = { title: "Requests" };

export default function AdminRequestsPage() {
  return <RequestsView />;
}
