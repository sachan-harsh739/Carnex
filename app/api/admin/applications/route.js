import { handle } from "@/server/utils/http";
import { listApplications } from "@/server/controllers/adminController";

export const dynamic = "force-dynamic";

export const GET = handle(listApplications);
