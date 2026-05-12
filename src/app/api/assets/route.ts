import { promises as fs } from "fs";
import path from "path";
import { NextResponse } from "next/server";

const contentTypeByExt: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif"
};

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const name = searchParams.get("name");

  if (!name || name.includes("..") || name.includes("/") || name.includes("\\")) {
    return NextResponse.json({ error: "Invalid asset name" }, { status: 400 });
  }

  try {
    const filePath = path.join(process.cwd(), "site files", name);
    const ext = path.extname(filePath).toLowerCase();
    const contentType = contentTypeByExt[ext];
    if (!contentType) {
      return NextResponse.json({ error: "Unsupported asset type" }, { status: 400 });
    }

    const file = await fs.readFile(filePath);
    return new NextResponse(file, {
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=86400"
      }
    });
  } catch {
    return NextResponse.json({ error: "Asset not found" }, { status: 404 });
  }
}
