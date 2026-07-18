import type { ChildProgressSummary } from "@/lib/learning";

type ProgressSummaryProps = {
  name: string;
  progress: ChildProgressSummary;
};

export function ProgressSummary({ name, progress }: ProgressSummaryProps) {
  return (
    <section className="rounded-lg border border-leaf-100 bg-white p-5 shadow-soft">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-ink">{name}</h2>
          <p className="mt-1 text-sm text-slate-600">
            {progress.latestActivity ? `最近学习：${formatDate(progress.latestActivity)}` : "还没有学习记录"}
          </p>
        </div>
        <div className="rounded-lg bg-leaf-100 px-3 py-2 text-sm font-bold text-leaf-700">
          待复习 {progress.reviewCount}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
        <Metric label="已完成关卡" value={progress.completedLevels} />
        <Metric label="练习过的词" value={progress.learnedWords} />
        <Metric label="错词复习" value={progress.reviewCount} />
      </div>
    </section>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg bg-slate-50 p-4">
      <div className="text-2xl font-bold text-ink">{value}</div>
      <div className="mt-1 text-sm text-slate-600">{label}</div>
    </div>
  );
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("zh-CN", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(value));
}
