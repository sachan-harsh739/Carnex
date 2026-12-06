/*
 * /admin/profile — the signed-in admin's own profile.
 */

import { ProfileView } from "@/app/components/admin/profile/ProfileView";

export const metadata = { title: "My profile" };

export default function AdminProfilePage() {
  return <ProfileView />;
}
