import { handle } from "@/server/utils/http";
import { reviewApplication } from "@/server/controllers/adminController";

export const dynamic = "force-dynamic";

export const PATCH = handle(reviewApplication);
