import "server-only";
import { and, asc, eq, gte, sql } from "drizzle-orm";
import { getDb } from "../config/db";
import { carVariants, cars, dealers, dealerOffers } from "../models/schema";
import { formatLakhRange } from "@/shared/format";

const today = sql`UTC_DATE()`;

/**
 * Scores offers on overall value, not just price: on-road price (60%),
 * delivery speed (25%) and dealer reliability (15%). Lower is better.
 */
function rank(offers) {
  if (!offers.length) return offers;
  const prices = offers.map((o) => o.onRoadPrice);
  const days = offers.map((o) => o.deliveryDays);
  const span = (arr) => Math.max(1, Math.max(...arr) - Math.min(...arr));
  const minP = Math.min(...prices);
  const minD = Math.min(...days);
  const scored = offers.map((o) => ({
    ...o,
    score: ((o.onRoadPrice - minP) / span(prices)) * 0.6 + ((o.deliveryDays - minD) / span(days)) * 0.25 + ((100 - o.reliabilityPct) / 100) * 0.15,
  }));
  const ordered = [...scored].sort((a, b) => a.score - b.score);
  const recommended = new Set(ordered.slice(0, 3).map((o) => o.id));
  const bestId = ordered[0].id;
  const median = [...prices].sort((a, b) => a - b)[Math.floor(prices.length / 2)];
  return scored.map((o) => ({ ...o, recommended: recommended.has(o.id), best: o.id === bestId, savesVsMedian: Math.max(0, median - o.onRoadPrice) }));
}

/** Live offers for one variant, with dealer identities masked. */
export async function offersForVariant(carSlug, variantId) {
  const db = getDb();
  const car = await db.query.cars.findFirst({ where: and(eq(cars.slug, carSlug), eq(cars.isActive, true)) });
  if (!car) return null;
  const variants = await db.select().from(carVariants).where(eq(carVariants.carId, car.id)).orderBy(asc(carVariants.sortOrder), asc(carVariants.exShowroomPrice));
  if (!variants.length) return null;
  const variant = variants.find((v) => v.id === Number(variantId)) ?? variants.find((v) => v.isMostBooked) ?? variants[0];

  const rows = await db
    .select({ offer: dealerOffers, maskedName: dealers.maskedName, reliabilityPct: dealers.reliabilityPct, city: dealers.city })
    .from(dealerOffers)
    .innerJoin(dealers, eq(dealers.id, dealerOffers.dealerId))
    .where(and(eq(dealerOffers.variantId, variant.id), eq(dealerOffers.isActive, true), eq(dealers.status, "active"), gte(dealerOffers.validUntil, today)))
    .orderBy(asc(dealerOffers.onRoadPrice));

  const now = Date.now();
  const offers = rank(
    rows.map(({ offer, maskedName, reliabilityPct, city }) => ({
      id: offer.id,
      dealer: maskedName,
      city,
      reliabilityPct,
      exShowroom: offer.exShowroom,
      dealerDiscount: offer.dealerDiscount,
      manufacturerBenefits: offer.manufacturerBenefits,
      rtoRoadTax: offer.rtoRoadTax,
      insurance: offer.insurance,
      accessories: offer.accessories,
      otherCharges: offer.otherCharges,
      onRoadPrice: offer.onRoadPrice,
      bookingAmount: offer.bookingAmount,
      stockStatus: offer.stockStatus,
      deliveryDate: offer.deliveryDate,
      deliveryDays: Math.max(0, Math.round((new Date(`${offer.deliveryDate}T00:00:00Z`).getTime() - now) / 86400000)),
      validUntil: offer.validUntil,
    }))
  );

  return {
    car: { slug: car.slug, name: `${car.brand} ${car.model}`, artShape: car.artShape, artColor: car.artColor, colors: car.colors, priceLabel: formatLakhRange(car.priceMin, car.priceMax) },
    variant: { id: variant.id, name: variant.name, engine: variant.engine, transmission: variant.transmission, exShowroomPrice: variant.exShowroomPrice },
    variants: variants.map((v) => ({ id: v.id, name: v.name, engine: v.engine, transmission: v.transmission })),
    offers,
  };
}

/** Recomputes an offer's on-road total from its line items. */
export function offerTotal(o) {
  return o.exShowroom - o.dealerDiscount - o.manufacturerBenefits + o.rtoRoadTax + o.insurance + o.accessories + o.otherCharges;
}
