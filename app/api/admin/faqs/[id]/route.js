import { handle } from "@/server/utils/http";
import { adminDeleteFaq, adminUpdateFaq } from "@/server/controllers/adminController";

export const dynamic = "force-dynamic";

export const PATCH = handle(adminUpdateFaq);
export const DELETE = handle(adminDeleteFaq);
