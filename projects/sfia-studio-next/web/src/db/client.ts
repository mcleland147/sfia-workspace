import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";
import { assertApprovedCiDatabaseUrl, assertCiLaneBoundary } from "@/lib/ci-database-gate";
import { assertApprovedVitestMutativeDatabaseUrl } from "@/lib/e2e-pg-gate";

const url = process.env.DATABASE_URL;
if (!url) {
  throw new Error("DATABASE_URL missing — refuse to start without explicit lane DSN");
}

// Lane CI and the synthetic flag are checked before any socket.
assertCiLaneBoundary();
const ciLane = (process.env.STUDIO_LANE ?? "").trim() === "CI";
const ciSynthetic = (process.env.SFIA_CI_DATABASE_ISOLATION ?? "").trim() === "synthetic";
if (ciLane || ciSynthetic) {
  assertApprovedCiDatabaseUrl(url);
} else if (process.env.VITEST === "true") {
  assertApprovedVitestMutativeDatabaseUrl(url);
}

const globalForDb = globalThis as unknown as { __sfiaSql?: ReturnType<typeof postgres> };

export const sql =
  globalForDb.__sfiaSql ??
  postgres(url, {
    max: 10,
    idle_timeout: 20,
    connect_timeout: 10,
  });

if (process.env.NODE_ENV !== "production") {
  globalForDb.__sfiaSql = sql;
}

export const db = drizzle(sql, { schema });
export type Db = typeof db;
