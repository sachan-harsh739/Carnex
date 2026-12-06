import "server-only";
import bcrypt from "bcryptjs";

const ROUNDS = 12;
let dummyHash;

export const hashPassword = (plain) => bcrypt.hash(plain, ROUNDS);

/**
 * Compares against a throwaway hash when the account doesn't exist, so a
 * failed lookup takes as long as a real check (no email discovery by timing).
 */
export async function verifyPassword(plain, hash) {
  if (!hash) {
    dummyHash ??= await bcrypt.hash("carnex-timing-equaliser", ROUNDS);
    await bcrypt.compare(plain, dummyHash);
    return false;
  }
  return bcrypt.compare(plain, hash);
}
