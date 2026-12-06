import { handle } from "@/server/utils/http";
import { dashboard } from "@/server/controllers/dealerController";

export const dynamic = "force-dynamic";

export const GET = handle(dashboard);
