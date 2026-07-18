"use client";

import { useMemo, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { FillBlank } from "@/components/exercises/fill-blank";
import { MultipleChoice } from "@/components/exercises/multiple-choice";
import type { Exercise } from "@/lib/exercises";

type LevelPracticeProps = {
  childId: string;
  levelId: string;
  exercises: Exercise[];
};

type Result = {
  score: number;
  passed: boolean;
};

export function LevelPractice({ childId, levelId, exercises }: LevelPracticeProps) {
  const testExercises = useMemo(() => exercises.slice(0, 10), [exercises]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<Result | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function submit() {
    setIsSubmitting(true);
    const response = await fetch(`/api/levels/${levelId}/attempts`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        childId,
        answers: testExercises.map((exercise) => ({
          exerciseId: exercise.id,
          answer: answers[exercise.id] ?? ""
        }))
      })
    });
    setIsSubmitting(false);

    if (response.ok) {
      setResult(await response.json());
    }
  }

  return (
    <section className="space-y-4">
      {testExercises.map((exercise, index) =>
        exercise.type === "choice" ? (
          <MultipleChoice
            key={exercise.id}
            name={`exercise-${index}`}
            prompt={`${index + 1}. ${exercise.prompt}`}
            choices={exercise.choices ?? []}
            value={answers[exercise.id] ?? ""}
            onChange={(value) => setAnswers((current) => ({ ...current, [exercise.id]: value }))}
          />
        ) : (
          <FillBlank
            key={exercise.id}
            prompt={`${index + 1}. ${exercise.prompt}`}
            value={answers[exercise.id] ?? ""}
            onChange={(value) => setAnswers((current) => ({ ...current, [exercise.id]: value }))}
          />
        )
      )}

      <button
        className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-leaf-700 px-4 font-bold text-white disabled:cursor-not-allowed disabled:opacity-70"
        type="button"
        disabled={isSubmitting}
        onClick={submit}
      >
        提交过关
      </button>

      {result ? (
        <div className="rounded-lg border border-leaf-100 bg-white p-4">
          <div className="flex items-center gap-2 text-xl font-bold text-ink">
            <CheckCircle2 aria-hidden="true" className="text-leaf-700" />
            {result.passed ? "闯关成功" : "继续加油"}
          </div>
          <p className="mt-2 text-slate-600">本次得分 {result.score} 分，80 分即可过关。</p>
        </div>
      ) : null}
    </section>
  );
}
