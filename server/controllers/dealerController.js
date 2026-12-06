import "server-only";
import { asc, desc, eq, sql } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "../config/db";
import { carVariants, cars, dealerOffers, dealers } from "../models/schema";
import { requireStaff } from "../middleware/auth";
import { bookingsForDealer, dealerRespond } from "../services/bookingService";
import { forbidden, ok, readJson } from "../utils/http";

const DEALER_ROLES = ["dealer_owner", "dealer_staff"];

/* GET /api/dealer/dashboard */
export async function dashboard() {
  const user = await requireStaff(DEALER_ROLES);
  if (!user.dealerId) throw forbidden("Your account isn’t linked to a dealership yet.");
  const db = getDb();
  const dealer = await db.query.dealers.findFirst({ where: eq(dealers.id, user.dealerId) });
  const offers = await db
    .select({
      id: dealerOffers.id,
      car: sql`CONCAT(${cars.brand}, ' ', ${cars.model})`,
      variant: carVariants.name,
      onRoadPrice: dealerOffers.onRoadPrice,
      stockStatus: dealerOffers.stockStatus,
      deliveryDate: dealerOffers.deliveryDate,
      validUntil: dealerOffers.validUntil,
      isActive: dealerOffers.isActive,
    })
    .from(dealerOffers)
    .innerJoin(cars, eq(cars.id, dealerOffers.carId))
    .innerJoin(carVariants, eq(carVariants.id, dealerOffers.variantId))
    .where(eq(dealerOffers.dealerId, user.dealerId))
    .orderBy(asc(cars.model), desc(dealerOffers.onRoadPrice))
    .limit(200);
  const bookingList = await bookingsForDealer(user.dealerId);
  return ok({
    dealer: { legalName: dealer.legalName, maskedName: dealer.maskedName, city: dealer.city, brands: dealer.brands, reliabilityPct: dealer.reliabilityPct, status: dealer.status },
    role: user.role,
    offers,
    bookings: bookingList,
    stats: {
      pending: bookingList.filter((b) => b.status === "requested").length,
      confirmed: bookingList.filter((b) => b.status === "stock_confirmed").length,
      liveOffers: offers.filter((o) => o.isActive).length,
    },
  });
}

/* PATCH /api/dealer/bookings/:ref  { action: "confirm" | "decline", note } */
export async function respondToBooking(request, { params }) {
  const user = await requireStaff(DEALER_ROLES);
  const { ref } = await params;
  const input = z
    .object({ action: z.enum(["confirm", "decline"]), note: z.string().trim().max(500).optional().default("") })
    .parse(await readJson(request));
  return ok(await dealerRespond(user, String(ref).toUpperCase(), input));
}
