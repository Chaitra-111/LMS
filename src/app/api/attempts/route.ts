import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const attemptSchema = z.object({
  studentId: z.string().min(1),
  testId: z.string().min(1),
  score: z.number().int().min(0).max(100),
  answers: z.record(z.string(), z.string()),
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = attemptSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid attempt details" }, { status: 400 });
  }

  const attempt = await prisma.attempt.create({
    data: {
      studentId: parsed.data.studentId,
      testId: parsed.data.testId,
      score: parsed.data.score,
      answers: JSON.stringify(parsed.data.answers),
    },
  });

  return NextResponse.json(attempt, { status: 201 });
}
