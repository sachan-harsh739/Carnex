import { handle } from "@/server/utils/http";
import { getOffers } from "@/server/controllers/catalogController";

export const dynamic = "force-dynamic";

export const GET = handle(getOffers);
