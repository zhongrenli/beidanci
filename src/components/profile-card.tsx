import Link from "next/link";
import { ArrowRight, Baby, GraduationCap } from "lucide-react";
import type { ChildProgressSummary } from "@/lib/learning";

type ProfileCardProps = {
  child: {
    id: string;
    name: string;
    route: "YANGYANG" | "TONGTONG";
    avatarPath: string | null;
  };
  progress: ChildProgressSummary;
};

export function ProfileCard({ child, progress }: ProfileCardProps) {
  const isYangyang = child.route === "YANGYANG";
  const routeLabel = isYangyang ? "准五年级词汇闯关" : "幼儿园图片启蒙";
  const Icon = isYangyang ? GraduationCap : Baby;

  return (
    <Link
      className="group block rounded-lg border border-leaf-100 bg-white p-5 shadow-soft transition hover:-translate-y-0.5 hover:border-leaf-500"
      href={`/learn/${child.id}`}
    >
      <div className="flex items-center gap-4">
        <Avatar name={child.name} avatarPath={child.avatarPath} />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 text-sm font-semibold text-leaf-700">
            <Icon aria-hidden="true" size={17} />
            <span>{routeLabel}</span>
          </div>
          <h2 className="mt-1 truncate text-2xl font-bold text-ink">{child.name}</h2>
        </div>
        <ArrowRight
          aria-hidden="true"
          className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-leaf-700"
          size={22}
        />
      </div>

      <div className="mt-5 grid grid-cols-3 gap-2 text-center">
        <Metric label="已过关" value={progress.completedLevels} />
        <Metric label="已练词" value={progress.learnedWords} />
        <Metric label="待复习" value={progress.reviewCount} />
      </div>
    </Link>
  );
}

function Avatar({ name, avatarPath }: { name: string; avatarPath: string | null }) {
  if (avatarPath) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img className="h-16 w-16 rounded-lg object-cover" src={avatarPath} alt={`${name}头像`} />
    );
  }

  return (
    <div className="grid h-16 w-16 place-items-center rounded-lg bg-leaf-100 text-xl font-bold text-leaf-700">
      {name.slice(0, 1)}
    </div>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg bg-leaf-50 px-2 py-3">
      <div className="text-xl font-bold text-ink">{value}</div>
      <div className="mt-1 text-xs font-semibold text-slate-600">{label}</div>
    </div>
  );
}
