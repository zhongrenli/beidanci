import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { requireSession } from "@/lib/auth";
import { prisma } from "@/lib/db";

const MAX_AVATAR_SIZE = 2 * 1024 * 1024;
const ALLOWED_TYPES = new Map([
  ["image/jpeg", "jpg"],
  ["image/png", "png"],
  ["image/webp", "webp"]
]);

export async function POST(
  request: Request,
  context: {
    params: Promise<{ childId: string }>;
  }
) {
  await requireSession();
  const { childId } = await context.params;
  const formData = await request.formData();
  const avatar = formData.get("avatar");

  if (!(avatar instanceof File)) {
    return NextResponse.json({ ok: false, error: "请上传图片文件。" }, { status: 400 });
  }

  const extension = ALLOWED_TYPES.get(avatar.type);
  if (!extension) {
    return NextResponse.json({ ok: false, error: "只支持 JPG、PNG 或 WebP 图片。" }, { status: 400 });
  }

  if (avatar.size > MAX_AVATAR_SIZE) {
    return NextResponse.json({ ok: false, error: "图片不能超过 2 MB。" }, { status: 400 });
  }

  const uploadDir = process.env.UPLOAD_DIR ?? "./uploads";
  const avatarDir = path.join(uploadDir, "avatars");
  await mkdir(avatarDir, { recursive: true });

  const fileName = `${childId}.${extension}`;
  const filePath = path.join(avatarDir, fileName);
  const bytes = Buffer.from(await avatar.arrayBuffer());
  await writeFile(filePath, bytes);

  await prisma.childProfile.update({
    where: { id: childId },
    data: {
      avatarPath: `/uploads/avatars/${fileName}`
    }
  });

  return NextResponse.redirect(new URL("/settings/children", request.url), 303);
}
