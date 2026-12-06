import { handle } from "@/server/utils/http";
import { login } from "@/server/controllers/authController";

export const dynamic = "force-dynamic";

export const POST = handle(login);
