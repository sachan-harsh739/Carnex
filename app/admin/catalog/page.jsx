/*
 * /admin/catalog — Catalog & price changes (A7).
 */

import { CatalogView } from "@/app/components/admin/catalog/CatalogView";

export const metadata = { title: "Catalog & prices" };

export default function AdminCatalogPage() {
  return <CatalogView />;
}
