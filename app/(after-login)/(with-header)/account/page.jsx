/*
 * Account (design screen C7) — profile, privacy & consent, notification
 * channels, devices and data requests. Reached from the account menu.
 */

import { PageShell } from "@/app/components/after-login/ui";
import { AccountSettings } from "@/app/components/after-login/account/AccountSettings";

export const metadata = { title: "Account" };

export default function AccountPage() {
  return (
    <PageShell bg="slate" gap={22}>
      <h1 className="m-0 font-display text-[28px] font-bold sm:text-[34px]">Account</h1>
      <AccountSettings />
    </PageShell>
  );
}
