import { neon } from "@neondatabase/serverless";
import { drizzle as drizzleNeon } from "drizzle-orm/neon-http";
import { drizzle as drizzlePg, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

import * as schema from "@/lib/schema";

export function isDatabaseConfigured() {
  return Boolean(process.env.DATABASE_URL);
}

export function isNeonDatabaseUrl(databaseUrl = process.env.DATABASE_URL ?? "") {
  return databaseUrl.includes("neon.tech");
}

const globalForDb = globalThis as unknown as {
  pgPool?: Pool;
  neonDb?: NodePgDatabase<typeof schema>;
};

function createPool(databaseUrl: string) {
  const isLocal =
    databaseUrl.includes("localhost") ||
    databaseUrl.includes("127.0.0.1");
  const isInternalRender =
    !databaseUrl.includes(".") && !databaseUrl.includes("sslmode=require");
  const disableSsl =
    isLocal || isInternalRender || databaseUrl.includes("sslmode=disable");

  return new Pool({
    connectionString: databaseUrl,
    ssl: disableSsl ? false : { rejectUnauthorized: false },
    max: 5,
  });
}

export function getDb(): NodePgDatabase<typeof schema> {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error("DATABASE_URL is not configured.");
  }

  if (isNeonDatabaseUrl(databaseUrl)) {
    if (!globalForDb.neonDb) {
      const sql = neon(databaseUrl);
      globalForDb.neonDb = drizzleNeon(sql, { schema }) as unknown as NodePgDatabase<typeof schema>;
    }
    return globalForDb.neonDb;
  }

  if (!globalForDb.pgPool) {
    globalForDb.pgPool = createPool(databaseUrl);
  }

  return drizzlePg(globalForDb.pgPool, { schema });
}

export type DbClient = NodePgDatabase<typeof schema>;
