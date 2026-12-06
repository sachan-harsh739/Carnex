import { handle } from "@/server/utils/http";
import { respondToBooking } from "@/server/controllers/dealerController";

export const dynamic = "force-dynamic";

export const PATCH = handle(respondToBooking);
