import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

// Mock in-memory DB (TODO: replace with real database)
const shortcutsDB = [
  { id: 'sc-001', url: 'https://icloud.com/shortcuts/abc123', title: 'Photo Resize Pro', description: 'Batch resize images', minIosVersion: 15, maxIosVersion: 18, status: 'active' as const, lastVerifiedAt: '2024-01-15T10:00:00Z', httpStatusCode: 200, curatorId: 'cur-001', tags: ['photography', 'utility'], sourceText: 'Reddit r/shortcuts', createdAt: '2024-01-15T10:00:00Z', updatedAt: '2024-01-15T10:00:00Z' },
  { id: 'sc-002', url: 'https://icloud.com/shortcuts/def456', title: 'PDF Merger', description: 'Combine PDFs', minIosVersion: 16, maxIosVersion: 18, status: 'active' as const, lastVerifiedAt: '2024-02-20T14:30:00Z', httpStatusCode: 200, curatorId: 'cur-002', tags: ['productivity'], sourceText: 'Twitter thread', createdAt: '2024-02-20T14:30:00Z', updatedAt: '2024-02-20T14:30:00Z' },
  { id: 'sc-003', url: 'https://icloud.com/shortcuts/ghi789', title: 'Legacy Automation', description: 'Old iOS 14 shortcut', minIosVersion: 14, maxIosVersion: 16, status: 'broken' as const, lastVerifiedAt: '2024-03-10T09:15:00Z', httpStatusCode: 404, curatorId: 'cur-001', tags: ['automation', 'legacy'], sourceText: 'Forum post', createdAt: '2024-03-10T09:15:00Z', updatedAt: '2024-03-10T09:15:00Z' }
];

const updateSchema = z.object({
  title: z.string().min(1).max(200).optional(),
  minIosVersion: z.number().int().min(14).max(18).optional(),
  maxIosVersion: z.number().int().min(14).max(18).optional(),
  tags: z.array(z.string().min(1).max(50)).max(10).optional()
}).refine(data => !data.minIosVersion || !data.maxIosVersion || data.minIosVersion <= data.maxIosVersion, {
  message: "minIosVersion must be less than or equal to maxIosVersion",
  path: ["minIosVersion"]
});

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  // Auth check (TODO: replace with real JWT verification)
  const authHeader = request.headers.get('authorization');
  if (!authHeader?.startsWith('Bearer ')) {
    return NextResponse.json({ error: 'Unauthorized', code: 'AUTH_REQUIRED' }, { status: 401 });
  }

  const idx = shortcutsDB.findIndex(s => s.id === params.id);
  if (idx === -1) return NextResponse.json({ error: 'Shortcut not found', code: 'NOT_FOUND' }, { status: 404 });

  const body = await request.json().catch(() => null);
  if (!body) return NextResponse.json({ error: 'Invalid JSON body', code: 'PARSE_ERROR' }, { status: 400 });

  const parsed = updateSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.errors[0].message, code: 'VALIDATION_ERROR' }, { status: 400 });

  const shortcut = shortcutsDB[idx];
  const data = parsed.data;

  // Real logic: Apply updates with text processing and validation
  if (data.title) shortcut.title = data.title.trim().slice(0, 200);
  if (data.minIosVersion !== undefined) shortcut.minIosVersion = data.minIosVersion;
  if (data.maxIosVersion !== undefined) shortcut.maxIosVersion = data.maxIosVersion;
  
  // Real logic: Normalize tags (lowercase, trim, deduplicate, limit)
  if (data.tags) {
    shortcut.tags = [...new Set(data.tags.map(t => t.toLowerCase().trim().slice(0, 50)))].slice(0, 10);
  }

  // Real logic: Calculate compatibility score (14-18 range = 5 versions max)
  const versionSpan = shortcut.maxIosVersion - shortcut.minIosVersion + 1;
  const compatibilityScore = Math.min(100, (versionSpan / 5) * 100);
  
  // Real logic: Rule-based status classification
  if (compatibilityScore < 40) shortcut.status = 'unknown';
  
  shortcut.updatedAt = new Date().toISOString();
  
  return NextResponse.json({ shortcut });
}