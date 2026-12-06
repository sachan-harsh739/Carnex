import "server-only";
import { cookies } from "next/headers";
import { eq, sql } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "../config/db";
import { getEnv } from "../config/env";
import { users } from "../models/schema";
import {
  BUYER_COOKIE,
  PENDING_COOKIE,
  STAFF_COOKIE,
  clearCookie,
  getBuyer,
  getStaff,
  publicUser,
  setCookie,
  startBuyerSession,
} from "../middleware/auth";
import { rateLimit } from "../middleware/rateLimit";
import { audit } from "../services/auditService";
import { OTP_TTL_MIN, consumeEmailOtp, consumeResetToken, issueEmailOtp, issueResetToken } from "../services/otpService";
import { badRequest, clientIp, conflict, forbidden, ok, readJson, unauthorized } from "../utils/http";
import { sendMail } from "../utils/mailer";
import { hashPassword, verifyPassword } from "../utils/password";
import { signToken, verifyToken } from "../utils/tokens";
import { emailSchema, loginSchema, registerSchema, resetPasswordSchema, verifyEmailSchema } from "@/shared/validators";

export const MAX_FAILED_LOGINS = 5;
export const LOCK_MINUTES = 15;

const ipOf = (request) => clientIp(request, getEnv().TRUST_PROXY);

async function findByEmail(email) {
  return getDb().query.users.findFirst({ where: eq(users.email, email) });
}

async function sendVerificationEmail(user) {
  const code = await issueEmailOtp(user, { enforceCooldown: false });
  await sendMail({
    to: user.email,
    subject: `${code} is your CARNEX verification code`,
    text: `Hi ${user.fullName},\n\nYour CARNEX verification code is ${code}. It expires in ${OTP_TTL_MIN} minutes.\n\nCARNEX staff will never ask for this code or your password.\n\n— CARNEX · Dekho Sab, Chuno Best!`,
  });
}

/** Short-lived cookie identifying the account waiting for email verification. */
async function setPending(user) {
  const token = await signToken({ sub: String(user.id) }, { audience: "pending", expiresIn: "2h" });
  await setCookie(PENDING_COOKIE, token, 2 * 3600);
}

async function pendingUser() {
  const payload = await verifyToken((await cookies()).get(PENDING_COOKIE)?.value, "pending");
  if (!payload) return null;
  const user = await getDb().query.users.findFirst({ where: eq(users.id, Number(payload.sub)) });
  return user && !user.emailVerifiedAt ? user : null;
}

/* POST /api/auth/register */
export async function register(request) {
  const ip = ipOf(request);
  await rateLimit(`register:${ip}`, { limit: 10, windowSec: 3600, message: "Too many sign-ups from this network. Try again later." });
  const data = registerSchema.parse(await readJson(request));

  const existing = await findByEmail(data.email);
  if (existing) {
    if (existing.role === "buyer" && !existing.emailVerifiedAt) {
      // Let people finish an abandoned sign-up instead of getting stuck.
      throw conflict("You started signing up with this email. Log in to get a new verification code.", { code: "EMAIL_UNVERIFIED" });
    }
    throw conflict("An account with this email already exists. Log in instead.", { code: "EMAIL_TAKEN", fields: { email: "Already registered" } });
  }

  const db = getDb();
  const [res] = await db.insert(users).values({
    email: data.email,
    passwordHash: await hashPassword(data.password),
    fullName: data.fullName,
    mobile: data.mobile,
    pincode: data.pincode,
    role: "buyer",
    termsAcceptedAt: new Date(),
    whatsappConsent: data.whatsappConsent,
    marketingConsent: data.marketingConsent,
  });
  const user = await db.query.users.findFirst({ where: eq(users.id, res.insertId) });
  await sendVerificationEmail(user);
  await setPending(user);
  await audit("buyer.register", { userId: user.id, ip });
  return ok({ email: user.email, next: "/verify-email" }, { status: 201 });
}

/* GET /api/auth/pending  – which email is awaiting verification */
export async function pending() {
  const user = await pendingUser();
  if (!user) throw unauthorized("Your verification session has expired. Log in to get a new code.", { code: "NO_PENDING" });
  return ok({ email: user.email, otpTtlMinutes: OTP_TTL_MIN });
}

