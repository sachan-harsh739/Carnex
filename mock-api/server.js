#!/usr/bin/env node
// Zero-dependency mock API for testing and simulating the CARNEX backend.
// Run:  node mock-api/server.js   (PORT defaults to 4000)
//
// Responses use the same envelope as the real API:
//   success → { ok: true, data }
//   failure → { ok: false, error: { message, code, fields? } }
//
// Simulation controls (per request, query string or header):
//   ?_delay=800        | x-mock-delay: 800        add latency (ms)
//   ?_status=503       | x-mock-status: 503       force an error status
// Global controls: see /__mock/* routes at the bottom of this file.

import http from "node:http";
import { randomBytes, randomInt } from "node:crypto";
import { seed } from "./data.js";

const PORT = Number(process.env.PORT) || 4000;
const MAX_FAILED_LOGINS = 5;
const LOCK_MINUTES = 15;

let db = seed();
const defaultConfig = () => ({ latencyMs: [0, 0], errorRate: 0, errorStatus: 500, logRequests: true });
let config = defaultConfig();
const requestLog = [];

/* ------------------------------------------------------------------ helpers */

class ApiError extends Error {
  constructor(status, message, { code, fields } = {}) {
    super(message);
    Object.assign(this, { status, code, fields });
  }
}
const badRequest = (m, o) => new ApiError(400, m, { code: "BAD_REQUEST", ...o });
const unauthorized = (m = "Please log in to continue.", o) => new ApiError(401, m, { code: "UNAUTHENTICATED", ...o });
const forbidden = (m = "You don’t have access to this.") => new ApiError(403, m, { code: "FORBIDDEN" });
const notFound = (m = "Not found.") => new ApiError(404, m, { code: "NOT_FOUND" });
const conflict = (m, o) => new ApiError(409, m, { code: "CONFLICT", ...o });
const invalid = (fields) => new ApiError(422, "Please check the highlighted fields.", { code: "VALIDATION", fields });

