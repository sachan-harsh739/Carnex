/*
 * /super-admin/audit — approvals waiting for you + the full audit log.
 */

import { AuditView } from "@/app/components/super-admin/audit/AuditView";

export const metadata = { title: "Approvals & audit log" };

export default function Page() {
  return <AuditView />;
}
