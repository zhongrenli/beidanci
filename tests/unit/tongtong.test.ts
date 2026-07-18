import { describe, expect, it } from "vitest";
import { buildPictureExercises } from "@/lib/picture-exercises";

const items = [
  { id: "cat", english: "cat", chinese: "猫", imagePath: null },
  { id: "dog", english: "dog", chinese: "狗", imagePath: null },
  { id: "bird", english: "bird", chinese: "鸟", imagePath: null },
  { id: "fish", english: "fish", chinese: "鱼", imagePath: null },
  { id: "rabbit", english: "rabbit", chinese: "兔子", imagePath: null },
  { id: "duck", english: "duck", chinese: "鸭子", imagePath: null }
];

describe("Tongtong picture exercises", () => {
  it("creates two to three choices for each exercise", () => {
    const exercises = buildPictureExercises(items);

    for (const exercise of exercises) {
      expect(exercise.choices.length).toBeGreaterThanOrEqual(2);
      expect(exercise.choices.length).toBeLessThanOrEqual(3);
    }
  });

  it("includes the correct picture choice", () => {
    const exercises = buildPictureExercises(items);

    for (const exercise of exercises) {
      expect(exercise.choices.map((choice) => choice.itemId)).toContain(exercise.correctItemId);
    }
  });

  it("does not create spelling exercises", () => {
    const exercises = buildPictureExercises(items);

    expect(exercises.every((exercise) => exercise.type === "listen-and-tap")).toBe(true);
  });
});
