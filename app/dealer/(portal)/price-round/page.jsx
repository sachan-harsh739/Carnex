/* /dealer/price-round — Monthly price round (D0, last 7 days of the month). */

import { PriceRoundView } from "@/app/components/dealer/price-round/PriceRoundView";

export const metadata = { title: "Monthly price round" };

export default function PriceRoundPage() {
  return <PriceRoundView />;
}
