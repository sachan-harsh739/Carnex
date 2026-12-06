/*
 * Layout for the signed-in dealer pages (Dashboard, Price round, Inventory, …).
 *
 * "(portal)" is a Next.js route group: the brackets keep it OUT of the URL,
 * so (portal)/inventory/page.jsx is served at /dealer/inventory.
 * Every page inside gets the navy sidebar and white top bar from DealerShell.
 */

import { DealerShell } from "@/app/components/dealer/DealerShell";

export default function DealerPortalLayout({ children }) {
  return <DealerShell>{children}</DealerShell>;
}
