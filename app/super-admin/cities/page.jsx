/*
 * /super-admin/cities — cities, launch readiness and service pincodes.
 */

import { CitiesView } from "@/app/components/super-admin/cities/CitiesView";

export const metadata = { title: "Cities & service areas" };

export default function Page() {
  return <CitiesView />;
}
