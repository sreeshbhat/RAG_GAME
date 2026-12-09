import { NextResponse } from "next/server";

import { createAdminSession } from "@/lib/admin-auth";
import { adminLoginSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body = adminLoginSchema.parse(await request.json());
    const expectedPassword = process.env.ADMIN_PASSWORD || "Admin@2026";
    if (body.password !== expectedPassword) {
      return NextResponse.json({ error: "Invalid admin password." }, { status: 401 });
    }

    await createAdminSession();
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid admin login request." }, { status: 400 });
  }
}
