import { NextResponse } from "next/server";
import { z } from "zod";
import { requireSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { buildLevelExercises, scoreAnswers } from "@/lib/exercises";

const answerSchema = z.object({
  exerciseId: z.string(),
  answer: z.string()
});

const submitSchema = z.object({
  childId: z.string(),
  answers: z.array(answerSchema).min(1)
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
    include: {
      items: true
    }
  });

  if (!level) {
    return NextResponse.json({ ok: false }, { status: 404 });
  }

  const exercises = buildLevelExercises(level.items);
  const exerciseById = new Map(exercises.map((exercise) => [exercise.id, exercise]));
  const result = scoreAnswers(exercises, parsed.data.answers);

  await prisma.$transaction(async (tx) => {
    for (const answer of parsed.data.answers) {
      const exercise = exerciseById.get(answer.exerciseId);
      if (!exercise) {
        continue;
      }
      const isCorrect = answer.answer.trim().toLowerCase() === exercise.answer.trim().toLowerCase();

      await tx.exerciseAttempt.create({
        data: {
          childId: parsed.data.childId,
          levelId,
          vocabularyItemId: exercise.vocabularyItemId,
          exerciseType: exercise.exerciseType,
          isCorrect
        }
      });

      if (!isCorrect) {
        await tx.reviewItem.upsert({
          where: {
            childId_vocabularyItemId: {
              childId: parsed.data.childId,
              vocabularyItemId: exercise.vocabularyItemId
            }
          },
          update: {
            mistakes: { increment: 1 },
            mastered: false,
            dueAt: tomorrow()
          },
          create: {
            childId: parsed.data.childId,
            vocabularyItemId: exercise.vocabularyItemId,
            dueAt: tomorrow(),
            mistakes: 1,
            mastered: false
          }
        });
      }
    }

    await tx.levelResult.create({
      data: {
        childId: parsed.data.childId,
        levelId,
        score: result.score,
        passed: result.passed
      }
    });
  });

  return NextResponse.json({
    score: result.score,
    passed: result.passed
  });
}

function tomorrow() {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return date;
}
