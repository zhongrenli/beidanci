import Link from "next/link";
import { Settings } from "lucide-react";
import { ProfileCard } from "@/components/profile-card";
import { getChildProgress } from "@/lib/learning";
import { prisma } from "@/lib/db";
import { requireSession } from "@/lib/auth";

export default async function ProfilesPage() {
  await requireSession();

  const children = await prisma.childProfile.findMany({
    orderBy: [{ route: "asc" }, { createdAt: "asc" }]
  });
  const progress = await Promise.all(children.map((child) => getChildProgress(child.id)));
  const progressByChildId = new Map(progress.map((item) => [item.childId, item]));

  return (
    <main className="mx-auto min-h-screen w-full max-w-5xl px-5 py-6 sm:py-10">
      <header className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-bold text-leaf-700">选择学习空间</p>
          <h1 className="mt-1 text-3xl font-bold text-ink">今天谁来闯关？</h1>
        </div>
        <Link
          className="grid h-11 w-11 place-items-center rounded-lg border border-leaf-100 bg-white text-slate-700 shadow-sm transition hover:border-leaf-500 hover:text-leaf-700"
          href="/settings/children"
          aria-label="孩子设置"
        >
          <Settings aria-hidden="true" size={20} />
        </Link>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        {children.map((child) => (
          <ProfileCard
            key={child.id}
            child={child}
            progress={
              progressByChildId.get(child.id) ?? {
                childId: child.id,
                completedLevels: 0,
                learnedWords: 0,
                reviewCount: 0,
                latestActivity: null
              }
            }
          />
        ))}
      </div>

      <div className="mt-6">
        <Link className="font-bold text-leaf-700" href="/parent">
          查看家长后台
        </Link>
      </div>
    </main>
  );
}
