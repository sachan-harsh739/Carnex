import { handle } from "@/server/utils/http";
import { getCarMeta } from "@/server/controllers/catalogController";

export const dynamic = "force-dynamic";

export const GET = handle(getCarMeta);
