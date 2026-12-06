/*
 * /admin/dealers/verify — Verify new dealers (A2).
 * Sits under /admin/dealers so the "Dealers" sidebar link stays highlighted.
 */

import { VerifyView } from "@/app/components/admin/dealers/VerifyView";

export const metadata = { title: "Verify dealers" };

export default function AdminVerifyDealersPage() {
  return <VerifyView />;
}
