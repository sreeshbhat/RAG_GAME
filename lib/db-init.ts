import path from "path";
import { migrate } from "drizzle-orm/node-postgres/migrator";

import { getDb, isDatabaseConfigured } from "@/lib/db";
import { cases } from "@/lib/schema";

const globalForDbInit = globalThis as unknown as {
  dbInitPromise?: Promise<void>;
  dbInitialized?: boolean;
};

async function runDatabaseInit() {
  if (!isDatabaseConfigured()) return;

  const db = getDb();
  const migrationsFolder = path.join(process.cwd(), "drizzle", "migrations");
  await migrate(db, { migrationsFolder });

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
