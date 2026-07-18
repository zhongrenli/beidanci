import { AudioButton } from "@/components/audio-button";

type WordCardProps = {
  item: {
    english: string;
    chinese: string;
    phonetic: string | null;
    partOfSpeech: string | null;
    exampleSentence: string | null;
    audioAsset?: {
      normalPath: string | null;
      slowPath: string | null;
    } | null;
  };
};

export function WordCard({ item }: WordCardProps) {
  return (
    <article className="rounded-lg border border-leaf-100 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-2xl font-bold text-ink">{item.english}</h3>
          <p className="mt-1 text-lg font-semibold text-slate-700">{item.chinese}</p>
          <p className="mt-1 text-sm text-slate-500">
            {[item.phonetic, item.partOfSpeech].filter(Boolean).join(" ")}
          </p>
        </div>
        <div className="flex shrink-0 flex-col gap-2">
          <AudioButton
            source={{
              text: item.english,
              normalPath: item.audioAsset?.normalPath,
              slowPath: item.audioAsset?.slowPath
            }}
          />
          <AudioButton
            mode="slow"
            source={{
              text: item.english,
              normalPath: item.audioAsset?.normalPath,
              slowPath: item.audioAsset?.slowPath
            }}
          />
        </div>
      </div>
      {item.exampleSentence ? (
        <p className="mt-4 rounded-lg bg-leaf-50 px-3 py-2 text-sm font-semibold text-slate-700">
          {item.exampleSentence}
        </p>
      ) : null}
    </article>
  );
}
