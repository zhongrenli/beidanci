export type AudioSource = {
  normalPath?: string | null;
  slowPath?: string | null;
  text: string;
};

export function getAudioPath(source: AudioSource, mode: "normal" | "slow"): string | null {
  if (mode === "slow") {
    return source.slowPath ?? source.normalPath ?? null;
  }

  return source.normalPath ?? null;
}
