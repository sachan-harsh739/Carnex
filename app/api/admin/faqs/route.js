import { handle } from "@/server/utils/http";
import { adminCreateFaq, adminListFaqs } from "@/server/controllers/adminController";

export const dynamic = "force-dynamic";

export const GET = handle(adminListFaqs);
export const POST = handle(adminCreateFaq);
