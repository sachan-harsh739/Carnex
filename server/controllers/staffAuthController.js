import "server-only";
import { cookies } from "next/headers";
import { and, eq, gt } from "drizzle-orm";
import QRCode from "qrcode";
import { getDb } from "../config/db";
import { getEnv } from "../config/env";
import { STAFF_ROLES, dealers, trustedDevices, users } from "../models/schema";
import {
  STAFF_COOKIE,
  TRUSTED_DEVICE_COOKIE,
  clearCookie,
  getStaff,
  publicUser,
  requireStaff,
  setCookie,
  startStaffSession,
} from "../middleware/auth";
import { rateLimit } from "../middleware/rateLimit";
import { audit } from "../services/auditService";
import { decrypt, encrypt, randomToken, sha256 } from "../utils/crypto";
import { badRequest, clientIp, ok, readJson, unauthorized } from "../utils/http";
import { generateTotpSecret, totpUri, verifyTotp } from "../utils/totp";
import { hashPassword, verifyPassword } from "../utils/password";
import { otpSchema, staffLoginSchema } from "@/shared/validators";
import { checkPasswordWithLockout, recordSuccessfulLogin } from "./authController";

const TRUST_DAYS = 30;
const ipOf = (request) => clientIp(request, getEnv().TRUST_PROXY);

async function deviceIsTrusted(userId) {
  const token = (await cookies()).get(TRUSTED_DEVICE_COOKIE)?.value;
  if (!token) return false;
  const row = await getDb().query.trustedDevices.findFirst({
    where: and(eq(trustedDevices.tokenHash, sha256(token)), eq(trustedDevices.userId, userId), gt(trustedDevices.expiresAt, new Date())),
  });
  return Boolean(row);
}

async function trustThisDevice(userId) {
  const token = randomToken(32);
  await getDb()
    .insert(trustedDevices)
    .values({ userId, tokenHash: sha256(token), expiresAt: new Date(Date.now() + TRUST_DAYS * 86400_000) });
  await setCookie(TRUSTED_DEVICE_COOKIE, token, TRUST_DAYS * 86400);
}

/** Checks a backup code and burns it (each works once). */
async function useBackupCode(user, code) {
  const normalised = code.replace(/[\s-]/g, "").toUpperCase();
  const codes = Array.isArray(user.backupCodes) ? user.backupCodes : [];
  for (let i = 0; i < codes.length; i++) {
    if (await verifyPassword(normalised, codes[i])) {
      const remaining = codes.filter((_, j) => j !== i);
      await getDb().update(users).set({ backupCodes: remaining }).where(eq(users.id, user.id));
      return remaining.length;
    }
  }
  return -1;
}

/* POST /api/staff/login */
export async function staffLogin(request) {
  const ip = ipOf(request);
  await rateLimit(`staff-login:${ip}`, { limit: 20, windowSec: 900 });
  const data = staffLoginSchema.parse(await readJson(request));
  const user = await getDb().query.users.findFirst({ where: eq(users.email, data.email) });
  const staff = user && STAFF_ROLES.includes(user.role) ? user : null;

  const valid = await checkPasswordWithLockout(staff, data.password, ip, "staff");
  if (!valid) {
    if (user?.role === "buyer") throw unauthorized("This is a buyer account. Use the buyer log in.", { code: "USE_BUYER_LOGIN" });
    throw unauthorized("Work email or password is incorrect.", { code: "INVALID_CREDENTIALS" });
  }

  if (staff.role !== "admin" && staff.dealerId) {
    const dealer = await getDb().query.dealers.findFirst({ where: eq(dealers.id, staff.dealerId) });
    if (!dealer || dealer.status !== "active") throw unauthorized("This dealership is suspended. Contact CARNEX support.", { code: "DEALER_SUSPENDED" });
  }

  if (!staff.totpEnabled) {
    // First login: password is right, but 2FA must be enrolled before any
    // dealer data is reachable (requireStaff enforces mfa=true).
    await recordSuccessfulLogin(staff, ip, "staff");
    await startStaffSession(staff, { mfa: false });
    return ok({ next: "/dealer/setup-2fa", mfaSetupRequired: true });
  }

  let usedBackup = null;
  if (!(await deviceIsTrusted(staff.id))) {
    if (data.backupCode) {
      const left = await useBackupCode(staff, data.backupCode);
      if (left < 0) {
        await audit("staff.backup_code_failed", { userId: staff.id, ip });
        throw unauthorized("That backup code isn’t valid or was already used.", { code: "BACKUP_INVALID", fields: { backupCode: "Invalid" } });
      }
      usedBackup = left;
    } else if (!data.code) {
      throw unauthorized("Enter the 6-digit code from your authenticator app.", { code: "TOTP_REQUIRED", fields: { code: "Required" } });
    } else {
      await rateLimit(`totp:${staff.id}`, { limit: 10, windowSec: 600, message: "Too many code attempts. Wait 10 minutes." });
      if (!verifyTotp(decrypt(staff.totpSecretEnc), data.code)) {
        await audit("staff.totp_failed", { userId: staff.id, ip });
        throw unauthorized("That authenticator code isn’t right. Codes change every 30 seconds.", { code: "TOTP_INVALID", fields: { code: "Invalid" } });
      }
    }
    if (data.trustDevice) await trustThisDevice(staff.id);
  }

  await recordSuccessfulLogin(staff, ip, "staff");
  await startStaffSession(staff, { mfa: true });
  return ok({ next: staff.role === "admin" ? "/admin" : "/dealer", backupCodesLeft: usedBackup });
}