/* POST /api/auth/verify-email */
export async function verifyEmail(request) {
  const ip = ipOf(request);
  await rateLimit(`verify:${ip}`, { limit: 30, windowSec: 900 });
  const { email, code } = verifyEmailSchema.parse(await readJson(request));
  const user = await findByEmail(email);
  if (!user || user.role !== "buyer") throw badRequest("This code is no longer valid. Request a new one.", { code: "OTP_INVALID" });
  if (user.emailVerifiedAt) return ok({ alreadyVerified: true, next: "/login" });

  await consumeEmailOtp(user, code);
  const db = getDb();
  await db.update(users).set({ emailVerifiedAt: new Date() }).where(eq(users.id, user.id));
  await clearCookie(PENDING_COOKIE);
  await startBuyerSession({ ...user, emailVerifiedAt: new Date() }, true);
  await audit("buyer.email_verified", { userId: user.id, ip });
  return ok({ verified: true, next: "/cars" });
}

/* POST /api/auth/resend-otp */
export async function resendOtp(request) {
  const ip = ipOf(request);
  await rateLimit(`resend:${ip}`, { limit: 10, windowSec: 3600 });
  const body = await readJson(request);
  const email = emailSchema.parse(body?.email);
  const user = await findByEmail(email);
  // Same response whether or not the account exists (no email discovery).
  if (user && user.role === "buyer" && !user.emailVerifiedAt) {
    const code = await issueEmailOtp(user);
    await sendMail({
      to: user.email,
      subject: `${code} is your CARNEX verification code`,
      text: `Your new CARNEX verification code is ${code}. It expires in ${OTP_TTL_MIN} minutes.`,
    });
  }
  return ok({ sent: true, cooldownSeconds: 30 });
}

/* POST /api/auth/change-email – only for the account in the pending cookie */
export async function changeEmail(request) {
  const user = await pendingUser();
  if (!user) throw unauthorized("Your verification session has expired. Please sign up again or log in.", { code: "NO_PENDING" });
  await rateLimit(`change-email:${user.id}`, { limit: 5, windowSec: 3600 });
  const body = await readJson(request);
  const email = emailSchema.parse(body?.email);
  if (email === user.email) throw badRequest("That’s the email we already sent the code to.", { fields: { email: "Same as before" } });
  if (await findByEmail(email)) throw conflict("An account with this email already exists.", { fields: { email: "Already registered" } });
  const db = getDb();
  await db.update(users).set({ email }).where(eq(users.id, user.id));
  await sendVerificationEmail({ ...user, email });
  await audit("buyer.change_email", { userId: user.id, ip: ipOf(request) });
  return ok({ email });
}

/** Shared lockout logic for buyer and staff logins. */
export async function checkPasswordWithLockout(user, password, ip, scope) {
  if (user?.lockedUntil && new Date(user.lockedUntil).getTime() > Date.now()) {
    const mins = Math.ceil((new Date(user.lockedUntil).getTime() - Date.now()) / 60000);
    throw forbidden(`Too many wrong passwords. Logins for this account are paused for ${mins} more minute${mins === 1 ? "" : "s"}.`, { code: "ACCOUNT_LOCKED" });
  }
  const valid = await verifyPassword(password, user?.passwordHash);
  if (valid) return true;
  if (user) {
    const failed = user.failedLoginCount + 1;
    const lock = failed >= MAX_FAILED_LOGINS;
    await getDb()
      .update(users)
      .set({ failedLoginCount: lock ? 0 : failed, lockedUntil: lock ? new Date(Date.now() + LOCK_MINUTES * 60000) : null })
      .where(eq(users.id, user.id));
    await audit(`${scope}.login_failed`, { userId: user.id, ip, meta: { locked: lock } });
    if (lock) throw forbidden(`Too many wrong passwords. Logins for this account are paused for ${LOCK_MINUTES} minutes.`, { code: "ACCOUNT_LOCKED" });
  }
  return false;
}

