/*
 * /super-admin/revenue — platform fee revenue and the fee ledger by dealer.
 */

import { RevenueView } from "@/app/components/super-admin/revenue/RevenueView";

export const metadata = { title: "Revenue & fees" };

export default function Page() {
  return <RevenueView />;
}
