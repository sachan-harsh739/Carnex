import { handle } from "@/server/utils/http";
import { logout } from "@/server/controllers/authController";

export const dynamic = "force-dynamic";

export const POST = handle(logout);
