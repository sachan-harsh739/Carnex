import { handle } from "@/server/utils/http";
import { patchBooking } from "@/server/controllers/catalogController";

export const dynamic = "force-dynamic";

export const PATCH = handle(patchBooking);
