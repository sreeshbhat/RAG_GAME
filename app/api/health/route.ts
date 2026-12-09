import { NextResponse } from "next/server";

import { isDatabaseConfigured } from "@/lib/db";

export async function GET() {
  return NextResponse.json({
    ok: true,
    databaseConfigured: isDatabaseConfigured(),
  });
}
