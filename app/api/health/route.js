import { sql } from "drizzle-orm";
import { getDb } from "@/server/config/db";
import { logger } from "@/server/utils/logger";

export const dynamic = "force-dynamic";

/* GET /api/health – used by load balancers / uptime checks. Verifies the DB. */
export async function GET() {
  const started = Date.now();
  try {
    await getDb().execute(sql`SELECT 1`);
    return Response.json({ ok: true, status: "healthy", db: "up", latencyMs: Date.now() - started });
  } catch (err) {
    logger.error("Health check failed", { error: err.message });
    return Response.json({ ok: false, status: "unhealthy", db: "down" }, { status: 503 });
  }
}
