import { describe, expect, it } from "vitest";
import { summarizeProgress } from "@/lib/learning";

describe("learning progress summary", () => {
  it("summarizes completed levels, learned words, review count, and latest activity", () => {
    const summary = summarizeProgress({
      childId: "child_1",
      levelResults: [
        { levelId: "level_1", passed: true, completedAt: "2026-07-17T10:00:00.000Z" },
        { levelId: "level_2", passed: false, completedAt: "2026-07-18T09:00:00.000Z" },
        { levelId: "level_3", passed: true, completedAt: "2026-07-18T11:00:00.000Z" }
      ],
      attempts: [
        { vocabularyItemId: "word_1", createdAt: "2026-07-18T08:00:00.000Z" },
        { vocabularyItemId: "word_2", createdAt: "2026-07-18T08:05:00.000Z" },
        { vocabularyItemId: "word_1", createdAt: "2026-07-18T08:10:00.000Z" }
      ],
      reviewItems: [
        { mastered: false },
        { mastered: true },
        { mastered: false }
      ]
    });

    expect(summary).toEqual({
      childId: "child_1",
      completedLevels: 2,
      learnedWords: 2,
      reviewCount: 2,
      latestActivity: "2026-07-18T11:00:00.000Z"
    });
  });

  it("returns empty progress for a child without activity", () => {
    const summary = summarizeProgress({
      childId: "child_2",
      levelResults: [],
      attempts: [],
      reviewItems: []
    });

    expect(summary).toEqual({
      childId: "child_2",
      completedLevels: 0,
      learnedWords: 0,
      reviewCount: 0,
      latestActivity: null
    });
  });
});
