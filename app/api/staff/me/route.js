import { handle } from "@/server/utils/http";
import { staffMe } from "@/server/controllers/staffAuthController";

export const dynamic = "force-dynamic";

export const GET = handle(staffMe);
