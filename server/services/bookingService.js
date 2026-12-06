import "server-only";
import { and, desc, eq, gte, inArray, sql } from "drizzle-orm";
import { getDb } from "../config/db";
import { bookings, carVariants, cars, dealers, dealerOffers, users } from "../models/schema";
import { referenceCode } from "../utils/crypto";
import { badRequest, conflict, forbidden, notFound } from "../utils/http";
import { notify } from "./notifyService";
import { offerTotal } from "./offerService";
import { formatINR } from "@/shared/format";

const ACTIVE = ["requested", "stock_confirmed"];

async function uniqueRef(db) {
  for (let i = 0; i < 5; i++) {
    const ref = referenceCode("CNX");
    const hit = await db.query.bookings.findFirst({ where: eq(bookings.referenceCode, ref), columns: { id: true } });
    if (!hit) return ref;
  }
  throw new Error("Could not allocate a booking reference");
}

/**
 * Creates a booking request. No money moves here: the dealer must confirm the
 * exact car is in stock first, and payment is a separate later step.
 */
export async function requestBooking(user, { offerId, colorName, note }) {
  const db = getDb();
  const [row] = await db
    .select({ offer: dealerOffers, dealer: dealers, car: cars, variant: carVariants })
    .from(dealerOffers)
    .innerJoin(dealers, eq(dealers.id, dealerOffers.dealerId))
    .innerJoin(cars, eq(cars.id, dealerOffers.carId))
    .innerJoin(carVariants, eq(carVariants.id, dealerOffers.variantId))
    .where(and(eq(dealerOffers.id, offerId), eq(dealerOffers.isActive, true), eq(dealers.status, "active"), gte(dealerOffers.validUntil, sql`UTC_DATE()`)))
    .limit(1);
  if (!row) throw notFound("This offer is no longer available. Please pick another one.");
  if (offerTotal(row.offer) !== row.offer.onRoadPrice) throw conflict("This offer is being updated by the dealer. Please try again shortly.");

  const color = row.car.colors.find((c) => c.name === colorName);
  if (!color) throw badRequest("Pick one of the available colours.", { fields: { colorName: "Invalid colour" } });

  const existing = await db.query.bookings.findFirst({
    where: and(eq(bookings.userId, user.id), eq(bookings.variantId, row.variant.id), inArray(bookings.status, ACTIVE)),
  });
  if (existing) throw conflict(`You already have an active request (${existing.referenceCode}) for this variant. Cancel it first to choose another dealer.`, { code: "ACTIVE_BOOKING" });

  const ref = await uniqueRef(db);
  await db.transaction(async (tx) => {
    await tx.insert(bookings).values({
      referenceCode: ref,
      userId: user.id,
      offerId: row.offer.id,
      dealerId: row.dealer.id,
      carId: row.car.id,
      variantId: row.variant.id,
      colorName: color.name,
      onRoadPrice: row.offer.onRoadPrice,
      bookingAmount: row.offer.bookingAmount,
      buyerNote: note || null,
    });
    await tx.update(cars).set({ popularity: sql`${cars.popularity} + 1` }).where(eq(cars.id, row.car.id));
  });

  const carName = `${row.car.brand} ${row.car.model} ${row.variant.name}`;
  await notify({
    to: row.dealer.email,
    subject: `New CARNEX booking request ${ref} · confirm stock within 24h`,
    text: `A verified buyer chose your offer for ${carName} (${color.name}) at ${formatINR(row.offer.onRoadPrice)} on-road.\n\nPlease confirm the exact car is in stock from your CARNEX dealer dashboard within 24 hours.\nReference: ${ref}`,
  });
  return { referenceCode: ref };
}

