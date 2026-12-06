/*
 * superAdminMockData — one import point for all Super Admin mock data.
 *
 *   import { APPROVALS, FEE_LEDGER } from "@/app/data/super-admin";
 *
 * Every file in this folder is plain data (no React). When the backend is
 * ready, replace each export with a fetch to the endpoint noted at the top of
 * its file — the page components keep the same shapes (see types.js).
 */

export * from "./routes";
export * from "./user";
export * from "./approvals";
export * from "./dashboard";
export * from "./revenue";
export * from "./audit";
export * from "./rules";
export * from "./permissions";
export * from "./cities";
export * from "./policies";
export * from "./profile";
