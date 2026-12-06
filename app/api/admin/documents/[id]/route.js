import { handle } from "@/server/utils/http";
import { downloadDocument } from "@/server/controllers/adminController";

export const dynamic = "force-dynamic";

export const GET = handle(downloadDocument);
