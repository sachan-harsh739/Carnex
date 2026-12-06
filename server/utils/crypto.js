import "server-only";
import { createCipheriv, createDecipheriv, createHash, randomBytes, randomInt, timingSafeEqual } from "node:crypto";
import { getEnv } from "../config/env";

export const sha256 = (value) => createHash("sha256").update(value).digest("hex");

export const randomToken = (bytes = 32) => randomBytes(bytes).toString("base64url");

/** Cryptographically random numeric code, e.g. a 6-digit OTP. */
export function randomDigits(length = 6) {
  let out = "";
  for (let i = 0; i < length; i++) out += randomInt(0, 10);
  return out;
}

const ALPHANUM = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
/** Human-friendly reference code without look-alike characters. */
export function referenceCode(prefix, length = 6) {
  let out = "";
  for (let i = 0; i < length; i++) out += ALPHANUM[randomInt(0, ALPHANUM.length)];
  return `${prefix}-${out}`;
}

export function safeEqual(a, b) {
  const ba = Buffer.from(String(a));
  const bb = Buffer.from(String(b));
  return ba.length === bb.length && timingSafeEqual(ba, bb);
}

function key() {
  return Buffer.from(getEnv().ENCRYPTION_KEY, "hex");
}

/** AES-256-GCM encryption for secrets stored at rest (e.g. TOTP seeds). */
export function encrypt(plain) {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key(), iv);
  const enc = Buffer.concat([cipher.update(plain, "utf8"), cipher.final()]);
  return [iv, cipher.getAuthTag(), enc].map((b) => b.toString("base64url")).join(".");
}

export function decrypt(payload) {
  const [iv, tag, enc] = payload.split(".").map((p) => Buffer.from(p, "base64url"));
  const decipher = createDecipheriv("aes-256-gcm", key(), iv);
  decipher.setAuthTag(tag);
  return Buffer.concat([decipher.update(enc), decipher.final()]).toString("utf8");
}
