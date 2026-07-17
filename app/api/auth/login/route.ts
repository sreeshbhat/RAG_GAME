import { NextResponse } from "next/server";
import { ZodError } from "zod";

import { createStudentSession } from "@/lib/auth";
import { isDatabaseConfigured } from "@/lib/db";
import { upsertStudentRecord } from "@/lib/game-service";
import { findRegisteredStudent } from "@/lib/student-registry";
import { loginSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body = loginSchema.parse(await request.json());
    const registered = await findRegisteredStudent(body.name, body.rollNumber);

    if (!registered) {
      return NextResponse.json(
        { error: "Name and roll number do not match the registered student list." },
        { status: 401 },
      );
    }

    const dbStudent = isDatabaseConfigured() ? await upsertStudentRecord(registered) : null;
    await createStudentSession({
      studentId: dbStudent?.id ?? registered.id,
      registeredStudentId: registered.id,
      name: registered.name,
      email: registered.email,
      rollNumber: registered.rollNumber,
      llmProvider: body.llmProvider,
      llmApiKey: body.llmApiKey,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof ZodError) {
      const firstIssue = error.issues[0];
      return NextResponse.json(
        { error: firstIssue?.message ?? "Invalid login request." },
        { status: 400 },
      );
    }

    if (error instanceof Error && error.message.includes("SESSION_SECRET")) {
      return NextResponse.json(
        { error: "Server configuration error: SESSION_SECRET is missing." },
        { status: 500 },
      );
    }

    console.error("Student login failed:", error);
    return NextResponse.json({ error: "Unable to complete login right now." }, { status: 500 });
  }
}
