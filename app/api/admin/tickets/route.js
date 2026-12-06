import { handle } from "@/server/utils/http";
import { adminListTickets } from "@/server/controllers/adminController";

export const dynamic = "force-dynamic";

export const GET = handle(adminListTickets);
