"use client";

type FillBlankProps = {
  prompt: string;
  value: string;
  onChange: (value: string) => void;
};

export function FillBlank({ prompt, value, onChange }: FillBlankProps) {
  return (
    <label className="block rounded-lg border border-leaf-100 bg-white p-4">
      <span className="text-base font-bold text-ink">{prompt}</span>
      <input
        className="mt-3 h-12 w-full rounded-lg border border-slate-300 px-3 outline-none transition focus:border-leaf-500 focus:ring-4 focus:ring-leaf-100"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="填入英文单词"
      />
    </label>
  );
}
