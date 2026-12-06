/*
 * Dealer offers / quotes (design screen C3) — URL: /quotes?car=<slug>.
 * Opened by "See offers" on car cards, the car page and My requests.
 *
 * `searchParams` is a Promise in this Next.js version, so we await it.
 * Unknown or missing ?car= values fall back to the Creta.
 */

import { PageShell } from "@/app/components/after-login/ui";
import { QuotesView } from "@/app/components/after-login/quotes/QuotesView";
import { QUOTE_CARS } from "@/app/data/after-login/quotes";

function pickSlug(car) {
  return car && QUOTE_CARS[car] ? car : "creta";
}

export async function generateMetadata({ searchParams }) {
  const { car } = await searchParams;
  return { title: `${QUOTE_CARS[pickSlug(car)].name} offers` };
}

export default async function QuotesPage({ searchParams }) {
  const { car } = await searchParams;
  const slug = pickSlug(car);
  return (
    <PageShell bg="slate" gap={24}>
      {/* key={slug} resets all filters/chat state when switching to another car */}
      <QuotesView key={slug} slug={slug} />
    </PageShell>
  );
}
