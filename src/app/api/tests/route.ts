import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const tests = await prisma.test.findMany({
    include: {
      questions: true,
    },
    orderBy: {
      title: "asc",
    },
  });

  return NextResponse.json(
    tests.map((test) => ({
      ...test,
      questions: test.questions.map((question) => ({
        ...question,
        options: JSON.parse(question.options) as string[],
      })),
    })),
  );
}
