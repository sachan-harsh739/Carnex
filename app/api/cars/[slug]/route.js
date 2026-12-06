import { handle } from "@/server/utils/http";
import { getCar } from "@/server/controllers/catalogController";

export const dynamic = "force-dynamic";

export const GET = handle(getCar);
