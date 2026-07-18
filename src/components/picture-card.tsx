type PictureCardProps = {
  english: string;
  chinese: string;
  imagePath: string | null;
  selected?: boolean;
  onClick?: () => void;
};

const COLOR_MAP: Record<string, string> = {
  red: "bg-red-500",
  blue: "bg-blue-500",
  yellow: "bg-yellow-300",
  green: "bg-green-500",
  black: "bg-slate-900",
  white: "bg-white"
};

export function PictureCard({ english, chinese, imagePath, selected = false, onClick }: PictureCardProps) {
  return (
    <button
      className={`rounded-lg border p-3 text-left shadow-sm transition ${
        selected ? "border-leaf-500 bg-leaf-50" : "border-leaf-100 bg-white hover:border-leaf-500"
      }`}
      type="button"
      onClick={onClick}
    >
      <div className="grid aspect-square place-items-center rounded-lg border border-slate-100 bg-slate-50">
        {imagePath?.startsWith("/colors/") ? (
          <div className={`h-20 w-20 rounded-full border border-slate-200 ${COLOR_MAP[english] ?? "bg-leaf-100"}`} />
        ) : imagePath ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="h-full w-full rounded-lg object-cover" src={imagePath} alt={chinese} />
        ) : (
          <div className="grid h-24 w-24 place-items-center rounded-full bg-leaf-100 text-3xl font-bold text-leaf-700">
            {english.slice(0, 1).toUpperCase()}
          </div>
        )}
      </div>
      <div className="mt-3 text-xl font-bold text-ink">{english}</div>
      <div className="mt-1 text-sm font-semibold text-slate-600">{chinese}</div>
    </button>
  );
}
