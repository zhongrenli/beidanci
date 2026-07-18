import { TongtongPractice } from "@/components/exercises/tongtong-practice";
import { requireSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { buildPictureExercises } from "@/lib/picture-exercises";

export default async function TongtongPage({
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

  const level = await prisma.level.findFirst({
    where: { route: "TONGTONG" },
    include: {
      theme: true,
      items: {
        orderBy: { english: "asc" }
      }
    },
    orderBy: [{ theme: { sortOrder: "asc" } }, { orderInTheme: "asc" }]
  });

  if (!level) {
    return <main className="p-6">还没有启蒙词库。</main>;
  }

  const exercises = buildPictureExercises(level.items);

  return (
    <main className="mx-auto min-h-screen w-full max-w-5xl px-5 py-6 sm:py-10">
      <header className="mb-6">
        <p className="text-sm font-bold text-leaf-700">曈曈的图片启蒙</p>
        <h1 className="mt-1 text-3xl font-bold text-ink">{level.theme.titleZh}</h1>
        <p className="mt-2 text-slate-600">听到英文后，点对应的图片就可以。</p>
      </header>

      <TongtongPractice childId={child.id} levelId={level.id} exercises={exercises} />
    </main>
  );
}
