import { handle } from "@/server/utils/http";
import { getCars } from "@/server/controllers/catalogController";

export const dynamic = "force-dynamic";

export const GET = handle(getCars);
