import { handle } from "@/server/utils/http";
import { resendOtp } from "@/server/controllers/authController";

export const dynamic = "force-dynamic";

export const POST = handle(resendOtp);