const STATUS_COPY = {
  400: ["Bad request (simulated).", "BAD_REQUEST"],
  401: ["Please log in to continue.", "UNAUTHENTICATED"],
  403: ["You don’t have access to this.", "FORBIDDEN"],
  404: ["Not found.", "NOT_FOUND"],
  409: ["Conflict (simulated).", "CONFLICT"],
  422: ["Please check the highlighted fields.", "VALIDATION"],
  429: ["Too many attempts. Please wait a few minutes and try again.", "RATE_LIMITED"],
  500: ["Something went wrong on our side. Please try again.", "SERVER_ERROR"],
  502: ["Bad gateway (simulated).", "BAD_GATEWAY"],
  503: ["Service unavailable (simulated).", "UNAVAILABLE"],
  504: ["Gateway timeout (simulated).", "TIMEOUT"],
};
const simulatedError = (status) => {
  const [message, code] = STATUS_COPY[status] || [`Simulated ${status}.`, "SIMULATED"];
  return new ApiError(status, message, { code });
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const send = (res, status, body, headers = {}) => {
  res.writeHead(status, { "Content-Type": "application/json", ...headers });
  res.end(body === undefined ? "" : JSON.stringify(body));
};
const ok = (data, status = 200) => ({ status, body: { ok: true, data } });

async function readJson(req) {
  const chunks = [];
  for await (const c of req) chunks.push(c);
  const raw = Buffer.concat(chunks).toString("utf8");
  if (!raw) return {};
  try {
    return JSON.parse(raw);
  } catch {
    throw badRequest("Request body must be valid JSON.");
  }
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function check(rules) {
  const fields = {};
  for (const [key, valid, msg] of rules) if (!valid && !fields[key]) fields[key] = msg;
  if (Object.keys(fields).length) throw invalid(fields);
}

const publicUser = (u) => ({ id: u.id, email: u.email, fullName: u.fullName, mobile: u.mobile, pincode: u.pincode, role: u.role, emailVerified: u.emailVerified });

function currentUser(req) {
  const token = (req.headers.authorization || "").replace(/^Bearer\s+/i, "");
  const userId = token && db.sessions.get(token);
  return userId ? db.users.find((u) => u.id === userId) : null;
}
function requireUser(req, role) {
  const user = currentUser(req);
  if (!user) throw unauthorized();
  if (role && user.role !== role) throw forbidden();
  return user;
}
function startSession(user) {
  const token = randomBytes(24).toString("hex");
  db.sessions.set(token, user.id);
  return token;
}

const lakh = (rupees) => Math.round(rupees / 1000) / 100;
function carCard(car) {
  const liveOffers = db.offers.filter((o) => o.carSlug === car.slug);
  return {
    slug: car.slug,
    brand: car.brand,
    model: car.model,
    name: `${car.brand} ${car.model}`,
    bodyType: car.bodyType,
    fuelTypes: car.fuelTypes,
    transmissions: car.transmissions,
    seats: car.seatsMax,
    priceRange: `₹${car.priceMin}–${car.priceMax} Lakh`,
    priceMin: car.priceMin,
    priceMax: car.priceMax,
    bestOnRoadLakh: liveOffers.length ? lakh(Math.min(...liveOffers.map((o) => o.onRoadPrice))) : null,
    dealersCount: new Set(liveOffers.map((o) => o.dealerId)).size,
    popularity: car.popularity,
  };
}

function bookingView(b) {
  const car = db.cars.find((c) => c.slug === b.carSlug);
  const variant = car.variants.find((v) => v.id === b.variantId);
  const dealer = db.dealers.find((d) => d.id === b.dealerId);
  const offer = db.offers.find((o) => o.id === b.offerId);
  return {
    referenceCode: b.referenceCode,
    status: b.status,
    paymentStatus: b.paymentStatus,
    car: { slug: car.slug, name: `${car.brand} ${car.model}` },
    variant: { name: variant.name, engine: variant.engine, transmission: variant.transmission },
    colorName: b.colorName,
    onRoadPrice: b.onRoadPrice,
    bookingAmount: b.bookingAmount,
    dealer: dealer.maskedName,
    dealerNote: b.dealerNote,
    buyerNote: b.buyerNote,
    deliveryDate: offer.deliveryDate,
    stockStatus: offer.stockStatus,
    createdAt: b.createdAt,
    updatedAt: b.updatedAt,
  };
}
const ACTIVE = ["requested", "stock_confirmed"];

/* ------------------------------------------------------------------- routes */

const routes = [];
const route = (method, path, handler) => {
  const keys = [];
  const pattern = new RegExp("^" + path.replace(/:(\w+)/g, (_, k) => (keys.push(k), "([^/]+)")) + "/?$");
  routes.push({ method, path, pattern, keys, handler });
};

// Health
route("GET", "/api/health", () => ({ status: 200, body: { ok: true, status: "healthy", db: "mock", uptimeSec: Math.round(process.uptime()) } }));

// ---- Auth
route("POST", "/api/auth/register", async ({ req }) => {
  const b = await readJson(req);
  const email = String(b.email || "").trim().toLowerCase();
  check([
    ["fullName", typeof b.fullName === "string" && b.fullName.trim().length >= 2, "Enter your full name."],
    ["email", EMAIL_RE.test(email), "Enter a valid email."],
    ["password", typeof b.password === "string" && b.password.length >= 8 && /\d/.test(b.password) && /[A-Za-z]/.test(b.password), "Use 8+ characters with letters and numbers."],
    ["mobile", /^[6-9]\d{9}$/.test(String(b.mobile || "")), "Enter a valid 10-digit mobile number."],
    ["pincode", /^\d{6}$/.test(String(b.pincode || "")), "Enter a valid 6-digit pincode."],
    ["acceptTerms", b.acceptTerms === true, "Please accept the terms."],
  ]);
  if (db.users.some((u) => u.email === email)) throw conflict("An account with this email already exists. Log in instead.", { code: "EMAIL_TAKEN", fields: { email: "Already registered" } });
  const user = { id: db.nextIds.user++, email, password: b.password, fullName: b.fullName.trim(), mobile: String(b.mobile), pincode: String(b.pincode), role: "buyer", emailVerified: false };
  db.users.push(user);
  const code = String(randomInt(100000, 1000000));
  db.otps.set(email, code);
  // The OTP is returned so tests can complete the flow without email.
  return ok({ email, next: "/verify-email", devOtp: code }, 201);
});

route("POST", "/api/auth/verify-email", async ({ req }) => {
  const { email = "", code = "" } = await readJson(req);
  const e = String(email).trim().toLowerCase();
  check([
    ["email", EMAIL_RE.test(e), "Enter a valid email."],
    ["code", /^\d{6}$/.test(String(code)), "Enter the 6-digit code."],
  ]);
  const user = db.users.find((u) => u.email === e);
  if (!user) throw badRequest("This code is no longer valid. Request a new one.", { code: "OTP_INVALID" });
  if (user.emailVerified) return ok({ alreadyVerified: true, next: "/login" });
  if (db.otps.get(e) !== String(code)) throw badRequest("That code is incorrect.", { code: "OTP_INVALID", fields: { code: "Incorrect code" } });
  db.otps.delete(e);
  user.emailVerified = true;
  return ok({ verified: true, token: startSession(user), user: publicUser(user) });
});

route("POST", "/api/auth/resend-otp", async ({ req }) => {
  const e = String((await readJson(req)).email || "").trim().toLowerCase();
  const user = db.users.find((u) => u.email === e);
  if (!user || user.emailVerified) return ok({ sent: true }); // don't reveal accounts
  const code = String(randomInt(100000, 1000000));
  db.otps.set(e, code);
  return ok({ sent: true, devOtp: code });
});

route("POST", "/api/auth/login", async ({ req }) => {
  const { email = "", password = "" } = await readJson(req);
  const e = String(email).trim().toLowerCase();
  check([
    ["email", EMAIL_RE.test(e), "Enter a valid email."],
    ["password", typeof password === "string" && password.length > 0, "Enter your password."],
  ]);
  const lock = db.failedLogins.get(e);
  if (lock?.lockedUntil > Date.now()) {
    const retry = Math.ceil((lock.lockedUntil - Date.now()) / 1000);
    throw new ApiError(429, `Too many failed attempts. Try again in ${Math.ceil(retry / 60)} minutes.`, { code: "ACCOUNT_LOCKED", fields: { retryAfter: retry } });
  }
  const user = db.users.find((u) => u.email === e);
  if (!user || user.password !== password) {
    const count = (lock?.lockedUntil && lock.lockedUntil <= Date.now() ? 0 : lock?.count || 0) + 1;
    db.failedLogins.set(e, { count, lockedUntil: count >= MAX_FAILED_LOGINS ? Date.now() + LOCK_MINUTES * 60_000 : 0 });
    throw unauthorized("Email or password is incorrect.", { code: "BAD_CREDENTIALS" });
  }
  db.failedLogins.delete(e);
  if (!user.emailVerified) throw forbidden("Please verify your email first.");
  return ok({ token: startSession(user), user: publicUser(user) });
});

route("POST", "/api/auth/logout", ({ req }) => {
  const token = (req.headers.authorization || "").replace(/^Bearer\s+/i, "");
  db.sessions.delete(token);
  return ok({ loggedOut: true });
});

route("GET", "/api/auth/me", ({ req }) => ok({ user: publicUser(requireUser(req)) }));

// ---- Cars
const SORTS = {
  popular: (a, b) => b.popularity - a.popularity,
  price_asc: (a, b) => a.priceMin - b.priceMin,
  price_desc: (a, b) => b.priceMin - a.priceMin,
  dealers: (a, b) => b.dealersCount - a.dealersCount,
};
const PER_PAGE = [10, 12, 25, 50];

route("GET", "/api/cars", ({ query }) => {
  const q = (query.get("q") || "").toLowerCase();
  const brand = (query.get("brand") || "").toLowerCase();
  const body = query.get("body") || "all";
  const minPrice = Number(query.get("minPrice")) || 0;
  const maxPrice = Number(query.get("maxPrice")) || Infinity;
  const fuel = (query.get("fuel") || "").split(",").filter(Boolean);
  const trans = (query.get("trans") || "").split(",").filter(Boolean);
  const seats = Number(query.get("seats")) || 0;
  const sort = SORTS[query.get("sort")] ? query.get("sort") : "popular";
  const perPage = PER_PAGE.includes(Number(query.get("perPage"))) ? Number(query.get("perPage")) : 12;

  let items = db.cars
    .filter((c) => !q || `${c.brand} ${c.model}`.toLowerCase().includes(q))
    .filter((c) => !brand || c.brand.toLowerCase() === brand)
    .filter((c) => body === "all" || c.bodyType === body)
    .filter((c) => c.priceMax >= minPrice && c.priceMin <= maxPrice)
    .filter((c) => !fuel.length || fuel.some((f) => c.fuelTypes.includes(f)))
    .filter((c) => !trans.length || trans.some((t) => c.transmissions.includes(t)))
    .filter((c) => !seats || c.seatsMax >= seats)
    .map(carCard)
    .sort(SORTS[sort]);

  const total = items.length;
  const pages = Math.max(1, Math.ceil(total / perPage));
  const page = Math.min(Math.max(1, Number(query.get("page")) || 1), pages);
  items = items.slice((page - 1) * perPage, page * perPage);
  return ok({ items, total, page, pages, perPage });
});

route("GET", "/api/cars/meta", () => {
  const bodyCounts = {};
  for (const c of db.cars) bodyCounts[c.bodyType] = (bodyCounts[c.bodyType] || 0) + 1;
  return ok({
    brands: [...new Set(db.cars.map((c) => c.brand))].sort(),
    bodyCounts,
    models: db.cars.map((c) => ({ slug: c.slug, brand: c.brand, model: c.model })),
  });
});

route("GET", "/api/cars/:slug", ({ params }) => {
  const car = db.cars.find((c) => c.slug === params.slug);
  if (!car) throw notFound("Car not found.");
  return ok({
    ...carCard(car),
    description: car.description,
    colors: car.colors,
    variants: car.variants.map((v) => {
      const offers = db.offers.filter((o) => o.variantId === v.id);
      return { ...v, isMostBooked: !!v.isMostBooked, offersCount: offers.length, bestOnRoad: offers.length ? Math.min(...offers.map((o) => o.onRoadPrice)) : null };
    }),
  });
});

route("GET", "/api/cars/:slug/offers", ({ params, query }) => {
  const car = db.cars.find((c) => c.slug === params.slug);
  if (!car) throw notFound("Car not found.");
  const variantId = Number(query.get("variantId")) || null;
  const items = db.offers
    .filter((o) => o.carSlug === car.slug && (!variantId || o.variantId === variantId))
    .sort((a, b) => a.onRoadPrice - b.onRoadPrice)
    .map((o) => {
      const d = db.dealers.find((x) => x.id === o.dealerId);
      return { ...o, dealer: { name: d.maskedName, city: d.city, rating: d.rating } };
    });
  return ok({ items });
});

// ---- Bookings
route("GET", "/api/bookings", ({ req }) => {
  const user = requireUser(req);
  const items = db.bookings.filter((b) => b.userId === user.id).sort((a, b) => b.createdAt.localeCompare(a.createdAt)).map(bookingView);
  return ok({ items });
});

route("POST", "/api/bookings", async ({ req }) => {
  const user = requireUser(req, "buyer");
  const b = await readJson(req);
  check([
    ["offerId", Number.isInteger(b.offerId) && b.offerId > 0, "Pick an offer."],
    ["colorName", typeof b.colorName === "string" && b.colorName.trim().length > 0, "Pick a colour."],
    ["note", b.note === undefined || (typeof b.note === "string" && b.note.length <= 500), "Keep the note under 500 characters."],
  ]);
  const offer = db.offers.find((o) => o.id === b.offerId);
  if (!offer) throw notFound("This offer is no longer available. Please pick another one.");
  const car = db.cars.find((c) => c.slug === offer.carSlug);
  if (!car.colors.some((c) => c.name === b.colorName)) throw badRequest("Pick one of the available colours.", { fields: { colorName: "Invalid colour" } });
  const existing = db.bookings.find((x) => x.userId === user.id && x.variantId === offer.variantId && ACTIVE.includes(x.status));
  if (existing) throw conflict(`You already have an active request (${existing.referenceCode}) for this variant. Cancel it first to choose another dealer.`, { code: "ACTIVE_BOOKING" });

  const now = new Date().toISOString();
  const booking = {
    referenceCode: `CNX-${randomBytes(3).toString("hex").toUpperCase()}`,
    userId: user.id,
    offerId: offer.id,
    dealerId: offer.dealerId,
    carSlug: offer.carSlug,
    variantId: offer.variantId,
    colorName: b.colorName,
    onRoadPrice: offer.onRoadPrice,
    bookingAmount: offer.bookingAmount,
    buyerNote: b.note || null,
    dealerNote: null,
    status: "requested",
    paymentStatus: "unpaid",
    createdAt: now,
    updatedAt: now,
  };
  db.bookings.push(booking);
  return ok({ referenceCode: booking.referenceCode }, 201);
});

const findBooking = (user, ref) => {
  const b = db.bookings.find((x) => x.referenceCode === String(ref).toUpperCase());
  if (!b || (b.userId !== user.id && user.role !== "admin")) throw notFound("Booking not found.");
  return b;
};

route("GET", "/api/bookings/:ref", ({ req, params }) => ok(bookingView(findBooking(requireUser(req), params.ref))));

route("PATCH", "/api/bookings/:ref", async ({ req, params }) => {
  const user = requireUser(req);
  const { action } = await readJson(req);
  check([["action", action === "cancel", 'Only { "action": "cancel" } is supported.']]);
  const b = findBooking(user, params.ref);
  if (!ACTIVE.includes(b.status)) throw badRequest("This booking can no longer be cancelled.");
  b.status = "cancelled";
  b.updatedAt = new Date().toISOString();
  return ok({ referenceCode: b.referenceCode, status: b.status });
});

// Simulate the dealer side of a booking (no dealer auth in the mock).
route("POST", "/api/dealer/bookings/:ref", async ({ params, req }) => {
  const { action, note } = await readJson(req);
  check([["action", ["confirm", "reject"].includes(action), 'Use "confirm" or "reject".']]);
  const b = db.bookings.find((x) => x.referenceCode === String(params.ref).toUpperCase());
  if (!b) throw notFound("Booking not found.");
  if (b.status !== "requested") throw badRequest("Only new requests can be confirmed or rejected.");
  b.status = action === "confirm" ? "stock_confirmed" : "dealer_rejected";
  b.dealerNote = note || null;
  b.updatedAt = new Date().toISOString();
  return ok({ referenceCode: b.referenceCode, status: b.status });
});

// ---- Support
route("GET", "/api/faqs", ({ query }) => {
  const q = (query.get("q") || "").toLowerCase();
  const category = query.get("category") || "";
  const popular = query.get("popular") === "true";
  const items = db.faqs.filter(
    (f) => (!q || `${f.question} ${f.answer}`.toLowerCase().includes(q)) && (!category || f.category === category) && (!popular || f.popular)
  );
  return ok({ items });
});

route("GET", "/api/support/tickets", ({ req }) => {
  const user = requireUser(req);
  return ok({ items: db.tickets.filter((t) => t.userId === user.id) });
});

route("POST", "/api/support/tickets", async ({ req }) => {
  const user = requireUser(req);
  const b = await readJson(req);
  check([
    ["subject", typeof b.subject === "string" && b.subject.trim().length >= 5, "Subject must be at least 5 characters."],
    ["message", typeof b.message === "string" && b.message.trim().length >= 10, "Message must be at least 10 characters."],
    ["category", ["booking", "payment", "dealer", "account", "other"].includes(b.category), "Pick a category."],
  ]);
  const ticket = { id: db.nextIds.ticket++, userId: user.id, subject: b.subject.trim(), message: b.message.trim(), category: b.category, status: "open", bookingRef: b.bookingRef || null, createdAt: new Date().toISOString() };
  db.tickets.push(ticket);
  return ok(ticket, 201);
});

// ---- Admin
route("GET", "/api/admin/tickets", ({ req }) => {
  requireUser(req, "admin");
  return ok({ items: db.tickets });
});

route("PATCH", "/api/admin/tickets/:id", async ({ req, params }) => {
  requireUser(req, "admin");
  const { status } = await readJson(req);
  check([["status", ["open", "in_progress", "resolved", "closed"].includes(status), "Invalid status."]]);
  const t = db.tickets.find((x) => x.id === Number(params.id));
  if (!t) throw notFound("Ticket not found.");
  t.status = status;
  return ok(t);
});

/* ------------------------------------------------------- simulation controls */

route("GET", "/__mock", () => ok({
  config,
  routes: routes.map((r) => `${r.method} ${r.path}`),
  seededUsers: db.users.filter((u) => u.id <= 3).map((u) => ({ email: u.email, role: u.role, emailVerified: u.emailVerified })),
  seededPassword: "Password@123",
}));

route("GET", "/__mock/config", () => ok(config));

// Body: { latencyMs?: number | [min, max], errorRate?: 0..1, errorStatus?: number, logRequests?: boolean }
route("PUT", "/__mock/config", async ({ req }) => {
  const b = await readJson(req);
  const next = { ...config };
  if (b.latencyMs !== undefined) {
    const range = Array.isArray(b.latencyMs) ? b.latencyMs : [b.latencyMs, b.latencyMs];
    check([["latencyMs", range.length === 2 && range.every((n) => Number.isFinite(n) && n >= 0 && n <= 60000) && range[0] <= range[1], "Use a number or [min, max] in ms (≤ 60000)."]]);
    next.latencyMs = range;
  }
  if (b.errorRate !== undefined) {
    check([["errorRate", Number.isFinite(b.errorRate) && b.errorRate >= 0 && b.errorRate <= 1, "Use a number between 0 and 1."]]);
    next.errorRate = b.errorRate;
  }
  if (b.errorStatus !== undefined) {
    check([["errorStatus", Number.isInteger(b.errorStatus) && b.errorStatus >= 400 && b.errorStatus <= 599, "Use a 4xx/5xx status."]]);
    next.errorStatus = b.errorStatus;
  }
  if (b.logRequests !== undefined) next.logRequests = !!b.logRequests;
  config = next;
  return ok(config);
});

route("POST", "/__mock/reset", () => {
  db = seed();
  config = defaultConfig();
  requestLog.length = 0;
  return ok({ reset: true });
});

route("GET", "/__mock/requests", ({ query }) => {
  const limit = Math.min(Number(query.get("limit")) || 50, 200);
  return ok({ items: requestLog.slice(-limit).reverse() });
});

route("DELETE", "/__mock/requests", () => {
  requestLog.length = 0;
  return ok({ cleared: true });
});

/* ------------------------------------------------------------------- server */

async function dispatch(req, url) {
  const isControl = url.pathname.startsWith("/__mock");
  const query = url.searchParams;

  if (!isControl) {
    // Latency: per-request override wins over the global range.
    const forced = query.get("_delay") ?? req.headers["x-mock-delay"];
    const [min, max] = config.latencyMs;
    const delay = forced !== undefined ? Math.min(Number(forced) || 0, 60000) : min + Math.random() * (max - min);
    if (delay > 0) await sleep(delay);

    const forcedStatus = Number(query.get("_status") ?? req.headers["x-mock-status"]);
    if (forcedStatus >= 400 && forcedStatus <= 599) throw simulatedError(forcedStatus);
    if (config.errorRate > 0 && Math.random() < config.errorRate) throw simulatedError(config.errorStatus);
  }

  const candidates = routes.filter((r) => r.pattern.test(url.pathname));
  if (!candidates.length) throw notFound(`No route for ${req.method} ${url.pathname}.`);
  const match = candidates.find((r) => r.method === req.method);
  if (!match) throw new ApiError(405, `Method ${req.method} not allowed.`, { code: "METHOD_NOT_ALLOWED" });

  const m = url.pathname.match(match.pattern);
  const params = Object.fromEntries(match.keys.map((k, i) => [k, decodeURIComponent(m[i + 1])]));
  return match.handler({ req, params, query });
}

const server = http.createServer(async (req, res) => {
  const started = Date.now();
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  const cors = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET,POST,PUT,PATCH,DELETE,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Mock-Delay, X-Mock-Status",
  };

  if (req.method === "OPTIONS") return send(res, 204, undefined, cors);

  let status, body, headers = cors;
  try {
    ({ status, body } = await dispatch(req, url));
  } catch (err) {
    if (err instanceof ApiError) {
      status = err.status;
      body = { ok: false, error: { message: err.message, code: err.code, ...(err.fields && { fields: err.fields }) } };
      if (status === 429 && err.fields?.retryAfter) headers = { ...cors, "Retry-After": String(err.fields.retryAfter) };
    } else {
      console.error(err);
      status = 500;
      body = { ok: false, error: { message: "Something went wrong on our side. Please try again.", code: "SERVER_ERROR" } };
    }
  }
  send(res, status, body, headers);

  const ms = Date.now() - started;
  if (!url.pathname.startsWith("/__mock")) {
    requestLog.push({ at: new Date(started).toISOString(), method: req.method, path: url.pathname + url.search, status, ms });
    if (requestLog.length > 200) requestLog.shift();
  }
  if (config.logRequests) console.log(`${req.method.padEnd(6)} ${String(status).padEnd(3)} ${String(ms).padStart(5)}ms  ${url.pathname}${url.search}`);
});

server.listen(PORT, () => {
  console.log(`Mock API running on http://localhost:${PORT}`);
  console.log(`  GET http://localhost:${PORT}/__mock for routes, config and seeded users`);
});

export { server };
