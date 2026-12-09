import { NextResponse } from "next/server";

import { hasAdminSession } from "@/lib/admin-auth";
import { isDatabaseConfigured } from "@/lib/db";
import { getOverallLeaderboard, getScoreboard } from "@/lib/game-service";
import { maskEmail } from "@/lib/utils";

export async function GET() {
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ rows: [], overall: [] });
  }

  const [isAdmin, rows, overall] = await Promise.all([
    hasAdminSession(),
    getScoreboard(),
    getOverallLeaderboard(),
  ]);

  return NextResponse.json({
    rows: rows.map((row) => ({
      ...row,
      email: isAdmin ? row.email : maskEmail(row.email),
      phoneNumber: isAdmin ? row.phoneNumber : undefined,
    })),
    overall: overall.map((row) => ({
      ...row,
      email: isAdmin ? row.email : maskEmail(row.email),
      phoneNumber: isAdmin ? row.phoneNumber : undefined,
    })),
  });
}
