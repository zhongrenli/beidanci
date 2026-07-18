export type ExerciseItem = {
  id: string;
  english: string;
  chinese: string;
  exampleSentence?: string | null;
};

export type Exercise = {
  id: string;
  type: "choice" | "fillBlank";
  exerciseType: "english-to-chinese" | "chinese-to-english" | "listen-choice" | "sentence-fill";
  prompt: string;
  answer: string;
  choices?: string[];
  vocabularyItemId: string;
};

export type Answer = {
  exerciseId: string;
  answer: string;
};

export type ScoreResult = {
  correct: number;
  total: number;
  score: number;
  passed: boolean;
};

export function buildLevelExercises(items: ExerciseItem[]): Exercise[] {
  return items.flatMap((item, index) => {
    const exercises: Exercise[] = [
      {
        id: `${item.id}:english-to-chinese`,
        type: "choice",
        exerciseType: "english-to-chinese",
        prompt: item.english,
        answer: item.chinese,
        choices: buildChoices(
          item.chinese,
          items.map((choice) => choice.chinese),
          index
        ),
        vocabularyItemId: item.id
      },
      {
        id: `${item.id}:chinese-to-english`,
        type: "choice",
        exerciseType: "chinese-to-english",
        prompt: item.chinese,
        answer: item.english,
        choices: buildChoices(
          item.english,
          items.map((choice) => choice.english),
          index
        ),
        vocabularyItemId: item.id
      },
      {
        id: `${item.id}:listen-choice`,
        type: "choice",
        exerciseType: "listen-choice",
        prompt: `听发音，选择正确单词：${item.english}`,
        answer: item.english,
        choices: buildChoices(
          item.english,
          items.map((choice) => choice.english),
          index + 1
        ),
        vocabularyItemId: item.id
      }
    ];

    if (item.exampleSentence?.includes(item.english)) {
      exercises.push({
        id: `${item.id}:sentence-fill`,
        type: "fillBlank",
        exerciseType: "sentence-fill",
        prompt: item.exampleSentence.replace(item.english, "____"),
        answer: item.english,
        vocabularyItemId: item.id
      });
    }

    return exercises;
  });
}

export function scoreAnswers(exercises: Exercise[], answers: Answer[]): ScoreResult {
  const exerciseById = new Map(exercises.map((exercise) => [exercise.id, exercise]));
  const total = answers.length;
  const correct = answers.filter((answer) => {
    const exercise = exerciseById.get(answer.exerciseId);
    return exercise ? normalize(answer.answer) === normalize(exercise.answer) : false;
  }).length;
  const score = total > 0 ? Math.round((correct / total) * 100) : 0;

  return {
    correct,
    total,
    score,
    passed: score >= 80
  };
}

function buildChoices(answer: string, allValues: string[], offset: number): string[] {
  const distractors = allValues.filter((value) => value !== answer);
  const rotated = [...distractors.slice(offset), ...distractors.slice(0, offset)];
  return shuffleDeterministically([answer, ...rotated.slice(0, 3)]);
}

function shuffleDeterministically(values: string[]): string[] {
  return [...values].sort((a, b) => scoreString(a) - scoreString(b));
}

function scoreString(value: string): number {
  return Array.from(value).reduce((total, char) => total + char.charCodeAt(0), 0);
}

function normalize(value: string): string {
  return value.trim().toLowerCase();
}
