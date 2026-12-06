import "server-only";
import { and, asc, desc, eq, gte, inArray, lte, sql } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "../config/db";
import { carImages, carVariants, cars, dealers, dealerOffers } from "../models/schema";
import { formatLakhRange, fuelLabel, seatsLabel } from "@/shared/format";

/* ------------------------------------------------------------ Query input */

const csv = (allowed) =>
  z
    .union([z.string(), z.array(z.string())])
    .optional()
    .transform((v) => (Array.isArray(v) ? v : v ? v.split(",") : []).map((s) => s.trim()).filter((s) => allowed.includes(s)));

export const PER_PAGE_OPTIONS = [10, 12, 25, 50];
export const SORTS = ["popular", "price_asc", "price_desc", "dealers"];

export const carQuerySchema = z.object({
  q: z.string().trim().max(80).optional().default(""),
  brand: z.string().trim().max(60).optional().default(""),
  body: z.enum(["all", "suv", "hatch", "sedan", "mpv"]).catch("all").default("all"),
  minPrice: z.coerce.number().min(0).max(100).optional().catch(undefined), // lakh
  maxPrice: z.coerce.number().min(0).max(100).optional().catch(undefined), // lakh
  fuel: csv(["petrol", "diesel", "cng", "electric"]),
  trans: csv(["manual", "automatic"]),
  seats: z.enum(["", "5", "7"]).catch("").default(""),
  sort: z.enum(SORTS).catch("popular").default("popular"),
  page: z.coerce.number().int().min(1).max(1000).catch(1).default(1),
  perPage: z.coerce
    .number()
    .int()
    .refine((n) => PER_PAGE_OPTIONS.includes(n))
    .catch(12)
    .default(12),
});

/** Parses URLSearchParams (or a plain object) into validated filters. */
export function parseCarQuery(params) {
  const obj = params instanceof URLSearchParams ? Object.fromEntries(params.entries()) : { ...params };
  return carQuerySchema.parse(obj);
}

/* ---------------------------------------------------------- Shared pieces */

const today = sql`UTC_DATE()`;

/** Number of active, verified dealers with a live offer for the car. */
const dealersCountSql = sql`(
  SELECT COUNT(DISTINCT o.dealer_id) FROM ${dealerOffers} o
  JOIN ${dealers} d ON d.id = o.dealer_id
  WHERE o.car_id = ${cars.id} AND o.is_active = 1 AND d.status = 'active' AND o.valid_until >= ${today}
)`.mapWith(Number);

const likeEscape = (s) => s.replace(/[\\%_]/g, (c) => `\\${c}`);

function buildWhere(f) {
  const conds = [eq(cars.isActive, true)];
  if (f.q) {
    const term = `%${likeEscape(f.q)}%`;
    conds.push(sql`(CONCAT(${cars.brand}, ' ', ${cars.model}) LIKE ${term} OR ${cars.typeLabel} LIKE ${term})`);
  }
  if (f.brand) conds.push(eq(cars.brand, f.brand));
  if (f.body !== "all") conds.push(eq(cars.bodyType, f.body));
  // A car matches a budget if any part of its price range falls inside it.
  if (f.minPrice != null) conds.push(gte(cars.priceMax, Math.round(f.minPrice * 100000)));
  if (f.maxPrice != null) conds.push(lte(cars.priceMin, Math.round(f.maxPrice * 100000)));
  if (f.fuel.length) conds.push(sql`JSON_OVERLAPS(${cars.fuelTypes}, CAST(${JSON.stringify(f.fuel)} AS JSON))`);
  if (f.trans.length) conds.push(sql`JSON_OVERLAPS(${cars.transmissionKinds}, CAST(${JSON.stringify(f.trans)} AS JSON))`);
  if (f.seats === "5") conds.push(lte(cars.seatsMin, 5));
  if (f.seats === "7") conds.push(gte(cars.seatsMax, 6));
  return and(...conds);
}

function orderFor(sort) {
  switch (sort) {
    case "price_asc":
      return [asc(cars.priceMin), asc(cars.id)];
    case "price_desc":
      return [desc(cars.priceMax), asc(cars.id)];
    case "dealers":
      return [desc(dealersCountSql), desc(cars.popularity), asc(cars.id)];
    default:
      return [desc(cars.popularity), asc(cars.id)];
  }
}

function toCard(row) {
  return {
    slug: row.slug,
    name: `${row.brand} ${row.model}`,
    brand: row.brand,
    model: row.model,
    bodyType: row.bodyType,
    typeLabel: row.typeLabel,
    specs: [row.fuelTypes.map(fuelLabel).join(" · "), row.transmissionLabel, seatsLabel(row.seatsMin, row.seatsMax)].join(" · "),
    priceMin: row.priceMin,
    priceMax: row.priceMax,
    priceLabel: formatLakhRange(row.priceMin, row.priceMax),
    dealersCount: row.dealersCount ?? 0,
    artShape: row.artShape,
    artColor: row.artColor,
    has360: row.has360,
    photoCount: 8,
  };
}

