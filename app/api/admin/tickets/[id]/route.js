import { handle } from "@/server/utils/http";
import { adminUpdateTicket } from "@/server/controllers/adminController";

export const dynamic = "force-dynamic";

export const PATCH = handle(adminUpdateTicket);
