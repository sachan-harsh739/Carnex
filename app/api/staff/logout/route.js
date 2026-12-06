import { handle } from "@/server/utils/http";
import { staffLogout } from "@/server/controllers/staffAuthController";

export const dynamic = "force-dynamic";

export const POST = handle(staffLogout);
