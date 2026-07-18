"use client";

import { Volume2 } from "lucide-react";
import { getAudioPath, type AudioSource } from "@/lib/audio";

type AudioButtonProps = {
  source: AudioSource;
  mode?: "normal" | "slow";
  label?: string;
};

export function AudioButton({ source, mode = "normal", label }: AudioButtonProps) {
  function play() {
    const audioPath = getAudioPath(source, mode);
    if (audioPath) {
      const audio = new Audio(audioPath);
      void audio.play();
      return;
    }

    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(source.text);
      utterance.lang = "en-US";
      utterance.rate = mode === "slow" ? 0.78 : 0.95;
      utterance.pitch = 1;
      const voices = window.speechSynthesis.getVoices();
      const preferredVoice =
        voices.find((voice) => voice.lang.toLowerCase().startsWith("en-us") && /samantha/i.test(voice.name)) ??
        voices.find((voice) => voice.lang.toLowerCase().startsWith("en-us")) ??
        voices.find((voice) => voice.lang.toLowerCase().startsWith("en"));
      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }
      window.speechSynthesis.speak(utterance);
    }
  }

  return (
    <button
      className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-leaf-100 bg-white px-3 text-sm font-bold text-leaf-700 shadow-sm transition hover:border-leaf-500"
      type="button"
      onClick={play}
    >
      <Volume2 aria-hidden="true" size={17} />
      {label ?? (mode === "slow" ? "慢速" : "发音")}
    </button>
  );
}