export async function recordSuccessfulLogin(user, ip, scope) {
  await getDb().update(users).set({ failedLoginCount: 0, lockedUntil: null, lastLoginAt: new Date() }).where(eq(users.id, user.id));
  await audit(`${scope}.login`, { userId: user.id, ip });
}

/* POST /api/auth/login */
export async function login(request) {
  const ip = ipOf(request);
  await rateLimit(`login:${ip}`, { limit: 30, windowSec: 900 });
  const { email, password, remember } = loginSchema.parse(await readJson(request));
  const user = await findByEmail(email);
  const buyer = user?.role === "buyer" ? user : null;

  const valid = await checkPasswordWithLockout(buyer, password, ip, "buyer");
  if (!valid) {
    if (user && user.role !== "buyer") {
      throw unauthorized("This is a dealer or staff account. Use the dealer & staff log in.", { code: "USE_STAFF_LOGIN" });
    }
    throw unauthorized("Email or password is incorrect.", { code: "INVALID_CREDENTIALS" });
  }

  if (!buyer.emailVerifiedAt) {
    await sendVerificationEmail(buyer);
    await setPending(buyer);
    throw forbidden("Please verify your email first. We’ve sent you a new code.", { code: "EMAIL_NOT_VERIFIED" });
  }

  await recordSuccessfulLogin(buyer, ip, "buyer");
  await startBuyerSession(buyer, remember);
  return ok({ user: publicUser(buyer) });
}

/* POST /api/auth/logout */
export async function logout() {
  await clearCookie(BUYER_COOKIE);
  return ok({ loggedOut: true });
}

/* GET /api/auth/me – both sessions, so the UI can adapt */
export async function me() {
  const [buyer, staff] = await Promise.all([getBuyer(), getStaff()]);
  return ok({
    buyer: buyer ? publicUser(buyer) : null,
    staff: staff ? { ...publicUser(staff.user), mfa: staff.mfa } : null,
  });
}

/* POST /api/auth/forgot-password  { email, portal: "buyer" | "staff" } */
export async function forgotPassword(request) {
  const ip = ipOf(request);
  await rateLimit(`forgot:${ip}`, { limit: 5, windowSec: 900 });
  const body = await readJson(request);
  const email = emailSchema.parse(body?.email);
  const portal = z.enum(["buyer", "staff"]).catch("buyer").parse(body?.portal);
  const user = await findByEmail(email);
  const matchesPortal = user && (portal === "buyer" ? user.role === "buyer" : user.role !== "buyer");
  if (matchesPortal) {
    const token = await issueResetToken(user, 30);
    const link = `${getEnv().APP_URL}/reset-password?token=${encodeURIComponent(token)}`;
    await sendMail({
      to: user.email,
      subject: "Reset your CARNEX password",
      text: `Hi ${user.fullName},\n\nUse this link to set a new password (valid for 30 minutes):\n${link}\n\nIf you didn’t ask for this, you can ignore this email.`,
    });
    await audit(`${portal}.password_reset_requested`, { userId: user.id, ip });
  }
  return ok({ sent: true });
}

/* POST /api/auth/reset-password */
export async function resetPassword(request) {
  const ip = ipOf(request);
  await rateLimit(`reset:${ip}`, { limit: 10, windowSec: 900 });
  const { token, password } = resetPasswordSchema.parse(await readJson(request));
  const userId = await consumeResetToken(token);
  const db = getDb();
  const user = await db.query.users.findFirst({ where: eq(users.id, userId) });
  await db
    .update(users)
    .set({
      passwordHash: await hashPassword(password),
      tokenVersion: sql`${users.tokenVersion} + 1`,
      failedLoginCount: 0,
      lockedUntil: null,
      // Following an emailed link proves the inbox belongs to this person.
      emailVerifiedAt: user.emailVerifiedAt ?? new Date(),
    })
    .where(eq(users.id, userId));
  await clearCookie(user.role === "buyer" ? BUYER_COOKIE : STAFF_COOKIE);
  await audit("password_reset", { userId, ip });
  return ok({ reset: true, next: user.role === "buyer" ? "/login" : "/dealer/login" });
}
