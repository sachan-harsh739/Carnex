import { handle } from "@/server/utils/http";
import { forgotPassword } from "@/server/controllers/authController";

export const dynamic = "force-dynamic";

export const POST = handle(forgotPassword);
