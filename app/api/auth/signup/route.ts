import { NextResponse } from "next/server";
import { ZodError } from "zod";

import { createStudentSession } from "@/lib/auth";
import { isDatabaseConfigured } from "@/lib/db";
import { AccountLinkConflictError, signupOrResumePlayer } from "@/lib/game-service";
import { signupSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    if (!isDatabaseConfigured()) {
      return NextResponse.json(
        { error: "DATABASE_URL must be configured to sign up and save progress." },
        { status: 500 },
      );
    }

    const body = signupSchema.parse(await request.json());

    const player = await signupOrResumePlayer({
      name: body.name,
      email: body.email,
      phoneNumber: body.phoneNumber,
    });

    await createStudentSession({
      studentId: player.id,
      registeredStudentId: player.registeredStudentId,
      name: player.name,
      email: player.email,
      phoneNumber: player.phoneNumber,
      rollNumber: player.rollNumber,
      llmProvider: body.llmProvider,
      llmApiKey: body.llmApiKey,
    });

    return NextResponse.json({
      ok: true,
      player: {
        id: player.id,
        name: player.name,
        email: player.email,
        phoneNumber: player.phoneNumber,
      },
    });
  } catch (error) {
    if (error instanceof ZodError) {
      const firstIssue = error.issues[0];
      return NextResponse.json(
        { error: firstIssue?.message ?? "Invalid signup details." },
        { status: 400 },
      );
    }

    if (error instanceof AccountLinkConflictError) {
      return NextResponse.json({ error: error.message }, { status: 409 });
    }

    console.error("Player signup failed:", error);
    return NextResponse.json(
      { error: "Unable to complete signup right now." },
      { status: 500 },
    );
  }
}
