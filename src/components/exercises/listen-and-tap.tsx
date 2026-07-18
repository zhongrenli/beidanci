"use client";

import { useState } from "react";
import { AudioButton } from "@/components/audio-button";
import { PictureCard } from "@/components/picture-card";
import type { PictureExercise } from "@/lib/picture-exercises";

type ListenAndTapProps = {
  exercise: PictureExercise;
  value: string;
  onChange: (itemId: string) => void;
};

export function ListenAndTap({ exercise, value, onChange }: ListenAndTapProps) {
  const [showHint, setShowHint] = useState(false);

  return (
    <section className="rounded-lg border border-leaf-100 bg-white p-4 shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-ink">听一听，点图片</h3>
          {showHint ? <p className="mt-1 text-sm text-slate-600">{exercise.promptAudioText}</p> : null}
        </div>
        <div className="flex gap-2">
          <AudioButton source={{ text: exercise.promptAudioText }} />
          <button
            className="h-10 rounded-lg bg-leaf-50 px-3 text-sm font-bold text-leaf-700"
            type="button"
            onClick={() => setShowHint((current) => !current)}
          >
            提示
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {exercise.choices.map((choice) => (
          <PictureCard
            key={choice.itemId}
            english={choice.english}
            chinese={choice.chinese}
            imagePath={choice.imagePath}
            selected={value === choice.itemId}
            onClick={() => onChange(choice.itemId)}
          />
        ))}
      </div>
    </section>
  );
}
