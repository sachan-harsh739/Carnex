import "server-only";
import { cookies } from "next/headers";
import { eq } from "drizzle-orm";
import { getDb } from "../config/db";
import { getEnv } from "../config/env";
import { users, STAFF_ROLES } from "../models/schema";
import { forbidden, unauthorized } from "../utils/http";
import { signToken, verifyToken } from "../utils/tokens";

/*
 * Two fully separate sessions:
 *   cnx_session  – buyers      (JWT audience "buyer")
 *   cnx_staff    – dealers + admins (JWT audience "staff")
 * A token minted for one audience is rejected by the other. Each request
 * re-loads the user and checks `tokenVersion`, so password resets and
 * logouts-everywhere revoke existing sessions immediately.
 */

export const BUYER_COOKIE = "cnx_session";
export const STAFF_COOKIE = "cnx_staff";
export const PENDING_COOKIE = "cnx_pending";
export const TRUSTED_DEVICE_COOKIE = "cnx_td";

function cookieOptions(maxAge) {
  return {
    httpOnly: true,
    secure: getEnv().isProd,
    sameSite: "lax",
    path: "/",
    ...(maxAge ? { maxAge } : {}),
  };
}

export async function setCookie(name, value, maxAge) {
  (await cookies()).set(name, value, cookieOptions(maxAge));
}

export async function clearCookie(name) {
  (await cookies()).set(name, "", { ...cookieOptions(), maxAge: 0 });
}

/* ----------------------------------------------------------------- Buyer */

export async function startBuyerSession(user, remember) {
  const days = remember ? 30 : 1;
  const token = await signToken({ sub: String(user.id), role: user.role, tv: user.tokenVersion }, { audience: "buyer", expiresIn: `${days}d` });
  // Without "remember me" the cookie is a browser-session cookie.
  await setCookie(BUYER_COOKIE, token, remember ? days * 86400 : undefined);
}

async function loadUser(id, tokenVersion) {
  const db = getDb();
  const user = await db.query.users.findFirst({ where: eq(users.id, Number(id)) });
  if (!user || user.tokenVersion !== tokenVersion) return null;
  return user;
}

export async function getBuyer() {
  const token = (await cookies()).get(BUYER_COOKIE)?.value;
  const payload = await verifyToken(token, "buyer");
  if (!payload) return null;
  const user = await loadUser(payload.sub, payload.tv);
  if (!user || user.role !== "buyer" || !user.emailVerifiedAt) return null;
  return user;
}

export async function requireBuyer() {
  const user = await getBuyer();
  if (!user) throw unauthorized();
  return user;
}

/* ----------------------------------------------------------------- Staff */

export async function startStaffSession(user, { mfa }) {
  const token = await signToken({ sub: String(user.id), role: user.role, tv: user.tokenVersion, mfa: Boolean(mfa) }, { audience: "staff", expiresIn: "8h" });
  await setCookie(STAFF_COOKIE, token, 8 * 3600);
}

/** Returns `{ user, mfa }` for a valid staff session, or null. */
export async function getStaff() {
  const token = (await cookies()).get(STAFF_COOKIE)?.value;
  const payload = await verifyToken(token, "staff");
  if (!payload) return null;
  const user = await loadUser(payload.sub, payload.tv);
  if (!user || !STAFF_ROLES.includes(user.role)) return null;
  return { user, mfa: payload.mfa === true };
}

/**
 * Requires a staff session with completed 2FA and one of `roles`.
 * `allowMfaSetup` lets the 2FA enrolment endpoints run before 2FA exists.
 */
export async function requireStaff(roles = STAFF_ROLES, { allowMfaSetup = false } = {}) {
  const session = await getStaff();
  if (!session) throw unauthorized("Please log in to the dealer & staff portal.");
  if (!session.mfa && !allowMfaSetup) throw forbidden("Set up your authenticator app to continue.", { code: "MFA_SETUP_REQUIRED" });
  if (!roles.includes(session.user.role)) throw forbidden();
  return session.user;
}

/** Safe public shape of a user (never includes hashes or secrets). */
export function publicUser(user) {
  return {
    id: user.id,
    email: user.email,
    fullName: user.fullName,
    role: user.role,
    mobile: user.mobile,
    pincode: user.pincode,
    emailVerified: Boolean(user.emailVerifiedAt),
    dealerId: user.dealerId ?? null,
    totpEnabled: user.totpEnabled,
  };
}
