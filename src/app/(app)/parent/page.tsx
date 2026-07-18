import Link from "next/link";
import { ProgressSummary } from "@/components/progress-summary";
import { requireSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { getChildProgress } from "@/lib/learning";

export default async function ParentDashboardPage() {
  await requireSession();

  const children = await prisma.childProfile.findMany({
    orderBy: [{ route: "asc" }, { createdAt: "asc" }]
  });
  const progress = await Promise.all(children.map((child) => getChildProgress(child.id)));
  const progressByChildId = new Map(progress.map((item) => [item.childId, item]));
  const wrongWords = await prisma.reviewItem.findMany({
    where: {
      mastered: false,
      child: {
        route: "YANGYANG"
      }
    },
    include: {
      vocabularyItem: true,
      child: true
    },
    orderBy: [{ mistakes: "desc" }, { updatedAt: "desc" }],
    take: 8
  });

  return (
    <main className="mx-auto min-h-screen w-full max-w-6xl px-5 py-6 sm:py-10">
      <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-bold text-leaf-700">家长后台</p>
          <h1 className="mt-1 text-3xl font-bold text-ink">学习进度</h1>
        </div>
        <nav className="flex gap-3 text-sm font-bold text-leaf-700">
          <Link href="/profiles">孩子入口</Link>
          <Link href="/settings/children">孩子设置</Link>
        </nav>
      </header>

      <div className="grid gap-4 lg:grid-cols-2">
        {children.map((child) => (
          <ProgressSummary
            key={child.id}
            name={child.name}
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

      <section className="mt-6 rounded-lg border border-leaf-100 bg-white p-5 shadow-soft">
        <h2 className="text-xl font-bold text-ink">洋洋错词预览</h2>
        {wrongWords.length > 0 ? (
          <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {wrongWords.map((item) => (
              <div key={item.id} className="rounded-lg bg-slate-50 p-3">
                <div className="font-bold text-ink">{item.vocabularyItem.english}</div>
                <div className="mt-1 text-sm text-slate-600">{item.vocabularyItem.chinese}</div>
                <div className="mt-2 text-xs font-semibold text-red-700">错 {item.mistakes} 次</div>
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-3 text-sm text-slate-600">还没有错词记录，等洋洋开始闯关后这里会自动出现。</p>
        )}
      </section>
    </main>
  );
}
