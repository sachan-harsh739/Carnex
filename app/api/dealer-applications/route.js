import { handle } from "@/server/utils/http";
import { submitApplication } from "@/server/controllers/dealerApplicationController";

export const dynamic = "force-dynamic";

export const POST = handle(submitApplication);
