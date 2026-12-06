import { handle } from "@/server/utils/http";
import { totpSetupConfirm, totpSetupStart } from "@/server/controllers/staffAuthController";

export const dynamic = "force-dynamic";

export const GET = handle(totpSetupStart);
export const POST = handle(totpSetupConfirm);
