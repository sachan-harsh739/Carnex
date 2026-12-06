/* /dealer/inventory — Inventory (D0c): stock by variant and colour. */

import { InventoryView } from "@/app/components/dealer/inventory/InventoryView";

export const metadata = { title: "Inventory" };

export default function InventoryPage() {
  return <InventoryView />;
}
