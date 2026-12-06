import "server-only";
import { sendMail } from "../utils/mailer";
import { logger } from "../utils/logger";

/**
 * Best-effort notification email. The action that triggered it has already
 * been saved, so a mail failure is logged rather than failing the request.
 */
export async function notify({ to, subject, text }) {
  try {
    await sendMail({ to, subject, text });
    return true;
  } catch (err) {
    logger.warn("Notification email not sent", { subject, error: err.message });
    return false;
  }
}
