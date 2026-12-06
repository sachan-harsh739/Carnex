import "server-only";
import { z } from "zod";

/**
 * Central, validated server configuration. Secrets are read only here and
 * never sent to the browser (nothing in this file is prefixed NEXT_PUBLIC_).
 */
const isProd = process.env.NODE_ENV === "production";
const isBuildPhase = process.env.NEXT_PHASE === "phase-production-build";

const schema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  APP_URL: z.string().url().default("http://localhost:3000"),
  DATABASE_URL: z.string().min(1, "DATABASE_URL is required"),
  DATABASE_POOL_SIZE: z.coerce.number().int().min(1).max(100).default(10),
  JWT_SECRET: z.string().min(32, "JWT_SECRET must be at least 32 characters"),
  ENCRYPTION_KEY: z
    .string()
    .regex(/^[0-9a-f]{64}$/i, "ENCRYPTION_KEY must be 64 hex characters (32 bytes)"),
  ALLOWED_ORIGINS: z.string().default(""),
  TRUST_PROXY: z
    .enum(["true", "false"])
    .default("false")
    .transform((v) => v === "true"),
  UPLOAD_DIR: z.string().default("./storage/uploads"),
  UPLOAD_MAX_BYTES: z.coerce.number().int().positive().default(5 * 1024 * 1024),
  SMTP_HOST: z.string().optional(),
  SMTP_PORT: z.coerce.number().int().positive().default(587),
  SMTP_SECURE: z
    .enum(["true", "false"])
    .default("false")
    .transform((v) => v === "true"),
  SMTP_USER: z.string().optional(),
  SMTP_PASS: z.string().optional(),
  MAIL_FROM: z.string().default("CARNEX <no-reply@carnex.local>"),
  LOG_LEVEL: z.enum(["debug", "info", "warn", "error"]).default(isProd ? "info" : "debug"),
});

// Development fallbacks so `npm run dev` works out of the box. Production
// refuses to start without real values.
const devDefaults = {
  DATABASE_URL: "mysql://root@127.0.0.1:3306/carnex",
  JWT_SECRET: "dev-only-insecure-jwt-secret-change-me-0123456789",
  ENCRYPTION_KEY: "0".repeat(64),
};

function load() {
  const raw = { ...process.env };
  if (!isProd || isBuildPhase) {
    for (const [k, v] of Object.entries(devDefaults)) if (!raw[k]) raw[k] = v;
  }
  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    const issues = parsed.error.issues.map((i) => `  - ${i.path.join(".")}: ${i.message}`).join("\n");
    throw new Error(`Invalid server environment configuration:\n${issues}`);
  }
  const env = parsed.data;
  if (isProd && !isBuildPhase) {
    if (env.JWT_SECRET === devDefaults.JWT_SECRET) throw new Error("JWT_SECRET must be set in production");
    if (env.ENCRYPTION_KEY === devDefaults.ENCRYPTION_KEY) throw new Error("ENCRYPTION_KEY must be set in production");
  }
  return {
    ...env,
    isProd,
    allowedOrigins: env.ALLOWED_ORIGINS.split(",").map((s) => s.trim()).filter(Boolean),
    smtpConfigured: Boolean(env.SMTP_HOST),
  };
}

let cached;
export function getEnv() {
  if (!cached) cached = load();
  return cached;
}
