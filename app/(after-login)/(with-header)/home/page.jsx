/*
 * After Login home = "Browse cars" (design screen C0).
 * URL: /home — this is where the buyer lands after logging in, and where the
 * CARNEX logo in the header points.
 *
 * The page is a server component; all the interactive search/filter logic is
 * inside <BrowseCars /> (a client component).
 */

import { BrowseCars } from "@/app/components/after-login/browse/BrowseCars";

export const metadata = { title: "Browse cars" };

export default function AfterLoginHomePage() {
  return (
    <div className="flex-1 bg-white">
      <main className="mx-auto flex max-w-[1280px] flex-col gap-[22px] px-4 py-6 sm:px-8 sm:py-7">
        <BrowseCars />
      </main>
    </div>
  );
}
