import { requireSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";

export default async function ChildrenSettingsPage() {
  await requireSession();
  const children = await prisma.childProfile.findMany({
    orderBy: [{ route: "asc" }, { createdAt: "asc" }]
  });

  return (
    <main className="mx-auto min-h-screen w-full max-w-4xl px-5 py-6 sm:py-10">
      <header className="mb-6">
        <p className="text-sm font-bold text-leaf-700">孩子设置</p>
        <h1 className="mt-1 text-3xl font-bold text-ink">头像和昵称</h1>
      </header>

      <div className="grid gap-4">
        {children.map((child) => (
          <section key={child.id} className="rounded-lg border border-leaf-100 bg-white p-5 shadow-soft">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="grid h-20 w-20 place-items-center rounded-lg bg-leaf-100 text-2xl font-bold text-leaf-700">
                {child.avatarPath ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img className="h-20 w-20 rounded-lg object-cover" src={child.avatarPath} alt={`${child.name}头像`} />
                ) : (
                  child.name.slice(0, 1)
                )}
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-bold text-ink">{child.name}</h2>
                <p className="mt-1 text-sm text-slate-600">
                  {child.route === "YANGYANG" ? "准五年级词汇闯关路线" : "幼儿园图片启蒙路线"}
                </p>
              </div>
            </div>

            <form
              className="mt-5 grid gap-3 sm:grid-cols-[1fr_auto]"
              action={updateChildName}
            >
              <input type="hidden" name="childId" value={child.id} />
              <input
                className="h-11 rounded-lg border border-slate-300 bg-white px-3 outline-none transition focus:border-leaf-500 focus:ring-4 focus:ring-leaf-100"
                type="text"
                name="name"
                defaultValue={child.name}
                maxLength={20}
              />
              <button className="h-11 rounded-lg bg-slate-900 px-5 font-bold text-white" type="submit">
                保存昵称
              </button>
            </form>

            <form
              className="mt-3 grid gap-3 sm:grid-cols-[1fr_auto]"
              action={`/api/children/${child.id}/avatar`}
              method="post"
              encType="multipart/form-data"
            >
              <input
                className="block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                type="file"
                name="avatar"
                accept="image/png,image/jpeg,image/webp"
              />
              <button className="h-11 rounded-lg bg-leaf-700 px-5 font-bold text-white" type="submit">
                上传头像
              </button>
            </form>
          </section>
        ))}
      </div>
    </main>
  );
}

async function updateChildName(formData: FormData) {
  "use server";

  await requireSession();
  const childId = String(formData.get("childId") ?? "");
  const name = String(formData.get("name") ?? "").trim();

  if (!childId || name.length < 1 || name.length > 20) {
    return;
  }

  await prisma.childProfile.update({
    where: { id: childId },
    data: { name }
  });

  revalidatePath("/settings/children");
  revalidatePath("/profiles");
  revalidatePath("/parent");
}
