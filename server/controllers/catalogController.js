import "server-only";
import { z } from "zod";
import { requireBuyer } from "../middleware/auth";
import { cancelBooking, bookingsForUser, requestBooking } from "../services/bookingService";
import { carMeta, getCarBySlug, listCars, parseCarQuery } from "../services/carService";
import { offersForVariant } from "../services/offerService";
import { rateLimit } from "../middleware/rateLimit";
import { notFound, ok, readJson } from "../utils/http";

/* GET /api/cars */
export async function getCars(request) {
  const filters = parseCarQuery(request.nextUrl.searchParams);
  return ok(await listCars(filters));
}

/* GET /api/cars/meta */
export async function getCarMeta() {
  return ok(await carMeta());
}

/* GET /api/cars/:slug */
export async function getCar(_request, { params }) {
  const { slug } = await params;
  const car = await getCarBySlug(slug);
  if (!car) throw notFound("We couldn’t find that car.");
  return ok(car);
}

/* GET /api/cars/:slug/offers?variant=  (buyers only: offers are shown after login) */
export async function getOffers(request, { params }) {
  await requireBuyer();
  const { slug } = await params;
  const data = await offersForVariant(slug, request.nextUrl.searchParams.get("variant"));
  if (!data) throw notFound("We couldn’t find that car.");
  return ok(data);
}

const bookingSchema = z.object({
  offerId: z.coerce.number().int().positive({ error: "Choose an offer." }),
  colorName: z.string({ error: "Pick a colour." }).trim().min(1, "Pick a colour.").max(60),
  note: z.string().trim().max(500).optional().default(""),
});

/* POST /api/bookings */
export async function createBooking(request) {
  const user = await requireBuyer();
  await rateLimit(`booking:${user.id}`, { limit: 10, windowSec: 3600 });
  const input = bookingSchema.parse(await readJson(request));
  return ok(await requestBooking(user, input), { status: 201 });
}

/* GET /api/bookings */
export async function getMyBookings() {
  const user = await requireBuyer();
  return ok({ items: await bookingsForUser(user.id) });
}

/* PATCH /api/bookings/:ref  { action: "cancel" } */
export async function patchBooking(request, { params }) {
  const user = await requireBuyer();
  const { ref } = await params;
  const body = await readJson(request);
  z.object({ action: z.literal("cancel") }).parse(body);
  return ok(await cancelBooking(user, String(ref).toUpperCase()));
}
