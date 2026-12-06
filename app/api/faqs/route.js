import { handle } from "@/server/utils/http";
import { getFaqs } from "@/server/controllers/supportController";

export const dynamic = "force-dynamic";

export const GET = handle(getFaqs);
