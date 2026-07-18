import Link from "next/link";
import { LevelPractice } from "@/components/exercises/level-practice";
import { WordCard } from "@/components/word-card";
import { requireSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { buildLevelExercises } from "@/lib/exercises";

export default async function LevelPage({
  params
}: {
  params: Promise<{ childId: string; levelId: string }>;
}) {
  await requireSession();
  const { childId, levelId } = await params;
  const [child, level] = await Promise.all([
    prisma.childProfile.findUnique({
      where: { id: childId }
    }),
    prisma.level.findUnique({
      where: { id: levelId },
      include: {
        theme: true,
        items: {
          include: { audioAsset: true },
          orderBy: { english: "asc" }
        }
      }
    })
  ]);

  if (!child || !level) {
    return <main className="p-6">没有找到这个关卡。</main>;
  }

  const exercises = buildLevelExercises(level.items);

  return (
    <main className="mx-auto min-h-screen w-full max-w-5xl px-5 py-6 sm:py-10">
      <header className="mb-6">
        <Link className="text-sm font-bold text-leaf-700" href={`/learn/${child.id}`}>
          返回关卡列表
        </Link>
        <h1 className="mt-2 text-3xl font-bold text-ink">{level.title}</h1>
        <p className="mt-2 text-slate-600">
          {level.theme.titleZh} · 先听发音，再做 10 题过关。
        </p>
      </header>

      <section className="mb-8">
        <h2 className="mb-3 text-xl font-bold text-ink">认识 10 个词</h2>
        <div className="grid gap-3 md:grid-cols-2">
          {level.items.map((item) => (
            <WordCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-xl font-bold text-ink">过关测试</h2>
        <LevelPractice childId={child.id} levelId={level.id} exercises={exercises} />
      </section>
    </main>
  );
}