const cardColumns = {
  id: cars.id,
  slug: cars.slug,
  brand: cars.brand,
  model: cars.model,
  bodyType: cars.bodyType,
  typeLabel: cars.typeLabel,
  fuelTypes: cars.fuelTypes,
  transmissionLabel: cars.transmissionLabel,
  seatsMin: cars.seatsMin,
  seatsMax: cars.seatsMax,
  priceMin: cars.priceMin,
  priceMax: cars.priceMax,
  artShape: cars.artShape,
  artColor: cars.artColor,
  has360: cars.has360,
  dealersCount: dealersCountSql,
};

/* ------------------------------------------------------------- Public API */

export async function listCars(filters) {
  const db = getDb();
  const where = buildWhere(filters);
  const [{ total }] = await db.select({ total: sql`COUNT(*)`.mapWith(Number) }).from(cars).where(where);
  const pages = Math.max(1, Math.ceil(total / filters.perPage));
  const page = Math.min(filters.page, pages);
  const rows = await db
    .select(cardColumns)
    .from(cars)
    .where(where)
    .orderBy(...orderFor(filters.sort))
    .limit(filters.perPage)
    .offset((page - 1) * filters.perPage);
  return { items: rows.map(toCard), total, page, pages, perPage: filters.perPage };
}

export async function popularCars({ category = "popular", limit = 4 } = {}) {
  const f = parseCarQuery({ perPage: 50 });
  if (["suv", "hatch", "sedan"].includes(category)) f.body = category;
  if (category === "u10") f.maxPrice = 10;
  const res = await listCars({ ...f, perPage: 50 });
  return res.items.slice(0, limit);
}

export async function carMeta() {
  const db = getDb();
  const brands = await db.selectDistinct({ brand: cars.brand }).from(cars).where(eq(cars.isActive, true)).orderBy(asc(cars.brand));
  const bodyCounts = await db
    .select({ bodyType: cars.bodyType, count: sql`COUNT(*)`.mapWith(Number) })
    .from(cars)
    .where(eq(cars.isActive, true))
    .groupBy(cars.bodyType);
  const models = await db
    .select({ slug: cars.slug, brand: cars.brand, model: cars.model })
    .from(cars)
    .where(eq(cars.isActive, true))
    .orderBy(asc(cars.brand), asc(cars.model));
  return {
    brands: brands.map((b) => b.brand),
    bodyCounts: Object.fromEntries(bodyCounts.map((b) => [b.bodyType, b.count])),
    models,
  };
}

export async function getCarBySlug(slug) {
  if (!/^[a-z0-9-]{1,120}$/.test(slug)) return null;
  const db = getDb();
  const [row] = await db
    .select({ car: cars, dealersCount: dealersCountSql })
    .from(cars)
    .where(and(eq(cars.slug, slug), eq(cars.isActive, true)))
    .limit(1);
  if (!row) return null;
  const { car } = row;
  const [variants, images, bestPrices] = await Promise.all([
    db.select().from(carVariants).where(eq(carVariants.carId, car.id)).orderBy(asc(carVariants.sortOrder), asc(carVariants.exShowroomPrice)),
    db.select().from(carImages).where(eq(carImages.carId, car.id)).orderBy(asc(carImages.sortOrder)),
    db
      .select({
        variantId: dealerOffers.variantId,
        best: sql`MIN(${dealerOffers.onRoadPrice})`.mapWith(Number),
        count: sql`COUNT(DISTINCT ${dealerOffers.dealerId})`.mapWith(Number),
      })
      .from(dealerOffers)
      .innerJoin(dealers, eq(dealers.id, dealerOffers.dealerId))
      .where(and(eq(dealerOffers.carId, car.id), eq(dealerOffers.isActive, true), eq(dealers.status, "active"), gte(dealerOffers.validUntil, today)))
      .groupBy(dealerOffers.variantId),
  ]);
  const offerByVariant = Object.fromEntries(bestPrices.map((b) => [b.variantId, b]));
  return {
    ...toCard({ ...car, dealersCount: row.dealersCount }),
    description: car.description,
    fuelTypes: car.fuelTypes,
    transmissionLabel: car.transmissionLabel,
    seatsMin: car.seatsMin,
    seatsMax: car.seatsMax,
    engines: car.engines,
    bootSpaceLitres: car.bootSpaceLitres,
    mileage: car.mileage,
    waitingPeriod: car.waitingPeriod,
    colors: car.colors,
    images: images.map((i) => ({ view: i.view, label: i.label, url: i.url })),
    variants: variants.map((v) => ({
      id: v.id,
      name: v.name,
      engine: v.engine,
      fuelType: v.fuelType,
      transmission: v.transmission,
      exShowroomPrice: v.exShowroomPrice,
      isMostBooked: v.isMostBooked,
      offersCount: offerByVariant[v.id]?.count ?? 0,
      bestOnRoad: offerByVariant[v.id]?.best ?? null,
    })),
  };
}

export async function carIdsBySlugs(slugs) {
  if (!slugs.length) return [];
  return getDb().select({ id: cars.id, slug: cars.slug }).from(cars).where(inArray(cars.slug, slugs));
}
