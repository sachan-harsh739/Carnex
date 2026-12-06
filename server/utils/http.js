import "server-only";
import { ZodError } from "zod";
import { logger } from "./logger";

export class ApiError extends Error {
  constructor(status, message, { code, fields } = {}) {
    super(message);
    this.status = status;
    this.code = code;
    this.fields = fields;
  }
}

export const badRequest = (message, opts) => new ApiError(400, message, opts);
export const unauthorized = (message = "Please log in to continue.", opts) => new ApiError(401, message, { code: "UNAUTHENTICATED", ...opts });
export const forbidden = (message = "You don’t have access to this.", opts) => new ApiError(403, message, { code: "FORBIDDEN", ...opts });
export const notFound = (message = "Not found.") => new ApiError(404, message, { code: "NOT_FOUND" });
export const conflict = (message, opts) => new ApiError(409, message, { code: "CONFLICT", ...opts });
export const tooMany = (message, retryAfter) => new ApiError(429, message, { code: "RATE_LIMITED", fields: retryAfter ? { retryAfter } : undefined });

export function ok(data, init) {
  return Response.json({ ok: true, data }, init);
}

function zodFields(err) {
  const fields = {};
  for (const issue of err.issues) {
    const key = issue.path.join(".") || "_";
    if (!fields[key]) fields[key] = issue.message;
  }
  return fields;
}

/**
 * Wraps a route handler: converts thrown ApiError / ZodError into consistent
 * JSON responses `{ ok: false, error: { message, code, fields } }` and logs
 * unexpected errors without leaking internals to the client.
 */
export function handle(fn) {
  return async (request, context) => {
    try {
      return await fn(request, context);
    } catch (err) {
      if (err instanceof ApiError) {
        const headers = err.status === 429 && err.fields?.retryAfter ? { "Retry-After": String(err.fields.retryAfter) } : undefined;
        return Response.json({ ok: false, error: { message: err.message, code: err.code, fields: err.fields } }, { status: err.status, headers });
      }
      if (err instanceof ZodError) {
        return Response.json(
          { ok: false, error: { message: "Please check the highlighted fields.", code: "VALIDATION", fields: zodFields(err) } },
          { status: 422 }
        );
      }
      logger.error("Unhandled API error", { path: new URL(request.url).pathname, method: request.method, error: err?.message, stack: err?.stack });
      return Response.json({ ok: false, error: { message: "Something went wrong on our side. Please try again.", code: "SERVER_ERROR" } }, { status: 500 });
    }
  };
}

export async function readJson(request) {
  try {
    return await request.json();
  } catch {
    throw badRequest("Request body must be valid JSON.");
  }
}

export function clientIp(request, trustProxy) {
  if (trustProxy) {
    const fwd = request.headers.get("x-forwarded-for");
    if (fwd) return fwd.split(",")[0].trim().slice(0, 45);
    const real = request.headers.get("x-real-ip");
    if (real) return real.slice(0, 45);
  }
  return "local";
}
