import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";

import * as schema from "@/lib/schema";

export function isDatabaseConfigured() {
  return Boolean(process.env.DATABASE_URL);
}

const globalForDb = globalThis as unknown as {
  pgPool?: Pool;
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
    max: 10,
  });
}

export function getDb() {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error("DATABASE_URL is not configured.");
  }

  if (!globalForDb.pgPool) {
    globalForDb.pgPool = createPool(databaseUrl);
  }

  return drizzle(globalForDb.pgPool, { schema });
}

export type DbClient = ReturnType<typeof getDb>;
