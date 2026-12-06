import { handle } from "@/server/utils/http";
import { createTicket, myTickets } from "@/server/controllers/supportController";

export const dynamic = "force-dynamic";

export const GET = handle(myTickets);
export const POST = handle(createTicket);
