import "server-only";
import { sql } from "drizzle-orm";
import { getDb } from "../config/db";
import { tooMany } from "../utils/http";

/**
 * Fixed-window rate limiter stored in MySQL, so limits hold across multiple
 * app instances and restarts. Throws 429 when `limit` is exceeded.
 */
export async function rateLimit(key, { limit, windowSec, message = "Too many attempts. Please wait a few minutes and try again." }) {
  const db = getDb();
  await db.execute(sql`
    INSERT INTO rate_limits (bucket_key, count, window_start) VALUES (${key}, 1, UTC_TIMESTAMP())
    ON DUPLICATE KEY UPDATE
      count = IF(window_start < UTC_TIMESTAMP() - INTERVAL ${windowSec} SECOND, 1, count + 1),
      window_start = IF(window_start < UTC_TIMESTAMP() - INTERVAL ${windowSec} SECOND, UTC_TIMESTAMP(), window_start)
  `);
  const [rows] = await db.execute(sql`
    SELECT count, GREATEST(0, ${windowSec} - TIMESTAMPDIFF(SECOND, window_start, UTC_TIMESTAMP())) AS retry
    FROM rate_limits WHERE bucket_key = ${key}
  `);
  const row = rows[0];
  if (row && row.count > limit) throw tooMany(message, Number(row.retry) || windowSec);
}
