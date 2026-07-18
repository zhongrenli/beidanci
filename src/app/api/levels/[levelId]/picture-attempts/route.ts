import { NextResponse } from "next/server";
import { z } from "zod";
import { requireSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { buildPictureExercises } from "@/lib/picture-exercises";

const submitSchema = z.object({
  childId: z.string(),
  answers: z.array(
    z.object({
      exerciseId: z.string(),
      itemId: z.string()
    })
  )
});

export async function POST(
  request: Request,
  context: {
    params: Promise<{ levelId: string }>;
  }
) {
  await requireSession();
  const { levelId } = await context.params;
  const parsed = submitSchema.safeParse(await request.json().catch(() => null));

  if (!parsed.success) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const level = await prisma.level.findUnique({
    where: { id: levelId },
    include: { items: true }
  });

  if (!level) {
    return NextResponse.json({ ok: false }, { status: 404 });
  }

  const exercises = buildPictureExercises(level.items);
  const exerciseById = new Map(exercises.map((exercise) => [exercise.id, exercise]));
  let correct = 0;

  await prisma.$transaction(async (tx) => {
    for (const answer of parsed.data.answers) {
      const exercise = exerciseById.get(answer.exerciseId);
      if (!exercise) {
        continue;
      }
      const isCorrect = answer.itemId === exercise.correctItemId;
      if (isCorrect) {
        correct += 1;
      }

      await tx.exerciseAttempt.create({
        data: {
          childId: parsed.data.childId,
          levelId,
          vocabularyItemId: exercise.correctItemId,
          exerciseType: "picture-listen-and-tap",
          isCorrect
        }
      });
    }

    await tx.levelResult.create({
      data: {
        childId: parsed.data.childId,
        levelId,
        score: exercises.length > 0 ? Math.round((correct / exercises.length) * 100) : 0,
        passed: true
      }
    });
  });

  return NextResponse.json({ ok: true });
}
