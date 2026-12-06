/*
 * /super-admin/profile — the signed-in Super Admin's own profile.
 */

import { SuperProfileView } from "@/app/components/super-admin/profile/SuperProfileView";

export const metadata = { title: "My profile" };

export default function Page() {
  return <SuperProfileView />;
}
