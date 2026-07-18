import { describe, expect, it } from "vitest";
import { buildLevelExercises, scoreAnswers } from "@/lib/exercises";

const items = Array.from({ length: 10 }, (_, index) => ({
  id: `word_${index + 1}`,
  english: `word${index + 1}`,
  chinese: `中文${index + 1}`,
  exampleSentence: index === 0 ? "I have a word1." : null
}));

describe("level exercises", () => {
  it("includes the correct answer in every choice exercise", () => {
    const exercises = buildLevelExercises(items);
    const choiceExercises = exercises.filter((exercise) => exercise.type === "choice");

    expect(choiceExercises.length).toBeGreaterThan(0);
    for (const exercise of choiceExercises) {
      expect(exercise.choices).toContain(exercise.answer);
    }
  });

  it("generates at least one exercise per vocabulary item", () => {
    expect(buildLevelExercises(items).length).toBeGreaterThanOrEqual(10);
  });

  it("uses example sentences for fill-blank exercises", () => {
    const exercises = buildLevelExercises(items);
    const fillBlank = exercises.find((exercise) => exercise.type === "fillBlank");

    expect(fillBlank?.prompt).toBe("I have a ____.");
    expect(fillBlank?.answer).toBe("word1");
  });

  it("passes when score is at least 80", () => {
    const exercises = buildLevelExercises(items).slice(0, 10);
    const answers = exercises.map((exercise, index) => ({
      exerciseId: exercise.id,
      answer: index < 8 ? exercise.answer : "wrong"
    }));

    expect(scoreAnswers(exercises, answers)).toEqual({
      correct: 8,
      total: 10,
      score: 80,
      passed: true
    });
  });
});
