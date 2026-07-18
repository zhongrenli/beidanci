export type PictureExerciseItem = {
  id: string;
  english: string;
  chinese: string;
  imagePath: string | null;
};

export type PictureExercise = {
  id: string;
  type: "listen-and-tap";
  promptAudioText: string;
  correctItemId: string;
  choices: Array<{
    itemId: string;
    english: string;
    chinese: string;
    imagePath: string | null;
  }>;
};

export function buildPictureExercises(items: PictureExerciseItem[]): PictureExercise[] {
  return items.map((item, index) => ({
    id: `${item.id}:listen-and-tap`,
    type: "listen-and-tap",
    promptAudioText: item.english,
    correctItemId: item.id,
    choices: buildPictureChoices(item, items, index)
  }));
}

function buildPictureChoices(
  answer: PictureExerciseItem,
  items: PictureExerciseItem[],
  offset: number
): PictureExercise["choices"] {
  const distractors = items.filter((item) => item.id !== answer.id);
  const rotated = [...distractors.slice(offset), ...distractors.slice(0, offset)];
  return [answer, ...rotated.slice(0, 2)]
    .sort((a, b) => a.english.localeCompare(b.english))
    .map((item) => ({
      itemId: item.id,
      english: item.english,
      chinese: item.chinese,
      imagePath: item.imagePath
    }));
}
