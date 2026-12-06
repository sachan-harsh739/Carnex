# Mock API

A mock of the CARNEX API with no dependencies and all data kept in memory. Use it to test the API without MySQL, or to simulate slow responses and errors.

```bash
npm run mock        # http://localhost:4000  (PORT=5000 npm run mock to change)
npm run mock:dev    # restarts on file changes
npm run mock:test   # smoke tests
```

Responses use the same envelope as the real API: `{ ok: true, data }` or `{ ok: false, error: { message, code, fields? } }`.

## Seeded accounts (password `Password@123`)

| Email | Role | Notes |
|---|---|---|
| buyer@test.com | buyer | verified |
| unverified@test.com | buyer | login returns 403 |
| admin@test.com | admin | can use `/api/admin/*` |

To authenticate, send `Authorization: Bearer <token>` with the token returned by login or verify-email.

## Endpoints

| Method | Path | Auth |
|---|---|---|
| GET | /api/health | |
| POST | /api/auth/register · /verify-email · /resend-otp · /login · /logout | |
| GET | /api/auth/me | ✔ |
| GET | /api/cars?q,brand,body,minPrice,maxPrice,fuel,trans,seats,sort,page,perPage | |
| GET | /api/cars/meta · /api/cars/:slug · /api/cars/:slug/offers?variantId | |
| GET, POST | /api/bookings | buyer |
| GET, PATCH | /api/bookings/:ref (`{ "action": "cancel" }`) | ✔ |
| POST | /api/dealer/bookings/:ref (`{ "action": "confirm" \| "reject" }`) | none (simulated dealer) |
| GET | /api/faqs?q,category,popular | |
| GET, POST | /api/support/tickets | ✔ |
| GET, PATCH | /api/admin/tickets[/:id] | admin |

Register and resend-otp return a `devOtp`, so you can finish email verification without a real inbox. Five failed logins lock the account for 15 minutes (429 with `Retry-After`).

## Simulation

| Control | Effect |
|---|---|
| `?_delay=800` or `X-Mock-Delay: 800` | adds latency to one request |
| `?_status=503` or `X-Mock-Status: 503` | forces an error response |
| `PUT /__mock/config` `{ "latencyMs": [200, 800], "errorRate": 0.2, "errorStatus": 500 }` | global latency and random failures |
| `GET /__mock` | lists routes, the current config and seeded users |
| `GET /__mock/requests` · `DELETE /__mock/requests` | shows or clears the request log |
| `POST /__mock/reset` | restores the seed data and clears config and log |

See `requests.http` for ready-to-send examples.
