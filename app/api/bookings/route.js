import { handle } from "@/server/utils/http";
import { createBooking, getMyBookings } from "@/server/controllers/catalogController";

export const dynamic = "force-dynamic";

export const GET = handle(getMyBookings);
export const POST = handle(createBooking);
