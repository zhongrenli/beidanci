"use client";

type MultipleChoiceProps = {
  name: string;
  prompt: string;
  choices: string[];
  value: string;
  onChange: (value: string) => void;
};

export function MultipleChoice({ name, prompt, choices, value, onChange }: MultipleChoiceProps) {
  return (
    <fieldset className="rounded-lg border border-leaf-100 bg-white p-4">
      <legend className="px-1 text-base font-bold text-ink">{prompt}</legend>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {choices.map((choice) => (
          <label
            key={`${name}-${choice}`}
            className="flex min-h-12 items-center gap-3 rounded-lg border border-slate-200 px-3 py-2 font-semibold text-slate-700 has-[:checked]:border-leaf-500 has-[:checked]:bg-leaf-50"
          >
            <input
              className="h-4 w-4 accent-leaf-700"
              type="radio"
              name={name}
              value={choice}
              checked={value === choice}
              onChange={() => onChange(choice)}
            />
            <span>{choice}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
