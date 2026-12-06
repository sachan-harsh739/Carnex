import "server-only";
import { getDb } from "../config/db";
import { auditLogs } from "../models/schema";
import { logger } from "../utils/logger";

/** Records security-relevant actions. Never throws: auditing must not break a request. */
export async function audit(action, { userId = null, ip = null, meta = null } = {}) {
  try {
    await getDb().insert(auditLogs).values({ action, userId, ip, meta });
  } catch (err) {
    logger.warn("Audit log write failed", { action, error: err.message });
  }
}
