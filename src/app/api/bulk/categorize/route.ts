import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  shortcutIds: z.array(z.string()).min(1),
  tags: z.array(z.string()).min(1),
  collectionId: z.string().optional()
});

// TODO: Replace with real database
let shortcutsDB = [
  { id: "sc-001", url: "https://icloud.com/shortcuts/a1b2", title: "Morning Routine", description: "Automates wake-up sequence", minIosVersion: 15, maxIosVersion: 17, status: "active" as const, lastVerifiedAt: "2024-01-15T10:00:00Z", httpStatusCode: 200, curatorId: "cur-001", tags: ["productivity", "automation"], sourceText: "Reddit r/shortcuts", createdAt: "2024-01-10T08:00:00Z", updatedAt: "2024-01-10T08:00:00Z" },
  { id: "sc-002", url: "https://icloud.com/shortcuts/c3d4", title: "Photo Backup Pro", description: "Incremental cloud backup", minIosVersion: 16, maxIosVersion: 18, status: "active" as const, lastVerifiedAt: "2024-01-14T12:00:00Z", httpStatusCode: 200, curatorId: "cur-001", tags: ["backup", "photos"], sourceText: "Discord #shortcuts", createdAt: "2024-01-11T09:00:00Z", updatedAt: "2024-01-11T09:00:00Z" },
  { id: "sc-003", url: "https://icloud.com/shortcuts/e5f6", title: "Dark Mode Toggle", description: "System appearance switcher", minIosVersion: 14, maxIosVersion: 17, status: "broken" as const, lastVerifiedAt: "2024-01-13T15:00:00Z", httpStatusCode: 404, curatorId: "cur-002", tags: ["utility", "ui"], sourceText: "Twitter thread", createdAt: "2024-01-12T10:00:00Z", updatedAt: "2024-01-12T10:00:00Z" }
];

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const parsed = schema.safeParse(body);
  
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input: shortcutIds and tags arrays required", code: "VALIDATION_ERROR" }, { status: 400 });
  }

  const { shortcutIds, tags, collectionId } = parsed.data;
  const targetIds = new Set(shortcutIds);
  const normalizedTags = tags.map(t => t.toLowerCase().trim()).filter(t => t.length > 0 && t.length <= 50);
  let updated = 0;
  const now = new Date().toISOString();

  // Real logic: Batch categorize with deduplication and alphabetical sorting
  shortcutsDB = shortcutsDB.map(shortcut => {
    if (!targetIds.has(shortcut.id)) return shortcut;
    const mergedTags = [...new Set([...shortcut.tags, ...normalizedTags])].sort((a, b) => a.localeCompare(b));
    updated++;
    return { ...shortcut, tags: mergedTags, updatedAt: now };
  });

  // TODO: Persist to database, update collection-shortcut junction table if collectionId provided
  if (collectionId) {
    // TODO: Validate collection exists and curator owns it before associating
  }

  return NextResponse.json({ updated });
}