/*
 * Notifications — updates about bookings, tickets and wishlist price drops.
 * Opened from the bell icon in the header (or the account menu).
 */

import { PageShell } from "@/app/components/after-login/ui";
import { NotificationList } from "@/app/components/after-login/notifications/NotificationList";

export const metadata = { title: "Notifications" };

export default function NotificationsPage() {
  return (
    <PageShell bg="slate" width={860} gap={18}>
      <NotificationList />
    </PageShell>
  );
}
