import { prisma } from "@/lib/db";

export type ProgressInput = {
  childId: string;
  levelResults: Array<{
    levelId: string;
    passed: boolean;
    completedAt: string | Date;
  }>;
  attempts: Array<{
    vocabularyItemId: string;
    createdAt: string | Date;
  }>;
  reviewItems: Array<{
    mastered: boolean;
  }>;
};

export type ChildProgressSummary = {
  childId: string;
  completedLevels: number;
  learnedWords: number;
  reviewCount: number;
  latestActivity: string | null;
};

export function summarizeProgress(input: ProgressInput): ChildProgressSummary {
  const completedLevelIds = new Set(
    input.levelResults.filter((result) => result.passed).map((result) => result.levelId)
  );
  const learnedWordIds = new Set(input.attempts.map((attempt) => attempt.vocabularyItemId));
  const reviewCount = input.reviewItems.filter((item) => !item.mastered).length;
  const activityDates = [
    ...input.levelResults.map((result) => new Date(result.completedAt).getTime()),
    ...input.attempts.map((attempt) => new Date(attempt.createdAt).getTime())
  ].filter((value) => Number.isFinite(value));

  const latestActivity =
    activityDates.length > 0 ? new Date(Math.max(...activityDates)).toISOString() : null;

  return {
    childId: input.childId,
    completedLevels: completedLevelIds.size,
    learnedWords: learnedWordIds.size,
    reviewCount,
    latestActivity
  };
}

export async function getChildProgress(childId: string): Promise<ChildProgressSummary> {
  const [levelResults, attempts, reviewItems] = await Promise.all([
    prisma.levelResult.findMany({
      where: { childId },
      select: {
        levelId: true,
        passed: true,
        completedAt: true
      }
    }),
    prisma.exerciseAttempt.findMany({
      where: { childId },
      select: {
        vocabularyItemId: true,
        createdAt: true
      }
    }),
    prisma.reviewItem.findMany({
      where: { childId },
      select: {
        mastered: true
      }
    })
  ]);

  return summarizeProgress({
    childId,
    levelResults,
    attempts,
    reviewItems
  });
}
