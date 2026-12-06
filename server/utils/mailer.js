import "server-only";
import nodemailer from "nodemailer";
import { getEnv } from "../config/env";
import { ApiError } from "./http";
import { logger } from "./logger";

let transport;

function getTransport() {
  const env = getEnv();
  if (!transport) {
    transport = nodemailer.createTransport({
      host: env.SMTP_HOST,
      port: env.SMTP_PORT,
      secure: env.SMTP_SECURE,
      auth: env.SMTP_USER ? { user: env.SMTP_USER, pass: env.SMTP_PASS } : undefined,
    });
  }
  return transport;
}

/**
 * Sends an email through SMTP. Without SMTP configured:
 *  - development: the message is printed to the dev server console so the
 *    flow can be tested locally;
 *  - production: the request fails with 503 rather than pretending to send.
 */
export async function sendMail({ to, subject, text }) {
  const env = getEnv();
  if (!env.smtpConfigured) {
    if (env.isProd) {
      logger.error("Email not sent: SMTP is not configured", { subject });
      throw new ApiError(503, "Email service is not configured yet. Please contact support.", { code: "EMAIL_UNAVAILABLE" });
    }
    console.log(`\n──────── DEV EMAIL (SMTP not configured) ────────\nTo: ${to}\nSubject: ${subject}\n\n${text}\n─────────────────────────────────────────────────\n`);
    return;
  }
  try {
    await getTransport().sendMail({ from: env.MAIL_FROM, to, subject, text });
  } catch (err) {
    logger.error("SMTP send failed", { subject, error: err.message });
    throw new ApiError(502, "We couldn’t send the email right now. Please try again in a minute.", { code: "EMAIL_FAILED" });
  }
}
