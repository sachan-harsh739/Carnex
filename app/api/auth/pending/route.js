import { handle } from "@/server/utils/http";
import { pending } from "@/server/controllers/authController";

export const dynamic = "force-dynamic";

export const GET = handle(pending);
