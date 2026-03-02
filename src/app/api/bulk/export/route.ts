import { NextResponse } from 'next/server';
import { z } from 'zod';

const schema = z.object({
  shortcutIds: z.array(z.string()).min(1, 'At least one shortcut ID required'),
  format: z.enum(['json', 'csv'], { invalid_type_error: 'Format must be json or csv' })
});

// TODO: Replace with database query
const shortcuts = [
  { id: 'sc-001', url: 'https://www.icloud.com/shortcuts/abc123', title: 'Morning Routine', description: 'Automates morning tasks', minIosVersion: 14, maxIosVersion: 18, status: 'active', lastVerifiedAt: '2024-01-15T10:00:00Z', httpStatusCode: 200, curatorId: 'cur-001', tags: ['automation', 'morning'], sourceText: 'Reddit thread', createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-15T10:00:00Z' },
  { id: 'sc-002', url: 'https://www.icloud.com/shortcuts/def456', title: 'PDF Merge', description: 'Combines PDFs', minIosVersion: 15, maxIosVersion: 18, status: 'active', lastVerifiedAt: '2024-01-14T08:30:00Z', httpStatusCode: 200, curatorId: 'cur-001', tags: ['productivity', 'pdf'], sourceText: 'GitHub wiki', createdAt: '2024-01-05T00:00:00Z', updatedAt: '2024-01-14T08:30:00Z' },
  { id: 'sc-003', url: 'https://www.icloud.com/shortcuts/ghi789', title: 'Broken Link Test', description: 'Deprecated shortcut', minIosVersion: 14, maxIosVersion: 16, status: 'broken', lastVerifiedAt: '2024-01-10T12:00:00Z', httpStatusCode: 404, curatorId: 'cur-002', tags: ['deprecated'], sourceText: 'Raw text paste', createdAt: '2023-12-01T00:00:00Z', updatedAt: '2024-01-10T12:00:00Z' }
];

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { shortcutIds, format } = schema.parse(body);
    
    const selected = shortcuts.filter(s => shortcutIds.includes(s.id));
    if (selected.length === 0) {
      return NextResponse.json({ error: 'No shortcuts found for provided IDs', code: 'NOT_FOUND' }, { status: 404 });
    }

    let content: string;
    if (format === 'json') {
      content = JSON.stringify(selected, null, 2);
    } else {
      const headers = Object.keys(selected[0]).join(',');
      const escapeCsv = (val: unknown) => {
        const str = String(val);
        if (str.includes(',') || str.includes('"') || str.includes('\n')) {
          return `"${str.replace(/"/g, '""')}"`;
        }
        return str;
      };
      const rows = selected.map(s => Object.values(s).map(escapeCsv).join(',')).join('\n');
      content = `${headers}\n${rows}`;
    }

    // TODO: Upload to S3/R2 in production
    const downloadUrl = `https://cdn.shortcutshelf.demo/exports/${Date.now()}-${Math.random().toString(36).slice(2)}.${format}`;
    const expiresAt = new Date(Date.now() + 3600000).toISOString();

    return NextResponse.json({ downloadUrl, expiresAt });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.errors[0].message, code: 'VALIDATION_ERROR' }, { status: 400 });
    }
    return NextResponse.json({ error: 'Export generation failed', code: 'INTERNAL_ERROR' }, { status: 500 });
  }
}