function bookingView(r, { forDealer = false } = {}) {
  const b = r.booking;
  const view = {
    referenceCode: b.referenceCode,
    status: b.status,
    paymentStatus: b.paymentStatus,
    car: { slug: r.car.slug, name: `${r.car.brand} ${r.car.model}`, artShape: r.car.artShape, artColor: r.car.artColor },
    variant: { name: r.variant.name, engine: r.variant.engine, transmission: r.variant.transmission },
    colorName: b.colorName,
    onRoadPrice: b.onRoadPrice,
    bookingAmount: b.bookingAmount,
    dealer: r.dealer.maskedName,
    dealerNote: b.dealerNote,
    reservedUntil: b.reservedUntil,
    createdAt: b.createdAt,
    deliveryDate: r.offer.deliveryDate,
    stockStatus: r.offer.stockStatus,
  };
  if (forDealer) {
    // Buyer contact is shared only once the dealer has confirmed stock.
    const confirmed = b.status === "stock_confirmed";
    view.buyer = {
      name: confirmed ? r.user.fullName : r.user.fullName.split(" ")[0],
      mobile: confirmed ? r.user.mobile : null,
      email: confirmed ? r.user.email : null,
      pincode: r.user.pincode,
    };
    view.buyerNote = b.buyerNote;
  }
  return view;
}

const joined = (db) =>
  db
    .select({ booking: bookings, car: cars, variant: carVariants, dealer: dealers, offer: dealerOffers, user: users })
    .from(bookings)
    .innerJoin(cars, eq(cars.id, bookings.carId))
    .innerJoin(carVariants, eq(carVariants.id, bookings.variantId))
    .innerJoin(dealers, eq(dealers.id, bookings.dealerId))
    .innerJoin(dealerOffers, eq(dealerOffers.id, bookings.offerId))
    .innerJoin(users, eq(users.id, bookings.userId));

export async function bookingsForUser(userId) {
  const rows = await joined(getDb()).where(eq(bookings.userId, userId)).orderBy(desc(bookings.createdAt));
  return rows.map((r) => bookingView(r));
}

export async function cancelBooking(user, ref) {
  const db = getDb();
  const b = await db.query.bookings.findFirst({ where: eq(bookings.referenceCode, ref) });
  if (!b || b.userId !== user.id) throw notFound("Booking not found.");
  if (!ACTIVE.includes(b.status)) throw badRequest("This booking can no longer be cancelled.");
  await db.update(bookings).set({ status: "cancelled", cancelledAt: new Date() }).where(eq(bookings.id, b.id));
  return { referenceCode: ref, status: "cancelled" };
}

export async function bookingsForDealer(dealerId) {
  const rows = await joined(getDb()).where(eq(bookings.dealerId, dealerId)).orderBy(desc(bookings.createdAt)).limit(200);
  return rows.map((r) => bookingView(r, { forDealer: true }));
}

/** Dealer confirms stock (reserving the car for 24h) or declines. */
export async function dealerRespond(staffUser, ref, { action, note }) {
  const db = getDb();
  const b = await db.query.bookings.findFirst({ where: eq(bookings.referenceCode, ref) });
  if (!b) throw notFound("Booking not found.");
  if (staffUser.role !== "admin" && b.dealerId !== staffUser.dealerId) throw forbidden();
  if (b.status !== "requested") throw badRequest("This request has already been answered.");

  const confirm = action === "confirm";
  await db
    .update(bookings)
    .set(
      confirm
        ? { status: "stock_confirmed", stockConfirmedAt: new Date(), reservedUntil: new Date(Date.now() + 24 * 3600_000), dealerNote: note || null }
        : { status: "declined", dealerNote: note || "Stock not available" }
    )
    .where(eq(bookings.id, b.id));

  const buyer = await db.query.users.findFirst({ where: eq(users.id, b.userId) });
  await notify({
    to: buyer.email,
    subject: confirm ? `Good news: your car is reserved (${ref})` : `Update on your CARNEX request ${ref}`,
    text: confirm
      ? `Hi ${buyer.fullName},\n\nThe dealer has confirmed your exact car is in stock and reserved it for 24 hours.\nSee the details in My requests on CARNEX. Reference: ${ref}`
      : `Hi ${buyer.fullName},\n\nThe dealer couldn’t confirm stock for request ${ref}${note ? `: ${note}` : ""}. You can choose another dealer’s offer on CARNEX.`,
  });
  return { referenceCode: ref, status: confirm ? "stock_confirmed" : "declined" };
}
