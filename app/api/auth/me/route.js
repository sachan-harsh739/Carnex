import { handle } from "@/server/utils/http";
import { me } from "@/server/controllers/authController";

export const dynamic = "force-dynamic";

export const GET = handle(me);
