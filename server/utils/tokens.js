import "server-only";
import { SignJWT, jwtVerify } from "jose";
import { getEnv } from "../config/env";

const ISSUER = "carnex";

function secret() {
  return new TextEncoder().encode(getEnv().JWT_SECRET);
}

/**
 * Signs a short JWT. `audience` separates token kinds so a buyer session can
 * never be used as a staff session (and vice versa).
 */
export async function signToken(payload, { audience, expiresIn }) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuer(ISSUER)
    .setAudience(audience)
    .setIssuedAt()
    .setExpirationTime(expiresIn)
    .sign(secret());
}

export async function verifyToken(token, audience) {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret(), { issuer: ISSUER, audience, algorithms: ["HS256"] });
    return payload;
  } catch {
    return null;
  }
}
