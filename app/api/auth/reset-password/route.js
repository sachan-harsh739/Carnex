import { handle } from "@/server/utils/http";
import { resetPassword } from "@/server/controllers/authController";

export const dynamic = "force-dynamic";

export const POST = handle(resetPassword);
