// Smoke tests: starts the mock server on a free port and exercises the main flows.
// Run: node --test mock-api/test.js
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const PORT = 4100 + Math.floor(Math.random() * 500);
const BASE = `http://localhost:${PORT}`;
let proc;

async function api(method, path, { body, token, headers = {} } = {}) {
  const res = await fetch(BASE + path, {
    method,
    headers: { "Content-Type": "application/json", ...(token && { Authorization: `Bearer ${token}` }), ...headers },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  return { status: res.status, json: res.status === 204 ? null : await res.json(), headers: res.headers };
}

before(async () => {
  proc = spawn(process.execPath, [fileURLToPath(new URL("./server.js", import.meta.url))], { env: { ...process.env, PORT: String(PORT) }, stdio: "ignore" });
  for (let i = 0; i < 50; i++) {
    try { if ((await fetch(`${BASE}/api/health`)).ok) return; } catch {}
    await new Promise((r) => setTimeout(r, 100));
  }
  throw new Error("Mock server did not start");
});
after(() => proc?.kill());

test("health", async () => {
  const r = await api("GET", "/api/health");
  assert.equal(r.status, 200);
  assert.equal(r.json.status, "healthy");
});

test("cars: list, filter, paginate, detail, offers", async () => {
  const all = await api("GET", "/api/cars");
  assert.equal(all.json.data.total, 6);
  const suv = await api("GET", "/api/cars?body=suv&sort=price_asc");
  assert.deepEqual(suv.json.data.items.map((c) => c.slug), ["tata-nexon", "mahindra-xuv700"]);
  const page2 = await api("GET", "/api/cars?perPage=10&page=2");
  assert.equal(page2.json.data.page, 1); // clamped: only one page
  const detail = await api("GET", "/api/cars/tata-nexon");
  assert.equal(detail.json.data.variants.length, 2);
  const offers = await api("GET", "/api/cars/tata-nexon/offers?variantId=101");
  assert.equal(offers.json.data.items.length, 3);
  assert.equal((await api("GET", "/api/cars/nope")).status, 404);
});

test("auth: validation, bad credentials, lockout", async () => {
  const bad = await api("POST", "/api/auth/login", { body: { email: "x" } });
  assert.equal(bad.status, 422);
  assert.ok(bad.json.error.fields.email);
  for (let i = 0; i < 5; i++) assert.equal((await api("POST", "/api/auth/login", { body: { email: "admin@test.com", password: "wrong" } })).status, 401);
  const locked = await api("POST", "/api/auth/login", { body: { email: "admin@test.com", password: "Password@123" } });
  assert.equal(locked.status, 429);
  assert.ok(locked.headers.get("retry-after"));
});

test("auth: register → verify → me → logout", async () => {
  const reg = await api("POST", "/api/auth/register", {
    body: { fullName: "Asha Rao", email: "asha@test.com", password: "secret123", mobile: "9123456789", pincode: "560001", acceptTerms: true },
  });
  assert.equal(reg.status, 201);
  const dup = await api("POST", "/api/auth/register", {
    body: { fullName: "Asha Rao", email: "asha@test.com", password: "secret123", mobile: "9123456789", pincode: "560001", acceptTerms: true },
  });
  assert.equal(dup.status, 409);
  const ver = await api("POST", "/api/auth/verify-email", { body: { email: "asha@test.com", code: reg.json.data.devOtp } });
  assert.equal(ver.status, 200);
  const { token } = ver.json.data;
  assert.equal((await api("GET", "/api/auth/me", { token })).json.data.user.email, "asha@test.com");
  await api("POST", "/api/auth/logout", { token });
  assert.equal((await api("GET", "/api/auth/me", { token })).status, 401);
});

test("bookings: create, duplicate, dealer confirm, cancel", async () => {
  const { json } = await api("POST", "/api/auth/login", { body: { email: "buyer@test.com", password: "Password@123" } });
  const token = json.data.token;
  assert.equal((await api("POST", "/api/bookings", { body: { offerId: 1001, colorName: "Flame Red" } })).status, 401);

  const created = await api("POST", "/api/bookings", { token, body: { offerId: 1001, colorName: "Flame Red", note: "Weekend delivery" } });
  assert.equal(created.status, 201);
  const ref = created.json.data.referenceCode;

  const dup = await api("POST", "/api/bookings", { token, body: { offerId: 1002, colorName: "Flame Red" } });
  assert.equal(dup.status, 409);
  assert.equal(dup.json.error.code, "ACTIVE_BOOKING");

  assert.equal((await api("POST", `/api/dealer/bookings/${ref}`, { body: { action: "confirm" } })).json.data.status, "stock_confirmed");
  assert.equal((await api("GET", "/api/bookings", { token })).json.data.items[0].status, "stock_confirmed");
  assert.equal((await api("PATCH", `/api/bookings/${ref}`, { token, body: { action: "cancel" } })).json.data.status, "cancelled");
  assert.equal((await api("PATCH", `/api/bookings/${ref}`, { token, body: { action: "cancel" } })).status, 400);
});

test("simulation: forced status, delay, global error rate, reset", async () => {
  const forced = await api("GET", "/api/cars?_status=503");
  assert.equal(forced.status, 503);
  assert.equal(forced.json.error.code, "UNAVAILABLE");

  const t = Date.now();
  await api("GET", "/api/health", { headers: { "X-Mock-Delay": "300" } });
  assert.ok(Date.now() - t >= 290);

  await api("PUT", "/__mock/config", { body: { errorRate: 1, errorStatus: 500 } });
  assert.equal((await api("GET", "/api/faqs")).status, 500);
  await api("POST", "/__mock/reset");
  assert.equal((await api("GET", "/api/faqs")).status, 200);

  const log = await api("GET", "/__mock/requests");
  assert.equal(log.json.data.items[0].path, "/api/faqs");
});
