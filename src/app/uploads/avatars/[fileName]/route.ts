import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

const CONTENT_TYPES: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp"
};

export async function GET(
  _request: Request,
  context: {
    params: Promise<{ fileName: string }>;
  }
) {
  const { fileName } = await context.params;
  const safeName = path.basename(fileName);
  const extension = path.extname(safeName).toLowerCase();
  const contentType = CONTENT_TYPES[extension];

  if (!contentType) {
    return NextResponse.json({ ok: false }, { status: 404 });
  }

  const uploadDir = process.env.UPLOAD_DIR ?? "./uploads";
  const filePath = path.join(uploadDir, "avatars", safeName);

  try {
    const file = await readFile(filePath);
    return new NextResponse(file, {
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=3600"
      }
    });
  } catch {
    return NextResponse.json({ ok: false }, { status: 404 });
  }
}