/* POST /api/staff/logout */
export async function staffLogout() {
  await clearCookie(STAFF_COOKIE);
  return ok({ loggedOut: true });
}

/* GET /api/staff/me */
export async function staffMe() {
  const session = await getStaff();
  if (!session) throw unauthorized("Please log in to the dealer & staff portal.");
  let dealer = null;
  if (session.user.dealerId) {
    const d = await getDb().query.dealers.findFirst({ where: eq(dealers.id, session.user.dealerId) });
    if (d) dealer = { id: d.id, legalName: d.legalName, maskedName: d.maskedName, city: d.city, status: d.status };
  }
  return ok({ user: { ...publicUser(session.user), mfa: session.mfa }, dealer });
}

/* GET /api/staff/totp/setup – creates (or re-shows) an unconfirmed secret */
export async function totpSetupStart() {
  const user = await requireStaff(STAFF_ROLES, { allowMfaSetup: true });
  if (user.totpEnabled) throw badRequest("Two-factor authentication is already set up.", { code: "MFA_ALREADY_ENABLED" });
  let secret = user.totpSecretEnc ? decrypt(user.totpSecretEnc) : null;
  if (!secret) {
    secret = generateTotpSecret();
    await getDb().update(users).set({ totpSecretEnc: encrypt(secret) }).where(eq(users.id, user.id));
  }
  const uri = totpUri(secret, user.email);
  const qr = await QRCode.toDataURL(uri, { margin: 1, width: 220, color: { dark: "#0B192C", light: "#FFFFFF" } });
  return ok({ secret, qr });
}

/* POST /api/staff/totp/setup { code } – confirms enrolment, returns backup codes once */
export async function totpSetupConfirm(request) {
  const user = await requireStaff(STAFF_ROLES, { allowMfaSetup: true });
  if (user.totpEnabled) throw badRequest("Two-factor authentication is already set up.");
  if (!user.totpSecretEnc) throw badRequest("Start the setup again.");
  await rateLimit(`totp-setup:${user.id}`, { limit: 10, windowSec: 600 });
  const body = await readJson(request);
  const code = otpSchema.parse(body?.code);
  if (!verifyTotp(decrypt(user.totpSecretEnc), code)) {
    throw badRequest("That code isn’t right. Check your phone’s time is set automatically and try the newest code.", { fields: { code: "Invalid" } });
  }
  const plainCodes = Array.from({ length: 8 }, () => randomToken(6).replace(/[^A-Za-z0-9]/g, "X").slice(0, 8).toUpperCase());
  const hashed = await Promise.all(plainCodes.map((c) => hashPassword(c)));
  await getDb().update(users).set({ totpEnabled: true, backupCodes: hashed }).where(eq(users.id, user.id));
  await startStaffSession({ ...user, totpEnabled: true }, { mfa: true });
  await audit("staff.totp_enabled", { userId: user.id, ip: ipOf(request) });
  return ok({ backupCodes: plainCodes.map((c) => `${c.slice(0, 4)}-${c.slice(4)}`), next: user.role === "admin" ? "/admin" : "/dealer" });
}
