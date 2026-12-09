import path from "path";
import { drizzle as drizzleNeon } from "drizzle-orm/neon-http";
import { migrate as migrateNeon } from "drizzle-orm/neon-http/migrator";
import { migrate as migratePg } from "drizzle-orm/node-postgres/migrator";
import { neon } from "@neondatabase/serverless";

import { getDb, isDatabaseConfigured, isNeonDatabaseUrl } from "@/lib/db";
import { cases } from "@/lib/schema";

const globalForDbInit = globalThis as unknown as {
  dbInitPromise?: Promise<void>;
  dbInitialized?: boolean;
};

async function runDatabaseInit() {
  if (!isDatabaseConfigured()) return;

  const databaseUrl = process.env.DATABASE_URL!;
  const migrationsFolder = path.join(process.cwd(), "drizzle", "migrations");

  if (isNeonDatabaseUrl(databaseUrl)) {
    const neonClient = drizzleNeon(neon(databaseUrl));
    await migrateNeon(neonClient, { migrationsFolder });
  } else {
    const db = getDb();
    await migratePg(db, { migrationsFolder });
  }

  const db = getDb();
  const existingCases = await db.select({ id: cases.id }).from(cases).limit(1);
  if (existingCases.length === 0) {
    const { seedCasesFromFiles } = await import("@/lib/game-service");
    await seedCasesFromFiles();
  }

  globalForDbInit.dbInitialized = true;
}

export async function ensureDatabaseReady() {
  if (!isDatabaseConfigured() || globalForDbInit.dbInitialized) {
    return;
  }

  if (!globalForDbInit.dbInitPromise) {
    globalForDbInit.dbInitPromise = runDatabaseInit().catch((error) => {
      globalForDbInit.dbInitPromise = undefined;
      throw error;
    });
  }

  await globalForDbInit.dbInitPromise;
}
