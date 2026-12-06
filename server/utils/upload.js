import "server-only";
import { mkdir, readFile, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { getEnv } from "../config/env";
import { randomToken } from "./crypto";
import { badRequest } from "./http";

/* Allowed document types, checked by file signature (not just the name). */
const SIGNATURES = [
  { mime: "application/pdf", ext: "pdf", match: (b) => b.subarray(0, 5).toString("latin1") === "%PDF-" },
  { mime: "image/png", ext: "png", match: (b) => b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) },
  { mime: "image/jpeg", ext: "jpg", match: (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff },
];

export function uploadRoot() {
  return path.resolve(process.cwd(), getEnv().UPLOAD_DIR);
}

/** Validates a File from FormData and returns its bytes plus detected type. */
export async function inspectUpload(file, label) {
  const env = getEnv();
  if (!file || typeof file === "string" || file.size === 0) throw badRequest(`Upload the ${label}.`, { fields: { [label]: "Required" } });
  if (file.size > env.UPLOAD_MAX_BYTES) {
    throw badRequest(`${label} must be ${Math.round(env.UPLOAD_MAX_BYTES / 1024 / 1024)} MB or smaller.`);
  }
  const bytes = Buffer.from(await file.arrayBuffer());
  const kind = SIGNATURES.find((s) => s.match(bytes));
  if (!kind) throw badRequest(`${label} must be a PDF, JPG or PNG file.`);
  const originalName = path.basename(String(file.name || `${label}.${kind.ext}`)).replace(/[^\w.\- ]+/g, "_").slice(0, 200);
  return { bytes, mime: kind.mime, ext: kind.ext, originalName, size: bytes.length };
}

/** Stores bytes under a random, unguessable name inside UPLOAD_DIR. */
export async function storeUpload({ bytes, ext }, folder = "dealer-documents") {
  const dir = path.join(uploadRoot(), folder);
  await mkdir(dir, { recursive: true });
  const storedName = `${randomToken(18)}.${ext}`;
  await writeFile(path.join(dir, storedName), bytes, { mode: 0o600 });
  return storedName;
}

export async function readUpload(storedName, folder = "dealer-documents") {
  if (!/^[\w-]+\.(pdf|png|jpg)$/.test(storedName)) throw badRequest("Invalid file reference.");
  return readFile(path.join(uploadRoot(), folder, storedName));
}

export async function removeUpload(storedName, folder = "dealer-documents") {
  try {
    await unlink(path.join(uploadRoot(), folder, storedName));
  } catch {
    /* already gone */
  }
}
