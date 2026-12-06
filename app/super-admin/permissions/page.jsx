/*
 * /super-admin/permissions — role matrix and CARNEX team members.
 */

import { PermissionsView } from "@/app/components/super-admin/permissions/PermissionsView";

export const metadata = { title: "Permissions" };

export default function Page() {
  return <PermissionsView />;
}
