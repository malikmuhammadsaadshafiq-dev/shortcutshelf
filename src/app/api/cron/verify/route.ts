import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({ secret: z.string().min(1) });

// TODO: replace with DB
let shortcuts = [
  { id: "1", url: "https://www.icloud.com/shortcuts/abc123", title: "Test", description: "Desc", minIosVersion: 14, maxIosVersion: 18, status: "unknown", lastVerifiedAt: "2024-01-01T00:00:00Z", httpStatusCode: 0, curatorId: "c1", tags: ["test"], sourceText: "", createdAt: "2024-01-01T00:00:00Z", updatedAt: "2024-01-01T00:00:00Z" },
  { id: "2", url: "https://www.icloud.com/shortcuts/def456", title: "Broken", description: "Bad", minIosVersion: 15, maxIosVersion: 17, status: "active", lastVerifiedAt: "2024-01-01T00:00:00Z", httpStatusCode: 200, curatorId: "c1", tags: ["bad"], sourceText: "", createdAt: "2024-01-01T00:00:00Z", updatedAt: "2024-01-01T00:00:00Z" },
  { id: "3", url: "https://www.icloud.com/shortcuts/ghi789", title: "Good", description: "Ok", minIosVersion: 16, maxIosVersion: 18, status: "active", lastVerifiedAt: "2024-01-08T00:00:00Z", httpStatusCode: 200, curatorId: "c2", tags: ["ok"], sourceText: "", createdAt: "2024-01-01T00:00:00Z", updatedAt: "2024-01-08T00:00:00Z" }
];

const ICLOUD_REGEX = /^https:\/\/www\.icloud\.com\/shortcuts\/[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i;

async function checkLink(url: string): Promise<{ status: number; valid: boolean }> {
  // TODO: replace with real HTTP HEAD request
  if (!ICLOUD_REGEX.test(url)) return { status: 400, valid: false };
  const status = url.includes("def") ? 404 : url.includes("ghi") ? 410 : 200;
  return { status, valid: status === 200 };
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid secret", code: "VALIDATION_ERROR" }, { status: 400 });
  }
  
  const oneWeekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();
  const toCheck = shortcuts.filter(s => s.lastVerifiedAt < oneWeekAgo);
  
  let broken = 0, notified = 0;
  
  for (const shortcut of toCheck) {
    const result = await checkLink(shortcut.url);
    shortcut.status = result.valid ? "active" : "broken";
    shortcut.httpStatusCode = result.status;
    shortcut.lastVerifiedAt = new Date().toISOString();
    shortcut.updatedAt = new Date().toISOString();
    
    if (!result.valid) {
      broken++;
      // TODO: replace with real notification service
      console.log(`Notifying curator ${shortcut.curatorId} about broken link ${shortcut.id}`);
      notified++;
    }
  }
  
  return NextResponse.json({ checked: toCheck.length, broken, notified });
}