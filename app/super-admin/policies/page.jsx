/*
 * /super-admin/policies — chat policy, notification templates, consent.
 *
 * The view reads ?tab= from the address (useSearchParams), so it sits inside
 * <Suspense> as Next.js requires for statically rendered pages.
 */

import { Suspense } from "react";
import { PoliciesView } from "@/app/components/super-admin/policies/PoliciesView";

export const metadata = { title: "Policies & messages" };

export default function Page() {
  return (
    <Suspense>
      <PoliciesView />
    </Suspense>
  );
}
