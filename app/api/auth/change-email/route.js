import { handle } from "@/server/utils/http";
import { changeEmail } from "@/server/controllers/authController";

export const dynamic = "force-dynamic";

export const POST = handle(changeEmail);
