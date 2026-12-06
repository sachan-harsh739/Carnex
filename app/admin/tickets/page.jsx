/*
 * /admin/tickets — Support tickets, grouped by customer (A3).
 */

import { TicketsView } from "@/app/components/admin/tickets/TicketsView";

export const metadata = { title: "Support tickets" };

export default function AdminTicketsPage() {
  return <TicketsView />;
}
