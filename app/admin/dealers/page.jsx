/*
 * /admin/dealers — Dealer directory (A6): offers, buyer chats, new-dealer documents.
 */

import { DealersView } from "@/app/components/admin/dealers/DealersView";

export const metadata = { title: "Dealers" };

export default function AdminDealersPage() {
  return <DealersView />;
}
