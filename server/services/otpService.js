import "server-only";
import { and, desc, eq, isNull } from "drizzle-orm";
import { getDb } from "../config/db";
import { getEnv } from "../config/env";
import { otpVerifications } from "../models/schema";
import { randomDigits, randomToken, safeEqual, sha256 } from "../utils/crypto";
import { badRequest, tooMany } from "../utils/http";

export const OTP_TTL_MIN = 15;
export const OTP_RESEND_COOLDOWN_SEC = 30;
export const OTP_MAX_ATTEMPTS = 5;

// Codes are only 6 digits, so they're hashed with a server secret and the
// user id: a leaked table can't be reversed with a simple lookup table.
const hashCode = (userId, code) => sha256(`${getEnv().JWT_SECRET}:${userId}:${code}`);

async function latest(userId, purpose) {
  return getDb().query.otpVerifications.findFirst({
    where: and(eq(otpVerifications.userId, userId), eq(otpVerifications.purpose, purpose)),
    orderBy: [desc(otpVerifications.id)],
  });
}

async function retireOpen(userId, purpose) {
  await getDb()
    .update(otpVerifications)
    .set({ consumedAt: new Date() })
    .where(and(eq(otpVerifications.userId, userId), eq(otpVerifications.purpose, purpose), isNull(otpVerifications.consumedAt)));
}

/** Creates a fresh email-verification code (invalidating older ones). Returns the plain code for emailing only. */
export async function issueEmailOtp(user, { enforceCooldown = true } = {}) {
  if (enforceCooldown) {
    const prev = await latest(user.id, "email_verify");
    if (prev) {
      const waited = (Date.now() - new Date(prev.createdAt).getTime()) / 1000;
      if (waited < OTP_RESEND_COOLDOWN_SEC) {
        const retry = Math.ceil(OTP_RESEND_COOLDOWN_SEC - waited);
        throw tooMany(`Please wait ${retry}s before requesting another code.`, retry);
      }
    }
  }
  await retireOpen(user.id, "email_verify");
  const code = randomDigits(6);
  await getDb().insert(otpVerifications).values({
    userId: user.id,
    purpose: "email_verify",
    email: user.email,
    codeHash: hashCode(user.id, code),
    expiresAt: new Date(Date.now() + OTP_TTL_MIN * 60_000),
  });
  return code;
}

/** Checks a code. Wrong codes count towards a per-code attempt limit. */
export async function consumeEmailOtp(user, code) {
  const db = getDb();
  const otp = await latest(user.id, "email_verify");
  if (!otp || otp.consumedAt || otp.email !== user.email) throw badRequest("This code is no longer valid. Request a new one.", { code: "OTP_INVALID" });
  if (new Date(otp.expiresAt).getTime() < Date.now()) throw badRequest("This code has expired. Request a new one.", { code: "OTP_EXPIRED" });
  if (otp.attempts >= OTP_MAX_ATTEMPTS) throw badRequest("Too many wrong codes. Request a new one.", { code: "OTP_LOCKED" });

  if (!safeEqual(otp.codeHash, hashCode(user.id, code))) {
    await db.update(otpVerifications).set({ attempts: otp.attempts + 1 }).where(eq(otpVerifications.id, otp.id));
    const left = OTP_MAX_ATTEMPTS - otp.attempts - 1;
    throw badRequest(left > 0 ? `That code isn’t right. ${left} attempt${left === 1 ? "" : "s"} left.` : "Too many wrong codes. Request a new one.", {
      code: left > 0 ? "OTP_WRONG" : "OTP_LOCKED",
    });
  }
  await db.update(otpVerifications).set({ consumedAt: new Date() }).where(eq(otpVerifications.id, otp.id));
}

/** Single-use password reset / set-password link token. */
export async function issueResetToken(user, ttlMinutes = 30) {
  await retireOpen(user.id, "password_reset");
  const token = randomToken(32);
  await getDb().insert(otpVerifications).values({
    userId: user.id,
    purpose: "password_reset",
    email: user.email,
    codeHash: sha256(token),
    expiresAt: new Date(Date.now() + ttlMinutes * 60_000),
  });
  return token;
}

export async function consumeResetToken(token) {
  const db = getDb();
  const row = await db.query.otpVerifications.findFirst({
    where: and(eq(otpVerifications.codeHash, sha256(token)), eq(otpVerifications.purpose, "password_reset")),
  });
  if (!row || row.consumedAt || new Date(row.expiresAt).getTime() < Date.now()) {
    throw badRequest("This reset link is invalid or has expired. Request a new one.", { code: "RESET_INVALID" });
  }
  await db.update(otpVerifications).set({ consumedAt: new Date() }).where(eq(otpVerifications.id, row.id));
  return row.userId;
}
