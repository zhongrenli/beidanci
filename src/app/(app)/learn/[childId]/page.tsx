import Link from "next/link";
import { ArrowRight, BookOpen, Image as ImageIcon } from "lucide-react";
import { requireSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { getChildProgress } from "@/lib/learning";

export default async function ChildLearnPage({
  params
}: {
  params: Promise<{ childId: string }>;
}) {
  await requireSession();
  const { childId } = await params;
  const child = await prisma.childProfile.findUnique({
    where: { id: childId }
  });

  if (!child) {
    return <main className="p-6">没有找到这个孩子档案。</main>;
  }

  if (child.route === "TONGTONG") {
    return (
      <main className="mx-auto min-h-screen w-full max-w-4xl px-5 py-6 sm:py-10">
        <p className="text-sm font-bold text-leaf-700">曈曈的启蒙空间</p>
        <h1 className="mt-1 text-3xl font-bold text-ink">图片启蒙马上开始</h1>
        <Link
          className="mt-6 inline-flex h-12 items-center gap-2 rounded-lg bg-leaf-700 px-5 font-bold text-white"
          href={`/learn/${child.id}/tongtong`}
        >
          <ImageIcon aria-hidden="true" size={18} />
          进入图片启蒙
        </Link>
      </main>
    );
  }

  const [progress, themes, completedResults] = await Promise.all([
    getChildProgress(child.id),
    prisma.theme.findMany({
      where: { route: "YANGYANG" },
      include: {
        levels: {
          orderBy: { orderInTheme: "asc" },
          include: {
            items: true
          }
        }
      },
      orderBy: { sortOrder: "asc" }
    }),
    prisma.levelResult.findMany({
      where: {
        childId: child.id,
        passed: true
      },
      select: { levelId: true }
    })
  ]);
  const completedLevelIds = new Set(completedResults.map((result) => result.levelId));
  const allLevels = themes.flatMap((theme) => theme.levels.map((level) => ({ ...level, theme })));
  const nextLevel = allLevels.find((level) => !completedLevelIds.has(level.id)) ?? allLevels[0];

  return (
    <main className="mx-auto min-h-screen w-full max-w-5xl px-5 py-6 sm:py-10">
      <header className="mb-6">
        <p className="text-sm font-bold text-leaf-700">洋洋的词汇闯关</p>
        <h1 className="mt-1 text-3xl font-bold text-ink">今天先过一关</h1>
        <p className="mt-2 text-slate-600">一关 10 个词，状态好可以继续往下闯。</p>
      </header>

      <section className="mb-5 grid gap-3 sm:grid-cols-3">
        <Metric label="已过关" value={progress.completedLevels} />
        <Metric label="练习过的词" value={progress.learnedWords} />
        <Metric label="待复习" value={progress.reviewCount} />
      </section>

      {nextLevel ? (
        <Link
          className="mb-6 flex items-center justify-between gap-4 rounded-lg border border-leaf-100 bg-white p-5 shadow-soft transition hover:border-leaf-500"
          href={`/learn/${child.id}/levels/${nextLevel.id}`}
        >
          <div>
            <div className="flex items-center gap-2 text-sm font-bold text-leaf-700">
              <BookOpen aria-hidden="true" size={17} />
              推荐下一关
            </div>
            <h2 className="mt-2 text-2xl font-bold text-ink">{nextLevel.title}</h2>
            <p className="mt-1 text-sm text-slate-600">
              {nextLevel.theme.titleZh} · {nextLevel.items.length} 个词
            </p>
          </div>
          <ArrowRight aria-hidden="true" className="text-leaf-700" />
        </Link>
      ) : null}

      <div className="grid gap-4">
        {themes.map((theme) => (
          <section key={theme.id} className="rounded-lg border border-leaf-100 bg-white p-5">
            <h2 className="text-xl font-bold text-ink">
              {theme.titleZh} <span className="text-base text-slate-500">{theme.titleEn}</span>
            </h2>
            <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {theme.levels.map((level) => (
                <Link
                  key={level.id}
                  className="rounded-lg bg-leaf-50 px-4 py-3 font-bold text-slate-700 transition hover:bg-leaf-100"
                  href={`/learn/${child.id}/levels/${level.id}`}
                >
                  {completedLevelIds.has(level.id) ? "已完成 · " : ""}
                  {level.title}
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg border border-leaf-100 bg-white p-4 shadow-sm">
      <div className="text-2xl font-bold text-ink">{value}</div>
      <div className="mt-1 text-sm text-slate-600">{label}</div>
    </div>
  );
}
