/*
 * Wishlist — cars the buyer saved with the heart button.
 * The list itself is interactive (remove), so it's a client component.
 */

import Link from "next/link";
import { PageShell, PageTitle, btn } from "@/app/components/after-login/ui";
import { WishlistGrid } from "@/app/components/after-login/wishlist/WishlistGrid";
import { AL } from "@/app/data/after-login/routes";

export const metadata = { title: "Wishlist" };

export default function WishlistPage() {
  return (
    <PageShell bg="white" gap={20}>
      <PageTitle
        title="Wishlist"
        sub="Cars you’ve saved. We’ll tell you when a dealer lowers the price or adds a special offer."
        action={
          <Link href={AL.home} className={btn.outline}>
            Browse more cars
          </Link>
        }
      />
      <WishlistGrid />
    </PageShell>
  );
}
