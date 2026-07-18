"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import { ListenAndTap } from "@/components/exercises/listen-and-tap";
import type { PictureExercise } from "@/lib/picture-exercises";

type TongtongPracticeProps = {
  childId: string;
  levelId: string;
  exercises: PictureExercise[];
};

export function TongtongPractice({ childId, levelId, exercises }: TongtongPracticeProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [completed, setCompleted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function finish() {
    setIsSubmitting(true);
    const response = await fetch(`/api/levels/${levelId}/picture-attempts`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        childId,
        answers: exercises.map((exercise) => ({
          exerciseId: exercise.id,
          itemId: answers[exercise.id] ?? ""
        }))
      })
    });
    setIsSubmitting(false);
    setCompleted(response.ok);
  }

  return (
    <div className="space-y-4">
      {exercises.map((exercise) => (
        <ListenAndTap
          key={exercise.id}
          exercise={exercise}
          value={answers[exercise.id] ?? ""}
          onChange={(itemId) => setAnswers((current) => ({ ...current, [exercise.id]: itemId }))}
        />
      ))}

      <button
        className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-leaf-700 px-4 font-bold text-white disabled:cursor-not-allowed disabled:opacity-70"
        type="button"
        disabled={isSubmitting}
        onClick={finish}
      >
        完成小游戏
      </button>

      {completed ? (
        <div className="rounded-lg border border-leaf-100 bg-white p-4">
          <div className="flex items-center gap-2 text-xl font-bold text-ink">
            <Sparkles aria-hidden="true" className="text-leaf-700" />
            完成啦
          </div>
          <p className="mt-2 text-slate-600">曈曈已经完成这一组图片启蒙。</p>
        </div>
      ) : null}
    </div>
  );
}
