import "server-only";
import mysql from "mysql2/promise";
import { drizzle } from "drizzle-orm/mysql2";
import * as schema from "../models/schema";
import { getEnv } from "./env";

/**
 * One connection pool per process. In development Next.js hot-reloads modules,
 * so the pool is kept on globalThis to avoid exhausting MySQL connections.
 */
function createDb() {
  const env = getEnv();
  const pool = mysql.createPool({
    uri: env.DATABASE_URL,
    connectionLimit: env.DATABASE_POOL_SIZE,
    waitForConnections: true,
    enableKeepAlive: true,
    timezone: "Z",
    dateStrings: false,
  });
  return { pool, db: drizzle(pool, { schema, mode: "default" }) };
}

const globalForDb = globalThis;

export function getDb() {
  if (!globalForDb.__carnexDb) globalForDb.__carnexDb = createDb();
  return globalForDb.__carnexDb.db;
}

export function getPool() {
  getDb();
  return globalForDb.__carnexDb.pool;
}
