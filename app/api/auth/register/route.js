import { handle } from "@/server/utils/http";
import { register } from "@/server/controllers/authController";

export const dynamic = "force-dynamic";

export const POST = handle(register);
