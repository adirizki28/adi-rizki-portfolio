import { NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";

export interface CvFileInfo {
  name: string;
  url: string;
  sizeBytes: number;
  updatedAt: string;
  localeHint: "id" | "en" | "other";
}

function detectLocale(fileName: string): "id" | "en" | "other" {
  const lower = fileName.toLowerCase();
  if (lower.includes("_en") || lower.includes("-en") || lower.includes("english")) {
    return "en";
  }
  if (lower.includes("_id") || lower.includes("-id") || lower.includes("indo")) {
    return "id";
  }
  return "other";
}

export async function GET() {
  try {
    const cvDir = path.join(process.cwd(), "public", "cv");
    if (!fs.existsSync(cvDir)) {
      return NextResponse.json({ files: [] as CvFileInfo[] });
    }

    const entries = fs
      .readdirSync(cvDir)
      .filter((name) => name.toLowerCase().endsWith(".pdf"));

    const files: CvFileInfo[] = entries.map((name) => {
      const stat = fs.statSync(path.join(cvDir, name));
      return {
        name,
        url: `/cv/${encodeURIComponent(name)}`,
        sizeBytes: stat.size,
        updatedAt: stat.mtime.toISOString(),
        localeHint: detectLocale(name),
      };
    });

    return NextResponse.json({ files });
  } catch (err) {
    console.error("Read public/cv error:", err);
    return NextResponse.json({ files: [] as CvFileInfo[] }, { status: 500 });
  }
}
