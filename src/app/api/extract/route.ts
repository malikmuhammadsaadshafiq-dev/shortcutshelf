import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  text: z.string().min(1, "Text required"),
  source: z.enum(["reddit", "raw"]).optional(),
});

const ICLOUD_SHORTCUT_REGEX = /https?:\/\/(?:www\.)?icloud\.com\/shortcuts\/[a-zA-Z0-9\-]+/gi;
const MARKDOWN_LINK_REGEX = /\[([^\]]+)\]\((https?:\/\/(?:www\.)?icloud\.com\/shortcuts\/[a-zA-Z0-9\-]+)\)/gi;

export async function POST(req: NextRequest) {
  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input", code: "VALIDATION_ERROR" }, { status: 400 });
  }

  const { text, source } = parsed.data;
  const shortcuts: { url: string; title?: string; extractedAt: string }[] = [];
  const seen = new Set<string>();
  const now = new Date().toISOString();

  if (source === "reddit") {
    let mdMatch;
    while ((mdMatch = MARKDOWN_LINK_REGEX.exec(text)) !== null) {
      const [, title, url] = mdMatch;
      if (!seen.has(url)) {
        seen.add(url);
        shortcuts.push({ url, title: title.trim() || undefined, extractedAt: now });
      }
    }
  }

  const rawUrls = text.match(ICLOUD_SHORTCUT_REGEX) || [];
  for (const url of rawUrls) {
    if (!seen.has(url)) {
      seen.add(url);
      let title: string | undefined;
      if (source === "reddit") {
        const esc = url.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const tMatch = text.match(new RegExp(`\\[([^\\]]+)\\]\\(${esc}\\)`));
        if (tMatch) title = tMatch[1].trim();
      }
      shortcuts.push({ url, title, extractedAt: now });
    }
  }

  return NextResponse.json({ shortcuts });
}