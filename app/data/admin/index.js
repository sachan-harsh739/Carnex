/*
 * adminMockData — one import point for all Admin mock data.
 *
 *   import { REQUESTS, DEALERS } from "@/app/data/admin";
 *
 * Every file in this folder is plain data (no React). When the backend is
 * ready, replace each export with a fetch to the matching endpoint (noted at
 * the top of each file) — the page components don't need to change shape.
 */

export * from "./routes";
export * from "./user";
export * from "./dashboard";
export * from "./requests";
export * from "./bookings";
export * from "./catalog";
export * from "./dealers";
export * from "./tickets";
export * from "./profile";
