import { handle } from "@/server/utils/http";
import { applicationStatus } from "@/server/controllers/dealerApplicationController";

export const dynamic = "force-dynamic";

export const POST = handle(applicationStatus);
